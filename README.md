# Workfair: landing page

Astro + Tailwind, saída 100% estática.
Demonstração: `https://lmnexus.com.br/exemplo-workfair/`

## Comandos

| Comando | O que faz |
|---|---|
| `npm install` | Instala as dependências (primeira vez em cada computador) |
| `npm run dev` | Roda no computador: `http://localhost:4321/exemplo-workfair/` |
| `npm run build` | Gera a pasta `dist/` |
| `npm run deploy -- --dry-run` | Gera o build e mostra o que seria enviado, sem gravar nada |
| `npm run deploy` | Gera o build, envia e verifica a página publicada |
| `npm run verificar` | Só verifica a página publicada |
| `npm run og` | Gera de novo a imagem de compartilhamento |

## Deploy

1. Copie `.env.deploy.example` para `.env.deploy` e preencha. O acesso é por chave SSH.
2. Faça o primeiro acesso manual para aceitar a identificação do servidor:
   `ssh -i CAMINHO_DA_CHAVE -p 65002 USUARIO@IP "pwd"`
3. Rode `npm run deploy -- --dry-run` e confira a lista.
4. Rode `npm run deploy`.

O script só aceita o destino `.../public_html/exemplo-workfair` e não apaga arquivos no servidor.

**Atenção:** o site da LM Nexus é publicado por um `deploy.php` no servidor. Antes do primeiro
deploy, confira se ele não usa `rsync --delete` na raiz. Se usar, é preciso acrescentar
`--exclude=exemplo-workfair`, senão o próximo push da LM Nexus apaga esta página.

## Onde editar

| O que | Arquivo |
|---|---|
| WhatsApp, modo demo, dados da empresa e equipe, SEO, GA4/Ads | `src/config/site.config.ts` |
| Serviços | `src/data/servicos.ts` |
| Perguntas frequentes | `src/data/faq.ts` |
| Depoimentos, comparativo, NR-1 e demais textos | `src/components/` |

## WhatsApp

Em `site.config.ts`, troque `whatsappNumber: null` pelo número com 55 + DDD, só dígitos.
Todos os botões viram links `wa.me` com a mensagem do serviço. O robô de atendimento lê a frase
"quero um orçamento de <SERVIÇO>".

## Dados de exemplo (trocar antes do site oficial)

| Dado | Onde |
|---|---|
| Razão social, CNPJ, endereço, CEP e cidade da sede | `site.config.ts` → `empresa` |
| Telefones de André e Hugo, e-mail, Instagram | `site.config.ts` → `empresa` |
| Cargo e registro de André e Hugo | `site.config.ts` → `equipe` |
| Fotos de André e Hugo (hoje são silhuetas) | `components/Equipe.astro` |
| Três depoimentos (texto e autor) | `components/Depoimentos.astro` |
| Prazo de "até 15 dias úteis" | `data/faq.ts` |
| Atendimento fora da Grande Vitória | `data/faq.ts` |
| Política de privacidade | `pages/politica-de-privacidade.astro` |
| Logo (PNG em alta resolução gerado a partir de `logo1.jpeg`; pedir em vetor SVG se disponível) | `assets/logo-workfair.png` |

## Para validar com a Workfair

- Quais dos dez serviços eles oferecem, e quem assina PCMSO, ASO e LTCAT.
- Todas as respostas do FAQ, o texto da NR-1 e os textos dos cartões de serviço.
- Promessas da página: visita técnica, equipe própria, acompanhamento, envio ao eSocial.
- Comparativo com "consultoria só online".
- Números de portaria e datas de vigência da NR-1 (hoje a página não cita nenhum).

## Migração para workfair.com.br

### Antes
- [ ] Perguntar se alguém usa o formulário de `/index.php/esocial` (recebe cartão CNPJ e ficha de
      registro de empregados). A página nova **não** tem esse formulário. O mesmo vale para o
      formulário de contato.
- [ ] Fazer backup do site atual.
- [ ] Anotar os registros DNS atuais, **principalmente MX, SPF e DKIM**. O DNS hoje está em
      `omegasx.com.br`. Trocar os servidores DNS sem copiar esses registros derruba o e-mail.
- [ ] Trocar todos os dados de exemplo (tabela acima). Remover os depoimentos se não houver reais.

### Código
- [ ] `modoDemo = false`: tira o `noindex` e a faixa de demonstração, ativa o canonical
      `https://www.workfair.com.br/` e muda o caminho base para `/`.
- [ ] `dadosConfirmados = true`. Enquanto for `false`, o build oficial falha de propósito.
- [ ] Preencher `whatsappNumber`.
- [ ] GA4 e Google Ads: preencher os IDs e o rótulo da conversão, e `medicao.ativo = true`.
- [ ] Liberar o Google na CSP de `public/.htaccess` (abaixo).
- [ ] Avaliar o aviso de cookies (LGPD) antes de ligar a medição.
- [ ] Acrescentar os redirecionamentos 301 (abaixo) e criar `robots.txt` e `sitemap.xml`.
- [ ] Ajustar `scripts/deploy.mjs` e `scripts/verificar.mjs`: hoje eles só aceitam a demonstração
      (destino, caminho base e `noindex`).

### Redirecionamentos 301 (no `.htaccess` da raiz)
Hoje `/servicos`, `/esocial` e `/contato` respondem 404. As páginas que funcionam ficam em
`/index.php/...`, e a regra cobre as duas formas.

```apache
RewriteEngine On
RewriteRule ^(index\.php/)?(servicos|esocial|contato)/?$ / [R=301,L]
RewriteRule ^index\.php/?$ / [R=301,L]
```

O destino é a raiz, sem âncora, para preservar os parâmetros dos anúncios (como `gclid`).

### CSP para GA4 e Google Ads
Acrescentar às diretivas e conferir no guia de CSP do Google na hora de ativar:

- `script-src`: `https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com`
- `img-src`: `https://www.googletagmanager.com https://*.google-analytics.com https://www.google.com https://www.google.com.br https://googleads.g.doubleclick.net`
- `connect-src`: `https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.google.com https://googleads.g.doubleclick.net`
- `frame-src`: `https://td.doubleclick.net https://www.googletagmanager.com`

### Depois
- [ ] Atualizar o URL final dos anúncios no Google Ads.
- [ ] Testar os 301, o botão do WhatsApp, a conversão e o preview do link.
- [ ] Enviar o sitemap no Search Console.
