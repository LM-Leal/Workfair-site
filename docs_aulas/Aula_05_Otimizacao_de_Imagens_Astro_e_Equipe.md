# Aula 05 — Otimização de Imagens com Astro, Tipagem Segura e Separação de Responsabilidades

**Projeto:** Workfair Consultoria (Landing Page Astro + Tailwind CSS)  
**Data:** 23/12/2026  
**Objetivo da Aula:** Aprender a substituir placeholders SVG por fotos reais otimizadas em WebP usando o componente `<Image />` do Astro (`astro:assets` + `sharp`), evitar erros de acoplamento entre arquivos de configuração e imports de mídia, e controlar o recorte circular responsivo de fotos com proporções diferentes sem distorção.

---

## 1. Arquitetura: Por que NÃO importamos as imagens em `src/config/site.config.ts`?

Uma tentação comum é tentar colocar o `import fotoHugo from '../assets/equipe-hugo.jpeg'` direto no objeto `equipe` dentro de `src/config/site.config.ts`.

No entanto, neste projeto existe uma dependência arquitetural importante:

- **`astro.config.mjs`** importa `base` e `dominio` diretamente de `./src/config/site.config.ts`.
- Esse arquivo de configuração roda em **Node.js puro**, *antes* do bundler (Vite/Astro) entrar em ação.
- Se `site.config.ts` importasse um arquivo `.jpeg`, o Node.js tentaria executar a imagem como código JavaScript/TypeScript e o build falharia.

### Solução aplicada: Separação de Responsabilidades + `id` tipado

Em `src/config/site.config.ts`, mantivemos **apenas dados puros** (textos e ordem de exibição), adicionando um identificador único `id` e o modificador `as const`:

```ts
// =====================================================================
// 8. EQUIPE
// =====================================================================
export const equipe = [
  {
    id: 'hugo',
    nome: 'Hugo Ribeiro',
    cargo: 'Engenheiro de Segurança do Trabalho',
    registro: 'CREA-ES: 47448/D',
  },
  {
    id: 'andre',
    nome: 'André Lacerda',
    cargo: 'Consultor SST (Técnico de Segurança do Trabalho)',
    registro: 'MTE: 0039661/ES',
  },
] as const;
```

**O que `as const` faz?**  
Sem ele, o TypeScript infere o tipo de `id` como apenas `string` genérico. Com `as const`, o TypeScript preserva os **tipos literais exatos** (`'hugo' | 'andre'`). Isso permite criar um mapa fortemente tipado no componente Astro.

---

## 2. O componente `src/components/Equipe.astro` explicado bloco a bloco

### 2.1. Imports e mapeamento tipado (`Record`)

```astro
---
import type { ImageMetadata } from 'astro';
import { Image } from 'astro:assets';
import fotoAndre from '../assets/equipe-andre.jpeg';
import fotoHugo from '../assets/equipe-hugo.jpeg';
import { equipe } from '../config/site.config';

type EquipeId = (typeof equipe)[number]['id'];

const fotos: Record<EquipeId, { imagem: ImageMetadata; posicao: string }> = {
  hugo: { imagem: fotoHugo, posicao: 'object-[50%_15%]' },
  andre: { imagem: fotoAndre, posicao: 'object-top' },
};
---
```

- `import type { ImageMetadata } from 'astro'`: importa apenas a definição de tipo (desaparece no HTML/JS final) para descrever o formato de uma imagem importada pelo Astro.
- `type EquipeId = (typeof equipe)[number]['id']`: extrai automaticamente a união `'hugo' | 'andre'` direto da lista `equipe`. Se amanhã alguém adicionar um terceiro membro no `site.config.ts`, o TypeScript vai avisar imediatamente que faltou cadastrar a foto dele em `fotos`.
- `Record<EquipeId, { imagem: ImageMetadata; posicao: string }>`: garante que cada `id` tenha tanto o arquivo de imagem quanto a regra de enquadramento CSS.

### 2.2. Renderização otimizada com `<Image />` e fallback defensivo

```astro
{midia?.imagem ? (
  <Image
    src={midia.imagem}
    alt={`Foto de ${pessoa.nome}, ${pessoa.cargo} na Workfair`}
    width={256}
    densities={[1, 2]}
    quality={85}
    class={`mx-auto size-32 rounded-full border-2 border-marca-clara bg-marca-clara object-cover ${midia.posicao}`}
  />
) : (
  <svg
    class="mx-auto size-32 rounded-full bg-marca-clara"
    viewBox="0 0 120 120"
    role="img"
    aria-label={`Espaço reservado para a foto de ${pessoa.nome}`}
  >
    <circle cx="60" cy="46" r="22" fill="#0b7447" opacity=".45" />
    <path d="M18 120c4-28 20-44 42-44s38 16 42 44Z" fill="#0b7447" opacity=".45" />
  </svg>
)}
```

#### Pontos técnicos essenciais:

1. **Performance real (WebP automático via `sharp`):**
   As fotos originais tinham ~1,8 MB e ~2,3 MB em JPEG. No `npm run build`, o Astro processa cada imagem em build-time e entrega arquivos **WebP** em `/_astro/` (que já têm cache de 1 ano configurado no `public/.htaccess`):
   - **Hugo Ribeiro:** `1784 kB` → **`5 kB`** (`1x`, 256 px) e **`15 kB`** (`2x`, 512 px)
   - **André Lacerda:** `2291 kB` → **`6 kB`** (`1x`, 256 px) e **`20 kB`** (`2x`, 512 px)
   Redução superior a **99%** para carregamento padrão!

2. **Nitidez em telas Retina (`width={256}` + `densities={[1, 2]}`):**
   O avatar ocupa `size-32` (`128×128 px` CSS). Gerar `width={256}` com `densities={[1, 2]}` cria automaticamente o atributo `srcset` (`256px` em `1x` e `512px` em `2x`), mantendo a foto nítida em celulares e telas de alta densidade sem forçar `height` fixo (evitando esticar/achatar fotos de proporções diferentes).

3. **Enquadramento circular sem distorção (`object-cover` + posição individual):**
   - `hugo.jpeg` é retrato vertical (~3:4) com a cabeça próxima ao topo → `object-[50%_15%]` posiciona o ponto de foco horizontalmente ao centro (50%) e verticalmente em 15%, mantendo rosto e ombros bem equilibrados no círculo.
   - `andre.jpeg` é quadrada (1:1) com a cabeça no topo → `object-top` evita cortar o topo da cabeça ou descer demais o enquadramento.

4. **Prevenção de erros e acessibilidade:**
   - O operador de encadeamento opcional (`midia?.imagem`) protege o componente: se um novo integrante entrar sem foto cadastrada, o `<svg>` de silhueta reaparece automaticamente como fallback.
   - O atributo `alt` descreve quem é a pessoa e seu cargo na empresa, atendendo boas práticas de acessibilidade (leitores de tela) e SEO.

---

## 3. Higiene do Git: Por que mantivemos `pthotos/` fora do commit?

- As fotos usadas pelo site em produção foram copiadas para `src/assets/` (`equipe-hugo.jpeg` e `equipe-andre.jpeg`), que é o diretório padrão processado pelo Astro.
- A pasta original `pthotos/` foi mantida intacta localmente, mas **fora do stage do Git**, evitando duplicar ~4 MB de binários desnecessários no histórico do repositório.
