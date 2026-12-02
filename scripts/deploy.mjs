// Publica a pasta dist/ na Hostinger por SSH.
//   npm run deploy -- --dry-run   mostra o que seria enviado (não grava nada)
//   npm run deploy                gera o build e envia
//
// Regras de segurança: só grava dentro de .../public_html/exemplo-workfair
// e NÃO apaga nenhum arquivo no servidor.
import { spawn } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const pastaDist = join(raiz, 'dist');
const simulacao = process.argv.includes('--dry-run');

function sair(mensagem) {
  console.error(`\nERRO: ${mensagem}\n`);
  process.exit(1);
}

// ---------- Configuração ----------
const arquivoEnv = join(raiz, '.env.deploy');
if (!existsSync(arquivoEnv)) sair('crie o arquivo .env.deploy a partir de .env.deploy.example.');

const env = Object.fromEntries(
  readFileSync(arquivoEnv, 'utf8')
    .replace(/^﻿/, '')
    .split(/\r?\n/)
    .map((linha) => linha.trim())
    .filter((linha) => linha && !linha.startsWith('#') && linha.includes('='))
    .map((linha) => {
      const i = linha.indexOf('=');
      return [linha.slice(0, i).trim(), linha.slice(i + 1).trim().replace(/^(["'])(.*)\1$/, '$2')];
    }),
);

const regras = {
  DEPLOY_HOST: /^[A-Za-z0-9][A-Za-z0-9.-]*$/,
  DEPLOY_PORT: /^\d{1,5}$/,
  DEPLOY_USER: /^[A-Za-z0-9_][A-Za-z0-9_-]*$/,
  DEPLOY_KEY: /^.+$/,
  // Trava principal: nenhum outro destino é aceito.
  DEPLOY_PATH: /^(\/home\/u\d+\/)?domains\/lmnexus\.com\.br\/public_html\/exemplo-workfair$/,
};
for (const [nome, regra] of Object.entries(regras)) {
  if (!regra.test(env[nome] ?? '')) sair(`${nome} está vazio ou inválido no .env.deploy.`);
}
if (!existsSync(env.DEPLOY_KEY)) sair('o arquivo de chave indicado em DEPLOY_KEY não existe.');

const destino = env.DEPLOY_PATH;

// ---------- Conferência do build ----------
const indice = join(pastaDist, 'index.html');
if (!existsSync(indice)) sair('dist/index.html não existe. Rode npm run build.');
const html = readFileSync(indice, 'utf8');
if (!html.includes('/exemplo-workfair/_astro/')) {
  sair('o build não usa o caminho /exemplo-workfair. Confira modoDemo em site.config.ts.');
}
if (!/<meta name="robots" content="noindex, nofollow"/.test(html)) {
  sair('o build da demonstração está sem noindex.');
}

function listar(pasta) {
  return readdirSync(pasta, { withFileTypes: true }).flatMap((item) => {
    const caminho = join(pasta, item.name);
    return item.isDirectory() ? listar(caminho) : [caminho];
  });
}
const locais = listar(pastaDist).map((arquivo) => ({
  nome: relative(pastaDist, arquivo).replaceAll('\\', '/'),
  bytes: statSync(arquivo).size,
}));

// ---------- SSH ----------
const opcoesSsh = [
  '-i', env.DEPLOY_KEY,
  '-p', env.DEPLOY_PORT,
  '-o', 'IdentitiesOnly=yes',
  '-o', 'ConnectTimeout=20',
  // Sem terminal interativo, falha em vez de ficar esperando senha.
  ...(process.stdin.isTTY ? [] : ['-o', 'BatchMode=yes']),
  `${env.DEPLOY_USER}@${env.DEPLOY_HOST}`,
];

function remoto(comando, entrada) {
  return new Promise((resolver, rejeitar) => {
    const ssh = spawn('ssh', [...opcoesSsh, comando], {
      stdio: [entrada ? 'pipe' : 'ignore', 'pipe', 'inherit'],
    });
    let saida = '';
    ssh.stdout.on('data', (dados) => (saida += dados));
    entrada?.pipe(ssh.stdin);
    ssh.stdin?.on('error', () => {});
    ssh.on('error', rejeitar);
    ssh.on('close', (codigo) =>
      codigo === 0
        ? resolver(saida)
        : rejeitar(new Error(`o comando no servidor terminou com código ${codigo}. ${saida}`)),
    );
  });
}

// A pasta public_html precisa existir e o destino não pode ser um atalho.
const travas = [
  'set -e',
  `D='${destino}'`,
  'P=$(dirname "$D")',
  'if [ ! -d "$P" ]; then echo "pasta public_html nao encontrada: $P"; exit 3; fi',
  'if [ -L "$D" ]; then echo "o destino e um atalho (symlink); abortado"; exit 4; fi',
].join('\n');

async function simular() {
  const saida = await remoto(`${travas}
echo "@@PUBLIC_HTML"
ls -1A "$P"
echo "@@DESTINO"
if [ -d "$D" ]; then echo "@@EXISTE"; cd "$D"; find . -type f | sed 's|^\\./||' | sort; fi`);

  const [, publicHtml, resto] = saida.split(/@@PUBLIC_HTML\n|@@DESTINO\n/);
  const existe = resto.includes('@@EXISTE');
  const remotos = new Set(resto.replace('@@EXISTE', '').split('\n').filter(Boolean));

  console.log('\nSIMULAÇÃO: nada foi gravado no servidor.');
  console.log(`\nConteúdo atual de public_html (somente leitura):\n  ${publicHtml.trim().split('\n').join('\n  ')}`);
  console.log(`\nDestino: ${destino}`);
  console.log(existe ? `A pasta já existe, com ${remotos.size} arquivo(s).` : 'A pasta ainda não existe e será criada.');
  console.log('\nArquivos que seriam enviados:');
  for (const { nome, bytes } of locais) {
    const marca = remotos.has(nome) ? 'SUBSTITUI' : 'NOVO     ';
    console.log(`  ${marca}  ${String(Math.ceil(bytes / 1024)).padStart(4)} KB  ${nome}`);
  }
  const sobras = [...remotos].filter((nome) => !locais.some((l) => l.nome === nome));
  if (sobras.length) {
    console.log(`\nFicam no servidor sem alteração (nada é apagado):\n  ${sobras.join('\n  ')}`);
  }
  console.log('\nNada fora da pasta de destino é alterado.\n');
}

async function enviar() {
  console.log(`\nEnviando ${locais.length} arquivos para ${destino} ...`);
  const tar = spawn('tar', ['-czf', '-', '.'], { cwd: pastaDist, stdio: ['ignore', 'pipe', 'inherit'] });
  const empacotado = new Promise((resolver, rejeitar) => {
    tar.on('error', rejeitar);
    tar.on('close', (c) => (c === 0 ? resolver() : rejeitar(new Error(`tar falhou (código ${c}).`))));
  });
  await Promise.all([
    empacotado,
    remoto(
      `${travas}
mkdir -p "$D"
tar -xzf - -C "$D"
find "$D" -type d -exec chmod 755 {} +
find "$D" -type f -exec chmod 644 {} +`,
      tar.stdout,
    ),
  ]);
  console.log('Envio concluído. Verificando a página publicada...\n');
  const verificacao = spawn(process.execPath, [join(raiz, 'scripts', 'verificar.mjs')], { stdio: 'inherit' });
  verificacao.on('close', (codigo) => process.exit(codigo ?? 1));
}

(simulacao ? simular() : enviar()).catch((erro) => sair(erro.message));
