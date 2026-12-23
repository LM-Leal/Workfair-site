# Aula 06 — Virada para Produção, SEO (Canonical vs Noindex), Avaliações Acessíveis e Política LGPD

**Projeto:** Workfair Consultoria (Landing Page Astro + Tailwind CSS)  
**Data:** 23/12/2026  
**Objetivo da Aula:** Entender como uma *feature flag* de demonstração (`modoDemo`) protege um projeto antes do lançamento e controla SEO automaticamente, como manter um dado centralizado (**Single Source of Truth**) em múltiplos lugares, como estruturar cards de avaliações reais com abordagem *Mobile-First* e acessibilidade, e como redigir uma página de Política de Privacidade (LGPD) semântica para uma consultoria de SST.

---

## 1. Feature Flag de Lançamento + Trava de Segurança (`src/config/site.config.ts`)

Neste projeto, a passagem de "demonstrativo" para "oficial" é controlada por duas constantes booleanas:

```ts
export const modoDemo: boolean = false;
export const dadosConfirmados: boolean = true;

if (!modoDemo && !dadosConfirmados) {
  throw new Error(
    'Publicação bloqueada: ainda há dados de exemplo. Troque os dados [EXEMPLO] e defina dadosConfirmados = true em src/config/site.config.ts.',
  );
}
```

### Por que esse padrão é excelente em projetos reais?
1. **Proteção em tempo de build (*Fail-Fast*):** se alguém tentar desligar o modo demonstração (`modoDemo = false`) esquecendo dados fictícios para trás (`dadosConfirmados = false`), o comando `npm run build` falha imediatamente e impede um deploy acidental.
2. **Controle automático de UI e SEO:**
   - Em `src/components/Cabecalho.astro`: `{modoDemo && <aside>Página de demonstração...</aside>}` remove a faixa cinza do topo automaticamente.
   - Em `src/layouts/Base.astro`:
     ```astro
     {modoDemo ? (
       <meta name="robots" content="noindex, nofollow" />
     ) : (
       <link rel="canonical" href={canonical} />
     )}
     ```
     Assim que `modoDemo` vira `false`, o bloqueio contra robôs (`noindex, nofollow`) sai e entra a tag **`<link rel="canonical" href="https://workfair.com.br/" />`**, sinalizando ao Google qual é a URL oficial de cada página.
3. **URL canônica consistente:** definimos tanto `dominio` quanto `canonicalOficial` como `'https://workfair.com.br'` (sem `www`), alinhado ao endereço que responde `HTTP 200` diretamente em produção.

---

## 2. Single Source of Truth no e-mail oficial (`mailto:` + JSON-LD + LGPD)

Ao atualizar **uma única linha** em `src/config/site.config.ts`:

```ts
email: 'workfairconsultoria@gmail.com',
```

o novo e-mail passou a valer automaticamente em **três lugares**:
1. **Rodapé (`src/components/Rodape.astro`):** onde também adicionamos o link clicável `mailto:`:
   ```astro
   <li class="break-words">
     <a href={`mailto:${empresa.email}`} class="underline hover:text-white">
       {empresa.email}
     </a>
   </li>
   ```
   A classe `underline` garante identificação visual clara mesmo sem hover (essencial no celular).
2. **Política de Privacidade (`src/pages/politica-de-privacidade.astro`):** canal oficial para solicitações LGPD.
3. **Dados estruturados JSON-LD (`src/pages/index.astro`):** campo `email` do esquema `ProfessionalService`, lido pelo Google.

---

## 3. Cards de Depoimentos Reais (*Mobile-First* e Acessibilidade)

Em `src/components/Depoimentos.astro`, trocamos os 3 placeholders tracejados pelas **4 avaliações reais 5 estrelas do Google**.

```astro
<ul class="mt-9 grid gap-5 md:grid-cols-2">
```

- **Mobile-First:** no celular (`< 768px`), os 4 cards ficam empilhados em 1 coluna com leitura confortável. A partir de `md:` (`≥ 768px`), o grid vira **2×2**, mantendo equilíbrio visual perfeito para 4 itens (evitando 3 em cima + 1 sobrando embaixo).
- **Acessibilidade em estrelas SVG:**
  ```astro
  <div class="flex items-center gap-0.5 text-amber-500" aria-label="Avaliação 5 de 5 estrelas">
    {estrelas.map(() => (
      <svg class="size-5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
        ...
      </svg>
    ))}
  </div>
  ```
  - Sem isso, um leitor de tela tentaria ler 5 elementos gráficos separados ou ignoraria a nota.
  - Com `aria-hidden="true"` nos SVGs e `aria-label="Avaliação 5 de 5 estrelas"` no container pai, o usuário ouve uma informação clara e objetiva.
- **HTML Semântico:** cada depoimento usa `<figure>`, `<blockquote>` para o relato e `<figcaption>` para a autoria.

---

## 4. Remoção de Textos de Exemplo no FAQ (`src/data/faq.ts`)

Removemos os comentários `// [EXEMPLO]` e o trecho `"Como referência de exemplo"` da pergunta sobre prazo de entrega. Como `src/data/faq.ts` alimenta tanto a seção visual quanto o JSON-LD `FAQPage`, a correção reflete instantaneamente nos dois lugares.

---

## 5. Política de Privacidade Semântica (LGPD para SST)

Em `src/pages/politica-de-privacidade.astro`, estruturamos a página com:
- `<main>` contendo seções (`<section>` + `<h2>`) organizadas em 5 blocos claros (Identificação, Dados Coletados, Finalidade, Compartilhamento/Retenção e Direitos do Titular).
- Diferenciação explícita entre **dados de contato/navegação do site** (WhatsApp, e-mail e GTM) e **dados ocupacionais/de saúde** (tratados apenas no âmbito contratual dos serviços de SST, em atenção ao art. 11 da LGPD).
- Reaproveitamento direto de `empresa.razaoSocial`, `empresa.cnpj`, `empresa.endereco` e `empresa.email` para evitar divergência cadastral.
