# Aula 01 — Ativação do Botão de WhatsApp e Aplicação de Logo com Análise de Contraste (WCAG)

**Projeto:** Workfair Consultoria (Landing Page Astro + Tailwind CSS)  
**Data:** 16/12/2026  
**Objetivo da Aula:** Entender como funciona a configuração centralizada do botão de WhatsApp em formato E.164, como avaliar contraste de marca segundo a norma WCAG 2.1, e como otimizar uma logo em alta resolução para uso em telas HiDPI (Retina) e Open Graph sem causar perda de nitidez ou deslocamento de layout (CLS).

---

## 1. Ativação Centralizada do WhatsApp (`src/config/site.config.ts`)

### Código alterado
No arquivo `src/config/site.config.ts` (linha 42):

```ts
// 4. WHATSAPP
// null = botões aparecem, mas não fazem nada.
// Para ligar: coloque o número com 55 + DDD, só dígitos, entre aspas.
export const whatsappNumber: string | null = '5527998101993';
```

### Análise bloco a bloco e conceito técnico

1. **Fonte única de verdade (*Single Source of Truth*):**
   Em vez de espalhar o número `27 99810-1993` manualmente por sete componentes diferentes (`Cabecalho.astro`, `Hero.astro`, `Servicos.astro`, `ComoFunciona.astro`, `DestaqueNR1.astro`, `CtaFinal.astro` e `BotaoFlutuante.astro`), o projeto concentra tudo em `whatsappNumber` dentro de `src/config/site.config.ts`. Quando precisar trocar o número definitivo, basta editar uma linha.

2. **Padrão internacional E.164 no link `wa.me`:**
   A API oficial do WhatsApp (`https://wa.me/<numero>?text=<mensagem>`) exige:
   - Código do país (`55` para Brasil);
   - DDD (`27` para Espírito Santo);
   - Número sem espaços, parênteses ou hífen (`998101993`).
   Logo, `27 99810-1993` vira `'5527998101993'`.

3. **Como o componente `src/components/WhatsAppButton.astro` consome essa configuração:**
   ```ts
   const href = whatsappNumber
     ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(mensagens[servico])}`
     : null;
   ```
   - `encodeURIComponent(...)` converte espaços, acentos e pontuação da mensagem (ex.: `"Olá! Vim pelo site e quero um orçamento de PGR."`) para formato seguro de URL (`%20`, `%C3%A1`, etc.), evitando que o link quebre em navegadores ou celulares.
   - **Renderização condicional (`href ? <a> : <button>`):** Enquanto `whatsappNumber` era `null`, o componente renderizava um `<button type="button">` inerte (apenas visual). Assim que recebe a string `'5527998101993'`, todos os botões passam a renderizar uma âncora `<a href="https://wa.me/..." target="_blank" rel="noopener noreferrer">`.
   - `rel="noopener noreferrer"` é uma boa prática de segurança ao abrir abas externas (`target="_blank"`), impedindo que a página aberta acesse `window.opener`.

---

## 2. Análise de Contraste (WCAG 2.1) e Escolha da Logo

Na raiz do projeto foram adicionados três arquivos:
- `logo1.jpeg` (`1280×722`, fundo branco, texto `"work"` em grafite escuro `#2d2a2b`, `"fair consultoria"` e símbolo em verde `#03723d`).
- `logo2.jpeg` (`1280×723`, fundo preto `#000000`, texto `"work"` em branco, `"fair consultoria"` e símbolo no mesmo verde `#03723d`, além de uma borda cinza de 1px oriunda de captura de tela).
- `Logo branca.pdf` (documento A4 com imagem rasterizada idêntica à `logo1.jpeg` em fundo branco, sem versão vetorizada de texto totalmente branco).

### Cálculo de Luminância Relativa e Razão de Contraste
Pela especificação **WCAG 2.1**, a razão de contraste entre duas cores varia de `1:1` (sem contraste) até `21:1` (preto no branco). Para elementos gráficos e textos normais, o mínimo recomendado (nível AA) é **3:1 para elementos gráficos/texto grande** e **4,5:1 para texto comum**.

Medições feitas diretamente nos pixels do arquivo via `sharp`:
- **Verde da marca (`#03723d`) sobre o fundo escuro do rodapé (`--color-noite: #082a1d`):**
  - Razão de contraste = **`2,56:1`** ❌ *(reprova tanto 3:1 quanto 4,5:1 — o texto `"fair consultoria"` e os ícones verdes quase somem no verde-noite ou no preto puro).*
- **Verde da marca (`#03723d`) sobre fundo branco (`#ffffff`):**
  - Razão de contraste = **`6,04:1`** ✅ *(aprova WCAG AA com folga; o texto `"work"` em grafite escuro passa de `14:1`, nível AAA).*

### Decisão Arquitetural
Como `logo2.jpeg` mantém o mesmo verde escuro `#03723d` (que perde legibilidade em fundos escuros) e `Logo branca.pdf` não é uma logo monocromática branca, a decisão técnica correta é:
1. Usar `logo1.jpeg` como matriz de alta resolução para gerar um PNG recortado com fundo transparente (`src/assets/logo-workfair.png`);
2. Manter o cabeçalho claro (`bg-white` em `Cabecalho.astro`);
3. Manter a pílula branca (`bg-white` em `Rodape.astro`) e o cartão branco (`scripts/gerar-og.mjs`), garantindo contraste **6,04:1** em todos os contextos do site.

---

## 3. Processamento da Imagem com `sharp` (Trim + Canal Alpha)

A logo antiga (`src/assets/logo-workfair.png`) tinha apenas `180×70` pixels (baixa resolução). Geramos uma nova versão diretamente de `logo1.jpeg` usando a biblioteca `sharp` (já presente em `devDependencies`):

1. **Recorte automático de bordas (`trim({ threshold: 25 })`):**
   Removeu todo o excesso de margem branca da imagem `1280×722`, deixando exatamente a área útil da marca: **`899×274` pixels**.
2. **Transparência com suavização de bordas (*anti-aliasing*):**
   Arquivos JPEG não possuem canal de transparência (alpha) e costumam ter compressão nas bordas. Ao converter para RGBA e transformar pixels quase brancos (`min(R,G,B) >= 242`) em `alpha = 0`, e aplicar transição gradual nos pixels intermediários neutros (`225 <= minC < 242` com baixa saturação `maxC - minC <= 18`), eliminamos o fundo branco sem criar serrilhado ou halos escuros.
3. **Compressão sem perda (*lossless*):**
   Salvamento em PNG com `compressionLevel: 9`, mantendo nitidez perfeita para logotipos.

---

## 4. Responsividade HiDPI e Prevenção de CLS (`Cabecalho.astro` e `Rodape.astro`)

Nos componentes `src/components/Cabecalho.astro` e `src/components/Rodape.astro`:

```astro
<Image
  src={logo}
  alt="Workfair Consultoria, voltar ao início"
  width={144}
  height={44}
  densities={[1, 2]}
  loading="eager"
/>
```

### Conceitos importantes
- **Proporção exata (`899 / 274 ≈ 3,281`):** Para uma altura de `44px`, a largura proporcional é `44 × (899 / 274) ≈ 144px`. Definir `width` e `height` reais no HTML reserva o espaço antes mesmo da imagem carregar, evitando **CLS (*Cumulative Layout Shift*)** — métrica essencial de Core Web Vitals e SEO.
- **`densities={[1, 2]}`:** O componente `<Image />` do Astro gera automaticamente o atributo HTML `srcset` com duas variantes a partir do PNG de `899×274`:
  - `1x`: `144×44` (telas padrão);
  - `2x`: `288×88` (telas Retina / celulares modernos de alta densidade de pixels).
  Como a matriz original tem `899px` de largura, nenhuma variante sofre ampliação artificial (*upscaling*).
- **`loading="eager"` no cabeçalho:** Como a logo fica acima da dobra (*above the fold*), ela deve carregar imediatamente (sem *lazy loading*), otimizando o tempo de renderização inicial.

---

## 5. Regeneração da Imagem de Compartilhamento Open Graph (`scripts/gerar-og.mjs`)

Quando alguém compartilha o link do site no WhatsApp, LinkedIn ou X (Twitter), os robôs leem a meta tag `og:image` (`public/og-image-v1.jpg`, `1200×630`).

No script `scripts/gerar-og.mjs`, ajustamos o posicionamento vertical da logo para usar a altura real retornada após o redimensionamento:

```js
const { data: logoGrande, info: logoInfo } = await sharp(logo)
  .resize({ width: 330 })
  .png()
  .toBuffer({ resolveWithObject: true });

const topLogo = Math.round(62 + (158 - logoInfo.height) / 2);
```

- O cartão branco do SVG tem início em `y = 62` e altura `158`.
- A fórmula `62 + (158 - logoInfo.height) / 2` calcula matematicamente o centro vertical exato para qualquer proporção de logo, evitando valores fixos "chutados" (*magic numbers*).

---

## 6. Checklist de Validação Pós-Alteração

Após as edições, executamos:
1. `npm run og` — regerou `public/og-image-v1.jpg` (`1200×630`, `46 KB`).
2. `npm run build` — compilou o site estático na pasta `dist/` sem erros.
3. `node scripts/verificar.mjs http://localhost:4321/exemplo-workfair/` — validou status `200`, ausência de links ou assets quebrados, conformidade de CSP e metadados de compartilhamento.
