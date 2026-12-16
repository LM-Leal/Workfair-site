# Contexto do projeto: demonstração da Workfair

> Escrito em 02/12/2026 para o Claude retomar o trabalho em outro computador (notebook).
> Leia este arquivo inteiro e depois o `README.md`. Antes de executar qualquer comando, confira se
> o que está aqui ainda vale (Seção 2, "Como conferir o estado real").

---

## 1. Quem é quem e qual é o objetivo

- **Lorhan** (LM Nexus, agência de software e automação em Serra/ES) está fazendo uma **landing page
  de demonstração** para o cliente **Workfair**, consultoria de Saúde e Segurança do Trabalho (SST)
  da Grande Vitória/ES. Os donos são **André** e **Hugo** (só os primeiros nomes são conhecidos).
- A página fica em `https://lmnexus.com.br/exemplo-workfair/` **só para o cliente ver e aprovar**.
  Se ele aprovar, ela vira o site real em `workfair.com.br`.
- **Problema real do cliente:** ele anuncia no Google Ads e perde cerca de 60% das impressões por
  classificação do anúncio (Ad Rank). A qualidade da página de destino (relevância, velocidade,
  experiência no celular) entra no Índice de Qualidade. Por isso a página precisa ser uma boa
  **landing page de anúncio**, e não só bonita.
  Nota para o cliente: a página ajuda, mas o Ad Rank também depende de lance, anúncio e outros fatores.
- Site atual do cliente: `https://www.workfair.com.br/` (Joomla, template genérico de construção
  civil, sem H1, meta description quebrada, imagens com alt "The Alt Tag", sem prova social, sem
  PCMSO/LTCAT/NR-1 no texto).
- Concorrente que tira clientes: `onsest.com.br` (página única focada em conversão, "100% online,
  Brasil todo", sem rosto, endereço ou CNPJ). **Nunca citar o nome dele na página.**
- **Posicionamento da Workfair (o oposto):** consultoria **local**, que vai até a empresa (visita
  técnica) e resolve a parte digital (eSocial, documentos) com agilidade; **gente de verdade**
  (André e Hugo com função e registro); resposta rápida pelo WhatsApp. Público: construção civil,
  indústria, comércio e serviços de pequeno e médio porte no ES.

---

## 2. Estado atual (em 02/12/2026)

| Item | Estado |
|---|---|
| Código da página | **Pronto**, com build estático sem erros e `npm run dev` funcionando |
| Página publicada | **No ar** em `https://lmnexus.com.br/exemplo-workfair/`. Foi enviada por **ZIP no Gerenciador de Arquivos do hPanel** (pasta `public_html/exemplo-workfair`) |
| Verificação da página no ar | OK: responde 200; `noindex`; fontes, CSS e imagens carregam; CSP correta; endereço sem a barra final abre; `.htaccess` dá 403; site principal continua no ar; preview (Open Graph) correto para `facebookexternalhit`, `WhatsApp` e `Twitterbot`; imagem do preview com 1200×630 e 45 KB |
| **Dois alertas** na verificação | Causados pelo Cloudflare. Ver Seção 6, item 7 |
| Cliente já viu a página? | **Sim.** Hugo e André gostaram (retorno abaixo, "Retorno do cliente") |
| Git | Repositório privado `LM-Leal/Workfair-site`, clonado no desktop e no notebook |
| SSH da hospedagem | **Não configurado.** O script `npm run deploy` foi testado só num servidor simulado, nunca no real |
| WhatsApp | Sem número, de propósito: os botões aparecem mas não fazem nada |
| Dados da empresa, equipe, depoimentos | **Fictícios** (decisão do Lorhan, Seção 4) |

**Retorno do cliente (recebido em 02/12/2026, por áudio):**
- **Hugo:** gostou muito ("mais clean, mais profissional"); espera o OK do André.
- **André:** gostou. Pediu: (1) incluir o **LTIP** (Laudo de Insalubridade e Periculosidade): **feito**,
  slug `ltip`; (2) dizer que eles fazem **avaliações**: falta saber quais, **perguntar**; (3) eles
  querem atender **o Brasil todo**, não só a Grande Vitória. Feito em parte: o foco local continua (H1,
  SEO) e foi acrescentado "outros estados" na faixa de confiança, no comparativo e no FAQ. **Aguarda a
  opinião deles.** Perguntar também se o atendimento em outros estados é presencial ou a distância.
- O site atual deles é **Joomla** (conferido). O Lorhan achava que era Lovable: confirmar se existe
  outro site.

**Como conferir o estado real** (somente leitura, seguro de rodar):
- `git status` (se a pasta já for repositório) e `git log --oneline`
- `npm run verificar` (confere a página no ar)
- `Get-ChildItem` na pasta do projeto, para ver se `dist/` e `exemplo-workfair.zip` existem

---

## 3. O pedido original, resumido (o Claude do notebook não tem o texto original)

**Entrega pedida:** landing page estática (HTML/CSS/JS) em Astro + Tailwind, com base path
`/exemplo-workfair`, isolada do site da LM Nexus (layout, estilos e metadados próprios).

**Seções, nesta ordem:**
1. Faixa discreta no topo: "Página de demonstração — desenvolvida por LM Nexus" (fácil de remover, com comentário no código)
2. Header com logo, âncoras e botão "Falar no WhatsApp"
3. Hero: um único H1 com palavras-chave e local ("PGR, PCMSO, LTCAT e NR-1 para empresas da Grande Vitória"); subtítulo com a promessa; CTA principal (WhatsApp) e secundário "Ver serviços"
4. Faixa de confiança: atendimento na Grande Vitória, equipe técnica própria, eSocial SST, resposta pelo WhatsApp (sem números inventados)
5. Serviços (cards): PGR, PCMSO, LTCAT, riscos psicossociais (NR-1), eSocial SST, exames/ASO, CIPA, treinamentos de NRs, auditoria interna e perícia. Cada card tem "para quem é / quando precisa" e botão de WhatsApp com **mensagem pronta do serviço**
6. Como funciona (3 passos)
7. Destaque NR-1 / riscos psicossociais (**sem citar número de portaria nem data de vigência**; o Lorhan vai conferir)
8. Comparativo "consultoria só online" x "Workfair" (sem citar o concorrente)
9. Equipe (André e Hugo)
10. Depoimentos (3 cards marcados como exemplo)
11. FAQ (6 a 8 perguntas)
12. CTA final
13. Rodapé (razão social, CNPJ, endereço, telefones, e-mail, Instagram, política de privacidade)
14. Botão flutuante de WhatsApp (celular e computador)

**Regras do WhatsApp:** nenhum número no código. Botões completos no visual, mas sem função
enquanto `whatsappNumber` for `null`. Quando houver número, viram `https://wa.me/<numero>?text=<mensagem>`.
**Padrão de mensagem obrigatório:** "Olá! Vim pelo site e quero um orçamento de <SERVIÇO>.", porque o
**robô de atendimento da LM Nexus lê essa frase** para saber o serviço. Todo botão leva
`data-servico="<slug>"`. Evento `whatsapp_click` no `dataLayer` e GA4/Google Ads prontos, porém desligados.

**SEO:** `lang="pt-BR"`, um H1, hierarquia correta, title até ~60 e description até ~155 caracteres,
Open Graph e Twitter Card completos com imagem 1200×630 (o cliente reclamou do preview no WhatsApp),
JSON-LD `ProfessionalService` e `FAQPage`, alt descritivo. **Demo com `noindex, nofollow`** e um
comentário bem visível "REMOVER ao publicar em workfair.com.br"; `canonical` preparado para
`https://www.workfair.com.br/`.

**Design:** "mais chamativo e que atraia mais", mas chamativo **e confiável** (serviço técnico e
jurídico, nada de cara de promoção). Mobile first. Sem slider. Sem banco de imagens com pessoas
posando como equipe. Animações sutis, respeitando `prefers-reduced-motion`.

**Performance:** Lighthouse mobile ≥ 90 nas quatro categorias; imagens WebP com tamanho definido;
fontes auto-hospedadas com `font-display: swap`; contraste AA, foco visível, alvos de toque ≥ 44px.

**Texto:** português do Brasil, direto, falando com o dono ou o gestor de RH. Evitar "soluções
inovadoras", "transforme sua empresa", "excelência", "sinergia". **Não inventar fatos** (anos de
mercado, número de clientes, logos, valores de multa, prazos legais, números de portaria).

**Deploy pedido:** publicar na Hostinger (plano Business, compartilhado), mexer **somente** dentro de
`exemplo-workfair`, nunca apagar nada fora dela (no mesmo servidor roda o site da LM Nexus), credenciais
só em `.env.deploy` (no `.gitignore`), dry-run e **OK do Lorhan antes do primeiro envio**,
`npm run deploy` para republicar, e verificar depois (200, CSS e imagens, noindex, preview OG).

**Entregas finais pedidas:** código rodando, Lighthouse/axe, página publicada e verificada, lista
dos `[PREENCHER]` (agora substituída pela lista de dados de exemplo) e checklist de migração
para `workfair.com.br` (está no `README.md`).

---

## 4. Decisões do Lorhan

1. **Dados de exemplo no lugar de `[PREENCHER]`.** Ele mesmo vai explicar ao cliente que são fictícios.
   Todos os dados fictícios estão marcados `[EXEMPLO]` em `src/config/site.config.ts` (e listados no `README.md`).
2. **Todos os serviços do pedido ficam na página**, mesmo os que o site atual do cliente não cita
   (PGR, PCMSO, LTCAT e exames/ASO não aparecem como serviço no site atual). É um modelo; depois de ver,
   o cliente diz o que faz ou não.
3. **Logo:** usar o do site atual (PNG 180×70, verde e grafite). O ideal é pedir em vetor.
4. **Contatos reais não entram.** O site atual mostra telefones, e-mail e Instagram, mas o pedido foi
   para **não usar nenhum número**. Ficam os fictícios.
5. **Nome do concorrente:** nunca na página.
6. **Commit e push são do Lorhan**, não do Claude (Seção 12).
7. **Repositório novo e privado**, chamado `Workfair-site` (recomendado pelo Claude; não usar o
   repositório da LM Nexus nem o do Botnexus). Confirmar se o Lorhan já criou.
8. **Publicação de hoje por ZIP no hPanel**, para não depender do SSH.
9. Foi adicionado "· dados ilustrativos" à faixa de demonstração (o texto pedido é "Página de
   demonstração — desenvolvida por LM Nexus").

---

## 5. Descobertas de infraestrutura (importantes)

1. **Hospedagem do `lmnexus.com.br`:** o DNS está no **Cloudflare (proxy ligado)**, mas as respostas
   trazem `platform: hostinger`, `panel: hpanel` e LiteSpeed. A origem é a **Hostinger compartilhada**
   (não Vercel). O SSH precisa usar o **IP do hPanel**, nunca o domínio (o Cloudflare não repassa SSH).
   A porta SSH da Hostinger compartilhada é `65002`. Hipótese não confirmada: `147.79.84.144` (onde
   `bot.lmnexus.com.br` aponta) pode ser o IP dessa hospedagem; a porta 65002 está aberta nele.
2. **O SSH que o Lorhan já usa (`root@...`, projeto Botnexus) é de uma VPS** (n8n, Supabase, Evolution,
   Traefik), **não** da hospedagem do site. Não serve para publicar a página. O único host em
   `known_hosts` do desktop é essa VPS. O IP está em `Botnexus/PROJECT_CONTEXT.md`.
3. **CSP do site principal:** o `.htaccess` do `lmnexus.com.br` envia, com `Header always set`, uma
   política que bloqueia fontes auto-hospedadas (`font-src https://fonts.gstatic.com`, sem `'self'`)
   e scripts externos. Ela seria herdada pela subpasta. Por isso `public/.htaccess` desta página
   **substitui a CSP, com `always set`** (com outra forma, o servidor enviaria as duas políticas juntas).
4. **Risco do `deploy.php` da LM Nexus:** o site principal é publicado por um `deploy.php` no servidor.
   A Aula 10 mostra `git checkout -f` (preserva a subpasta), mas o `TODO.md` do `LM-Nexus-site` diz que
   depois passou a usar **`rsync`**. Se o `rsync` usar `--delete` na raiz, **o próximo push da LM Nexus
   apaga `exemplo-workfair`**. **Ainda não foi conferido.** O arquivo está no servidor (somente leitura
   para conferir). Enquanto não conferir, o Lorhan não deve dar push no site da LM Nexus.
5. **URLs antigas do cliente:** `/servicos`, `/esocial` e `/contato` dão **404**. As que funcionam são
   `/index.php/servicos`, `/index.php/esocial` e `/index.php/contato`. Os redirecionamentos 301 devem
   cobrir as duas formas (regra pronta no `README.md`).
6. **O site atual recebe documentos:** `/index.php/esocial` tem formulário para enviar cartão CNPJ e
   ficha de registro de empregados (e há um formulário de contato). A página nova **não** tem isso.
   Perguntar ao cliente se alguém usa.
7. **O Cloudflare mexe no HTML publicado** (dois alertas do `npm run verificar`):
   - **E-mail:** "Email Address Obfuscation" troca `contato@workfair.example` por `[email protected]`
     (link `/cdn-cgi/l/email-protection`, que responde 404) e injeta `email-decode.min.js`. Funciona
     (o script é do próprio domínio), mas é feio e o link de fallback dá 404.
   - **Script embutido:** o Cloudflare injeta um `<script>` com `window.__CF$cv$params` (detecção de
     JavaScript/robôs). A CSP desta pasta o bloqueia. Visualmente nada quebra, mas gera erro de CSP no
     console e pode baixar a nota de "Boas práticas" do Lighthouse na página real.
8. **E-mail do domínio do cliente:** o DNS de `workfair.com.br` está em `omegasx.com.br`. Na migração,
   **copiar MX, SPF e DKIM antes de trocar servidores DNS**, senão o e-mail cai.
9. **Cache:** o Cloudflare e o WhatsApp guardam cache da imagem do preview. Por isso o nome é
   versionado (`og-image-v1.jpg`); ao trocar a imagem, mudar para `v2` em `site.config.ts` (`seo.imagemOg`).
10. **Preview de link:** na demonstração, `og:url` aponta para a própria demo (não para `workfair.com.br`),
    senão a Meta puxaria o site antigo. O `canonical` só é emitido quando `modoDemo = false`.
11. **Lighthouse × noindex:** o `noindex` derruba o SEO a 63 (item `is-crawlable`). Isso é esperado.

---

## 6. O que foi feito (código)

Projeto novo e independente (o site da LM Nexus é HTML estático, não Astro/Next).
**Astro 7.4.13 + Tailwind 4.3.5** (plugin `@tailwindcss/vite`), fontes Archivo (títulos) e Source Sans 3
(texto) via Fontsource, só o subconjunto latino, auto-hospedadas e com preload. `sharp` para a imagem OG.
Sem JavaScript de terceiros. Todo JS fica em arquivo externo (a CSP proíbe inline). CSS embutido no HTML.

```
Workfair-site/
├─ CONTEXTO.md · PROMPT-NOTEBOOK.md · README.md
├─ astro.config.mjs            # site/base vêm de site.config.ts; CSS inline; assetsInlineLimit 0
├─ .env.deploy.example         # sem campo de senha (SSH por chave)
├─ .gitignore                  # ignora .env*, dist, node_modules, .astro, *.zip
├─ public/
│  ├─ .htaccess                # CSP própria (always set), cache, gzip, Options -Indexes
│  ├─ favicon.svg
│  └─ og-image-v1.jpg          # 1200x630, 45 KB, gerada por scripts/gerar-og.mjs
├─ scripts/
│  ├─ deploy.mjs               # envio por SSH+tar, com travas (Seção 8)
│  ├─ verificar.mjs            # confere a página publicada
│  └─ gerar-og.mjs             # npm run og
└─ src/
   ├─ config/site.config.ts    # modoDemo, dadosConfirmados, whatsappNumber, mensagens, medição, SEO, empresa, equipe
   ├─ data/servicos.ts · faq.ts
   ├─ layouts/Base.astro       # meta tags, OG, Twitter, noindex/canonical, JSON-LD, preload das fontes
   ├─ components/              # Cabecalho, Hero (inclui faixa de confiança), Servicos, ComoFunciona,
   │                           # DestaqueNR1, Comparativo, Equipe, Depoimentos, Faq, CtaFinal, Rodape,
   │                           # BotaoFlutuante, WhatsAppButton, Icone (SVG inline)
   ├─ scripts/site.ts          # medição (desligada), menu do celular, aparição ao rolar
   ├─ scripts/caminho.ts       # monta caminhos respeitando o base path
   ├─ assets/logo-workfair.png # PNG 180x70 baixado do site atual
   ├─ styles/global.css        # tokens do Tailwind, fontes, componentes
   └─ pages/index.astro · politica-de-privacidade.astro
```

**Pontos de projeto que importam:**
- `site.config.ts` concentra o que muda na migração. **`modoDemo = true`** liga a faixa, o `noindex`, o
  domínio `https://lmnexus.com.br` e o base `/exemplo-workfair`. Com `false`: tira faixa e noindex,
  emite o canonical, usa `https://www.workfair.com.br` e base `/`.
- **Trava de publicação:** com `modoDemo = false` e `dadosConfirmados = false`, o build **falha de
  propósito** ("Publicação bloqueada: ainda há dados de exemplo"). Testado.
- `WhatsAppButton.astro`: sem número vira `<button type="button">` inerte; com número, `<a>` para
  `wa.me` com `data-servico`. O tracking só conta cliques em `a[data-servico]`.
- Cores: verde da marca `#0B7447` e grafite `#373435` (extraídos do logo), base escura `#082A1D`,
  fundo claro `#F5F7F4`, **âmbar `#FFB020` só nos CTAs** (texto `#14100A`). Amarelo claro `#FFF6C2`
  só em avisos de exemplo.
- Foi escolhido `<details>` para o FAQ e o menu do celular (sem JavaScript pesado).
- FAQ com 8 perguntas, respostas **sem prazos legais, multas ou números de portaria**. Todas
  precisam de **revisão técnica de André e Hugo**.

---

## 7. Resultados dos testes (rodados no computador antes de publicar)

| Lighthouse mobile | Demonstração | Sem `noindex` |
|---|---|---|
| Desempenho | 99 | 100 |
| Acessibilidade | 100 | 100 |
| Boas práticas | 100 | 100 |
| SEO | **63** (só pelo `noindex`) | 100 |

- FCP e LCP de 0,8 s, CLS 0, peso total 85 KiB (servidor local com gzip).
- axe: **0 violações** em 320, 390 e 1366 px. Sem rolagem lateral. Sem erros no console, com a CSP
  real aplicada. Animação de rolagem testada com e sem `prefers-reduced-motion`.
- **Ainda não foi medido o Lighthouse na URL real** (o Cloudflare pode alterar o resultado, Seção 5, item 7).
- Os scripts de QA (puppeteer, axe, Lighthouse, servidor falso de deploy) eram temporários e **não estão
  no repositório**. Para repetir: `npx lighthouse@13.6.0 <url> --form-factor=mobile` e, se precisar do
  axe, `axe-core` via puppeteer-core com o Chrome instalado.

---

## 8. Deploy

**Caminho usado hoje (sem SSH):** `npm run build`, compactar o **conteúdo** de `dist/` (os arquivos na
raiz do ZIP, nunca a pasta `dist` dentro) com `tar.exe -a -c -f exemplo-workfair.zip -C dist <itens>` e
enviar pelo Gerenciador de Arquivos do hPanel, em `public_html/exemplo-workfair`, extraindo ali mesmo.
**Não usar `Compress-Archive` do PowerShell 5.1:** ele grava barras invertidas nos caminhos, que o servidor
Linux não entende. **Não clicar em "Implantar"** no hPanel (é outro mecanismo).

**Caminho futuro (`npm run deploy`):** `scripts/deploy.mjs` gera o build e envia com `tar` por `ssh`.
Travas: só aceita `DEPLOY_PATH` que termine em `domains/lmnexus.com.br/public_html/exemplo-workfair`
(com regex estrita; testado contra `..`, injeção e outras pastas); exige que `public_html` exista; recusa
destino que seja symlink; confere o `noindex` e o base path no build; **nunca apaga** nada no servidor;
só aplica `chmod` dentro da pasta. `--dry-run` lista tudo (e mostra o conteúdo de `public_html`) sem
gravar. Ao final roda `verificar.mjs`. Testado só contra um servidor simulado (nada fora da pasta mudou).

**Para ativar:** (1) no hPanel, Avançado, Acesso SSH, ligar e anotar IP, porta e usuário `u...`;
(2) criar uma chave **só para isso** neste computador:
`ssh-keygen -t ed25519 -f "$env:USERPROFILE\.ssh\hostinger_deploy" -C "deploy-hostinger"`;
(3) colar a chave **pública** no hPanel; (4) copiar `.env.deploy.example` para `.env.deploy` e preencher
(`DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_KEY`, porta 65002); (5) primeiro acesso manual para aceitar a
identificação: `ssh -i <chave> -p 65002 USUARIO@IP "pwd"`; (6) **ler o `deploy.php` do servidor** (Seção 5,
item 4); (7) `npm run deploy -- --dry-run`, **mostrar ao Lorhan e esperar o OK**; (8) `npm run deploy`.
**A chave e o `.env.deploy` são por computador.** No notebook é preciso repetir os passos 2 a 5.

---

## 9. Dados de exemplo a trocar antes do site oficial

Todos fictícios (CNPJ `00.000.000/0000-00`, telefones `(27) 90000-000x`, e-mail `@workfair.example`,
Instagram sem link, "Rua Exemplo, 000", cargos "Consultor de SST (cargo de exemplo)"):

- Razão social, CNPJ, endereço, CEP e cidade da sede (`site.config.ts`, `empresa`)
- Telefones de André e Hugo, e-mail, Instagram (`empresa`)
- Cargo e registro de André e Hugo (`equipe`) e **as fotos** (hoje silhuetas, `components/Equipe.astro`)
- Os 3 depoimentos (`components/Depoimentos.astro`), marcados "Exemplo — substituir por depoimento real"
- Prazo "até 15 dias úteis" e a regra de atendimento fora da Grande Vitória (`data/faq.ts`)
- Política de privacidade (`pages/politica-de-privacidade.astro`, é só um texto modelo)
- Logo em vetor (o PNG atual tem 180×70)

**A validar com a Workfair:** quais dos dez serviços eles realmente oferecem e **quem assina PCMSO,
ASO e LTCAT**; as respostas do FAQ e o texto da NR-1; as promessas da página (visita técnica, equipe
própria, acompanhamento, envio ao eSocial); o comparativo; números de portaria e datas da NR-1
(hoje a página não cita nenhum).

---

## 10. Próximos passos (em ordem sugerida)

1. **Perguntar ao Lorhan o que já aconteceu** desde 02/12: se já fez commit e push, se o cliente já viu
   a página, se há retorno dele.
2. **Passar o código para o notebook:** no desktop, o Lorhan faz commit e push para um **repositório
   privado novo `Workfair-site`** (Seção 12); no notebook, `git clone`, `npm install`, `npm run dev`.
3. **Corrigir os dois efeitos do Cloudflare** e republicar:
   - Proteger o e-mail do rodapé da ofuscação com `<!--email_off-->...<!--/email_off-->` (conferir se o
     Astro mantém o comentário no HTML gerado) **ou** o Lorhan desliga "Email Address Obfuscation" no
     Cloudflare só para esse caminho; a segunda opção mexe no domínio inteiro, então só com OK dele.
   - Ajustar `scripts/verificar.mjs` para tratar `/cdn-cgi/...` e o script injetado pelo Cloudflare como
     **informação**, não como falha.
   - Decidir o que fazer com o script de detecção de robôs (`window.__CF$cv$params`): é uma opção do
     Cloudflare ("JavaScript Detections"/Bot Fight Mode). Só o Lorhan pode mexer.
4. **Medir o Lighthouse na URL real** e comparar com o local.
5. **Ativar o SSH** (Seção 8) e **ler o `deploy.php`** do servidor. Só então o primeiro `npm run deploy -- --dry-run`.
6. **Retorno do cliente:** ajustar serviços, textos e dados reais; revisão técnica por André e Hugo.
7. **Quando houver número de WhatsApp aprovado:** preencher `whatsappNumber` e testar um clique em cada
   serviço. **Manter o padrão "quero um orçamento de <SERVIÇO>"**, porque o robô de atendimento lê.
8. **Se o cliente aprovar:** seguir o **checklist de migração do `README.md`** (backup, DNS e e-mail,
   `modoDemo = false`, `dadosConfirmados = true`, WhatsApp, GA4/Ads, CSP do Google, redirecionamentos
   301, robots/sitemap, ajustar os scripts que hoje só aceitam a demonstração, Search Console).

---

## 11. Armadilhas técnicas aprendidas

- **Tailwind 4:** não nomear uma cor de `base`, porque colide com a classe de tamanho `text-base`. A cor
  escura se chama `noite`.
- **CSP:** a regra do `.htaccess` desta pasta precisa ser `Header always set`, igual à do site principal.
- **Scripts:** nada de `<script>` com código dentro do HTML (a CSP proíbe). JSON-LD pode ficar inline.
- **Astro 7:** `astro preview` respeita o base path. Os caminhos internos usam `caminho()`
  (`src/scripts/caminho.ts`) e `import.meta.env.BASE_URL`.
- **Barra final:** `/exemplo-workfair` redireciona para `/exemplo-workfair/` (mod_dir) e depois responde 200.
- **Windows:** `rsync` e `lftp` não existem; por isso o deploy usa `tar` por SSH. O `tar` do PowerShell
  (`C:\Windows\System32\tar.exe`) é diferente do `tar` do Git Bash.
- **Cache de imagem OG:** mudar o nome do arquivo ao trocar a imagem.

---

## 12. Como o Lorhan quer trabalhar (regras que valem sempre)

- **Língua:** português do Brasil. Respostas **curtas, claras e fáceis de ler**: o Lorhan está com a visão
  cansada. Frases diretas, passos numerados, sem blocos grandes de texto. Pronomes neutros para pessoas
  cujo gênero não foi informado.
- **Commits:** **quem faz `git add`, `git commit` e `git push` é o Lorhan.** O Claude **não** roda esses
  comandos, a não ser que ele autorize explicitamente naquele caso. Na hora do commit, o Claude deve:
  lembrar, sugerir a mensagem em português no formato `tipo: mensagem` (`feat`, `fix`, `docs`, `chore`),
  **enviar os comandos completos e na ordem, prontos para copiar, com os nomes dos arquivos**, dizer o que
  deve aparecer na tela depois de cada comando e corrigir se ele mandar algo errado.
  Isso vale até ele pedir para parar de mandar os comandos.
- **Onde:** terminal do VS Code (PowerShell), na pasta do projeto. **Um comando por linha** (o PowerShell
  não aceita `&&`). Sequência: `git status`, `git add <arquivos>`, `git status`, `git commit -m "tipo: mensagem"`,
  `git push`. `git add .` só quando o `git status` mostrar apenas o que se quer enviar (nunca `.env`).
  `git pull` no começo de cada sessão (desktop e notebook). `git init` só uma vez, num projeto novo.
  Em projetos com deploy automático, **push publica o site**; neste projeto, **push não publica nada**.
- **Antes de ações difíceis de desfazer ou visíveis para fora** (publicar, apagar, sobrescrever, mexer em
  DNS, no Cloudflare ou em outro projeto), **perguntar primeiro**. O Lorhan prefere que o Claude responda
  às dúvidas **antes** de rodar comandos quando ele pedir isso.
- **Não inventar fatos** nem usar números reais de WhatsApp. Não citar o concorrente.
- **Segurança:** nunca escrever senha, token ou conteúdo de chave em arquivo, commit, log ou chat.
- Este arquivo existe porque a memória do Claude no desktop **não** vai para o notebook. As regras globais
  do Lorhan ficam em `C:\Users\Lorha\.claude\CLAUDE.md` no desktop; se o notebook não tiver esse arquivo,
  **valem as regras desta seção**.

---

## 13. Comandos do dia a dia

| Comando | O que faz |
|---|---|
| `npm install` | Instala as dependências (1ª vez em cada computador) |
| `npm run dev` | Roda local em `http://localhost:4321/exemplo-workfair/` |
| `npm run build` | Gera `dist/` |
| `npm run og` | Gera de novo a imagem de compartilhamento |
| `npm run verificar` | Confere a página no ar (ou: `node scripts/verificar.mjs <url>`) |
| `npm run deploy -- --dry-run` | Simula o envio por SSH (precisa do `.env.deploy`) |
| `npm run deploy` | Build, envio e verificação (precisa do SSH ativo) |
