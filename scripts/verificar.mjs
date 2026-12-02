// Confere a página publicada. Uso: npm run verificar
// (ou: node scripts/verificar.mjs http://localhost:4321/exemplo-workfair/)
import sharp from 'sharp';

const url = process.argv[2] ?? 'https://lmnexus.com.br/exemplo-workfair/';
const local = url.startsWith('http://localhost');
const origem = new URL(url).origin;
let falhas = 0;

function conferir(ok, texto, detalhe = '') {
  if (!ok) falhas++;
  console.log(`${ok ? '  OK   ' : '  FALHA'}  ${texto}${detalhe ? `  (${detalhe})` : ''}`);
}

const buscar = (alvo, extras = {}) => fetch(alvo, { signal: AbortSignal.timeout(25000), ...extras });
const metaDe = (html, chave) =>
  html.match(new RegExp(`<meta (?:property|name)="${chave}" content="([^"]*)"`))?.[1];

console.log(`\nVerificando ${url}`);
const resposta = await buscar(url);
const html = await resposta.text();
conferir(resposta.status === 200, 'a página responde 200', `status ${resposta.status}`);
conferir(metaDe(html, 'robots') === 'noindex, nofollow', 'meta noindex presente');
conferir(html.includes('Página de demonstração'), 'é a página da demonstração');

// Arquivos usados pela página (CSS, JS, fontes, imagens, links internos).
const referencias = new Set(
  [...html.matchAll(/(?:src|href)="(\/[^"#]*)"|url\(["']?(\/[^"')]+)/g)].map((m) => m[1] ?? m[2]),
);
for (const caminho of referencias) {
  const r = await buscar(origem + caminho);
  await r.arrayBuffer();
  const tipo = r.headers.get('content-type') ?? '';
  const ehPagina = caminho.endsWith('/');
  conferir(
    r.status === 200 && (ehPagina || !tipo.includes('text/html')),
    caminho,
    `${r.status} ${tipo.split(';')[0]}`,
  );
}

// Scripts embutidos seriam bloqueados pela CSP (ex.: inseridos pelo Cloudflare).
const embutidos = (html.match(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>/g) ?? []).length;
conferir(embutidos === 0, 'nenhum script embutido no HTML', `${embutidos} encontrado(s)`);

if (!local) {
  const csp = resposta.headers.get('content-security-policy') ?? '';
  conferir(
    csp.includes("font-src 'self'") && !csp.includes('fonts.gstatic.com'),
    'política de segurança (CSP) é a desta pasta',
  );
  const semBarra = await buscar(url.replace(/\/$/, ''));
  await semBarra.arrayBuffer();
  conferir(semBarra.status === 200, 'endereço sem a barra final também abre', `status final ${semBarra.status}`);
  const htaccess = await buscar(`${url}.htaccess`);
  await htaccess.arrayBuffer();
  conferir(htaccess.status !== 200, '.htaccess não é público', `status ${htaccess.status}`);
  const principal = await buscar(`${origem}/`);
  await principal.arrayBuffer();
  conferir(principal.status === 200, 'site principal continua no ar', `status ${principal.status}`);
}

console.log('\nPreview do link (como os robôs de compartilhamento enxergam):');
for (const agente of ['facebookexternalhit/1.1', 'WhatsApp/2.23.20.0', 'Twitterbot/1.0']) {
  const r = await buscar(url, { headers: { 'user-agent': agente } });
  const corpo = await r.text();
  conferir(
    r.status === 200 && ['og:title', 'og:description', 'og:image', 'og:url', 'twitter:card'].every((c) => metaDe(corpo, c)),
    agente,
    `status ${r.status}`,
  );
}
console.log(`  título:    ${metaDe(html, 'og:title')}`);
console.log(`  descrição: ${metaDe(html, 'og:description')}`);

let imagem = metaDe(html, 'og:image') ?? '';
console.log(`  imagem:    ${imagem}`);
if (local) imagem = origem + new URL(imagem).pathname;
const rImagem = await buscar(imagem, { headers: { 'user-agent': 'facebookexternalhit/1.1' } });
const bytes = Buffer.from(await rImagem.arrayBuffer());
const dados = rImagem.ok ? await sharp(bytes).metadata() : {};
conferir(
  dados.width === 1200 && dados.height === 630 && bytes.length < 300_000,
  'imagem do preview: 1200x630 e menor que 300 KB',
  `${rImagem.status}, ${dados.width}x${dados.height}, ${Math.round(bytes.length / 1024)} KB`,
);

console.log(falhas ? `\n${falhas} falha(s).\n` : '\nTudo certo.\n');
process.exitCode = falhas ? 1 : 0;
