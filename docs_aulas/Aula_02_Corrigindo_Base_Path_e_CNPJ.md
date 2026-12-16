# Aula 02 — Análise de Causa Raiz: `base` Path no Astro, CSS Inline e Atualização do CNPJ

**Projeto:** Workfair Consultoria (Landing Page Astro + Tailwind CSS)  
**Data:** 16/12/2026  
**Objetivo da Aula:** Entender por que imagens, fontes e scripts falharam em produção mesmo após o deploy bem-sucedido na Hostinger, por que o layout visual não quebrou junto, e como desacoplar o prefixo de URL (`base`) das flags de demonstração (`modoDemo`).

---

## 1. Diagnóstico do Bug: Por que a logo apareceu quebrada em `workfair.com.br`?

Ao acessar `https://workfair.com.br/`, o botão de WhatsApp já funcionava (`+55 27 99810-1993`), porém a logo no cabeçalho e no rodapé aparecia como imagem quebrada (exibindo apenas o texto `alt`).

### Causa raiz no código (`src/config/site.config.ts` e `astro.config.mjs`)

Em `astro.config.mjs`:
```js
export default defineConfig({
  site: dominio,
  base,
  output: 'static',
  build: {
    // CSS dentro do HTML: nada de CSS bloqueando a primeira renderização.
    inlineStylesheets: 'always',
  },
```

E anteriormente em `src/config/site.config.ts`:
```ts
export const modoDemo: boolean = true;
export const dominio = modoDemo ? 'https://lmnexus.com.br' : 'https://www.workfair.com.br';
export const base = modoDemo ? '/exemplo-workfair' : '/';
```

O que aconteceu na prática:
1. O projeto estava configurado originalmente para ser hospedado em uma subpasta (`https://lmnexus.com.br/exemplo-workfair/`), controlada pela variável `modoDemo = true`.
2. Porém, o deploy foi conectado diretamente na raiz do domínio **`https://workfair.com.br/`**.
3. Como `modoDemo` continuava `true`, o `astro build` gerou todos os caminhos de arquivos internos com o prefixo `/exemplo-workfair/`:
   - `src="/exemplo-workfair/_astro/logo-workfair....webp"`
   - `href="/exemplo-workfair/favicon.svg"`
   - `href="/exemplo-workfair/_astro/archivo-latin-wght-normal....woff2"`
4. Quando o navegador tentava buscar `https://workfair.com.br/exemplo-workfair/_astro/logo-workfair....webp`, o servidor respondia **HTTP 404 (Não Encontrado)**, pois os arquivos estavam na raiz (`/_astro/...`), e não dentro de `/exemplo-workfair/`.

### Por que o CSS não quebrou e o layout continuou bonito?
A configuração `inlineStylesheets: 'always'` em `astro.config.mjs` instrui o Astro a embutir todo o CSS gerado pelo Tailwind diretamente dentro da tag `<style>` do arquivo `index.html`. Como o CSS não era carregado de um arquivo externo, ele não dependia do `base` path — o que "mascarou" o problema de roteamento até olharmos para os recursos externos (imagem, fontes e JS).

---

## 2. A Correção Aplicada (`src/config/site.config.ts`)

### Separação entre **ambiente de exibição (`modoDemo`)** e **caminho de hospedagem (`base`)**

```ts
// Publicado na raiz de workfair.com.br (mesmo durante o modoDemo).
export const dominio = modoDemo ? 'https://workfair.com.br' : 'https://www.workfair.com.br';
export const base = '/';
```

#### Por que mantivemos `modoDemo = true`?
- Enquanto ainda existem dados fictícios no rodapé e na política de privacidade (telefones de exemplo, e-mail, endereço e Instagram), `modoDemo = true` garante:
  1. A renderização da tag `<meta name="robots" content="noindex, nofollow" />`, evitando que o Google indexe dados provisórios;
  2. A exibição da faixa informativa no topo (`Página de demonstração — desenvolvida por LM Nexus · dados ilustrativos`);
  3. Que o bloqueio de segurança (`if (!modoDemo && !dadosConfirmados)`) continue protegendo contra publicação definitiva acidental.
- Ao definir `base = '/'` e `dominio = 'https://workfair.com.br'`, desacoplamos o endereço de hospedagem do estado de demonstração: agora o Astro gera `/_astro/logo-workfair....webp`, `/favicon.svg` e `https://workfair.com.br/og-image-v1.jpg`, tudo apontando para a raiz correta.

---

## 3. Atualização do CNPJ com Fonte Única de Verdade

No mesmo arquivo `src/config/site.config.ts`:

```ts
  cnpj: '46.444.334/0001-55',
```

### Impacto automático em dois lugares diferentes
Graças ao padrão **Single Source of Truth** adotado no projeto, editar apenas essa linha atualiza simultaneamente:
1. **Interface visual (`src/components/Rodape.astro`):**
   ```astro
   <p>CNPJ: {empresa.cnpj}</p>
   ```
2. **Dados estruturados para SEO (`src/pages/index.astro`):**
   ```ts
   const negocio = {
     '@context': 'https://schema.org',
     '@type': 'ProfessionalService',
     ...
     taxID: empresa.cnpj,
   };
   ```
   Assim, tanto o visitante humano no rodapé quanto os motores de busca (via JSON-LD `Schema.org`) recebem exatamente o mesmo CNPJ validado.

---

## 4. Verificação Recomendada para Erros de Deploy

Sempre que uma página subir em produção com CSS funcionando mas imagens quebradas, o diagnóstico rápido pelo navegador (DevTools → aba **Network / Rede**) revela imediatamente:
- Status `404` nas requisições de imagem/fonte;
- Conferir o prefixo da URL requisitada versus onde o build foi realmente publicado (raiz `/` vs subpasta `/subpasta/`).
