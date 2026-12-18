# Aula 04 — Instalação do Google Tag Manager (GTM), `<Fragment set:html>` no Astro e Liberação de CSP

**Projeto:** Workfair Consultoria (Landing Page Astro + Tailwind CSS)  
**Data:** 18/12/2026  
**Objetivo da Aula:** Entender a diferença técnica entre o Google Tag Manager (`gtm.js`) e a Google Tag (`gtag.js`), como injetar os blocos oficiais do GTM no `<head>` e no `<body>` usando Astro sem interferência do bundler, e por que a **Content Security Policy (CSP)** em `.htaccess` precisa liberar os domínios do Google para o rastreamento funcionar em produção.

---

## 1. Por que `gtm.js` não é igual a `gtag.js`?

Muitas vezes um cliente ou gestor de tráfego mistura os dois códigos ao copiar do painel. Entender a diferença evita horas de depuração:

1. **Google Tag (`gtag.js`):** É usada para enviar eventos diretamente para um destino específico (por exemplo, um ID do GA4 `G-XXXX` ou Google Ads `AW-XXXX`). Ela inicializa a fila com `gtag('js', new Date())` e configura o destino com `gtag('config', 'ID')`.
2. **Google Tag Manager (`gtm.js`):** É um **gerenciador de tags (container)** identificado por `GTM-XXXXXXX`. Em vez de editar o código do site toda vez que o marketing precisa adicionar um pixel, o container carrega as tags configuradas no painel do GTM.

### Como o container GTM inicializa (`window.dataLayer`)
O script oficial do GTM faz três coisas essenciais em sequência:
```javascript
(function(w,d,s,l,i){
  w[l]=w[l]||[];
  w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
  var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),
      dl=l!='dataLayer'?'&l='+l:'';
  j.async=true;
  j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
  f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WG42FRDQ');
```
- `w[l] = w[l] || []`: garante que o array global `window.dataLayer` já exista **antes** do script externo ser carregado (evitando *race condition*).
- `w[l].push({'gtm.start': ..., event: 'gtm.js'})`: registra o horário exato de início e dispara o evento padrão `gtm.js`, usado pelos acionadores (*triggers*) de carregamento de página dentro do GTM.
- `j.async = true` + `insertBefore`: injeta o `<script>` de forma assíncrona no DOM para não bloquear a renderização visual da página (*First Contentful Paint*).

### Por que também existe o bloco `<noscript>` no `<body>`?
Logo após a tag de abertura `<body>`, inserimos:
```html
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WG42FRDQ"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
```
Se o navegador do visitante estiver com JavaScript desativado (ou bloqueado por alguma extensão mais restritiva), a tag `<noscript>` garante um fallback mínimo via `<iframe>` invisível (`height="0" width="0"`), mantendo o carregamento compatível com a especificação oficial do GTM e permitindo que validadores como o *Google Tag Assistant* reconheçam a instalação completa.

---

## 2. Centralização da Configuração (`src/config/site.config.ts`)

Seguindo o padrão **Single Source of Truth** já adotado nas aulas anteriores, mantivemos o ID do container em `src/config/site.config.ts`:

```ts
export const medicao = {
  gtmId: 'GTM-WG42FRDQ' as string | null,
  ativo: false,
  ga4Id: 'G-XXXXXXXXXX',
  adsId: 'AW-XXXXXXXXXX',
  adsRotuloConversao: 'XXXXXXXXXXXXXXXX',
};
```

### Por que `medicao.ativo` permaneceu `false`?
No arquivo `src/scripts/site.ts`, a função `iniciarMedicao()` só roda quando `medicao.ativo === true`. Como os IDs diretos `ga4Id` (`G-XXXXXXXXXX`) e `adsId` (`AW-XXXXXXXXXX`) ainda são placeholders, deixá-la desligada evita carregar um `gtag.js` inválido em paralelo ao GTM, permitindo que toda a gestão de tags (GA4, Ads, cliques no WhatsApp) seja controlada diretamente pelo container `GTM-WG42FRDQ`.

---

## 3. Injeção no Layout Base (`src/layouts/Base.astro`)

No Astro, tags `<script>` comuns passam pelo bundler do Vite (sendo transformadas em módulos ES em `/_astro/*.js`). Para scripts de terceiros que precisam rodar imediatamente no `<head>` sem empacotamento, o Astro oferece `is:inline` ou `<Fragment set:html={...} />`.

Em `src/layouts/Base.astro`, montamos os dois blocos a partir de `medicao.gtmId`:

```ts
const gtmId = medicao.gtmId?.trim() || null;
const gtmHeadSnippet = gtmId
  ? `<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer',${JSON.stringify(gtmId)});</script>
<!-- End Google Tag Manager -->`
  : '';
const gtmBodySnippet = gtmId
  ? `<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(gtmId)}"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->`
  : '';
```

### Detalhes de segurança e boas práticas no código acima:
- **Optional chaining (`?.trim()`):** evita erro caso `gtmId` seja `null` ou `undefined`.
- **`JSON.stringify(gtmId)` e `encodeURIComponent(gtmId)`:** garantem escape seguro dentro do JavaScript e da URL do `<iframe>`.
- **Posição no HTML:**
  - `gtmHeadSnippet` entra logo após `<meta charset="utf-8" />` e `<meta name="viewport" ... />` no `<head>`, maximizando a chance de capturar acessos rápidos antes mesmo de o usuário sair da página.
  - `gtmBodySnippet` entra imediatamente após a tag `<body>` (antes do `<slot />`), cobrindo tanto a página inicial (`src/pages/index.astro`) quanto a página de privacidade (`src/pages/politica-de-privacidade.astro`), pois ambas herdam `Base.astro`.
- **Por que `<Fragment set:html={...} />`?** Diferente de `<script define:vars={...}>` (que envolve o código em um escopo extra) ou de JSX comum (que escaparia os comentários HTML), `<Fragment set:html={...} />` imprime o HTML exato com os comentários oficiais `<!-- Google Tag Manager -->`, facilitando auditoria via *Exibir código-fonte da página*.

---

## 4. Content Security Policy (CSP) em `public/.htaccess`

Em projetos com política de segurança estrita, instalar o snippet no HTML **não basta**: o servidor Apache enviava o cabeçalho HTTP `Content-Security-Policy` bloqueando tudo que não fosse `'self'` (do próprio domínio):

```apache
script-src 'self'; img-src 'self' data:; connect-src 'self';
```

Se mantivéssemos essa regra:
1. O script inline do GTM no `<head>` seria bloqueado por não haver `'unsafe-inline'`.
2. O download de `https://www.googletagmanager.com/gtm.js` seria recusado por não estar em `script-src`.
3. O `<iframe src="https://www.googletagmanager.com/ns.html">` cairia em `default-src 'self'` (bloqueado).
4. O *Tag Assistant* (modo Preview do GTM) e os pixels do GA4/Google Ads falhariam em `style-src`, `font-src`, `img-src` e `connect-src`.

Por isso, atualizamos a diretiva em `public/.htaccess` para liberar explicitamente os domínios oficiais do ecossistema Google (GTM, Tag Assistant, Analytics e Ads), mantendo o restante trancado (`object-src 'none'`, `frame-ancestors 'none'`, `form-action 'self'`, `base-uri 'self'`, `upgrade-insecure-requests`).

---

## 5. Validação do Build

Após rodar `npm run build`, conferimos diretamente nos arquivos gerados dentro de `dist/`:
1. `dist/index.html` e `dist/politica-de-privacidade/index.html` contêm o bloco `<script>` do GTM no topo do `<head>` e o `<noscript><iframe>` logo após `<body>`, ambos com o ID `GTM-WG42FRDQ`.
2. `dist/.htaccess` contém o cabeçalho `Content-Security-Policy` atualizado para permitir a execução e comunicação do GTM em produção.
