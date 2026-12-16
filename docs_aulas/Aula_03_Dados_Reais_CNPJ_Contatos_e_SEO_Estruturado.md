# Aula 03 — Dados Reais via Consulta Pública de CNPJ, Links Seguros no Rodapé e SEO Estruturado (JSON-LD)

**Projeto:** Workfair Consultoria (Landing Page Astro + Tailwind CSS)  
**Data:** 16/12/2026  
**Objetivo da Aula:** Aprender a consultar dados cadastrais públicos de um CNPJ via API REST, estruturar informações comerciais em configuração centralizada, criar links externos seguros no rodapé e enriquecer os dados estruturados (`Schema.org`) para mecanismos de busca.

---

## 1. Consulta Pública de CNPJ via API REST

Para preencher a razão social e o endereço oficiais do CNPJ `46.444.334/0001-55` sem risco de erro de digitação, consultamos o endpoint público da **BrasilAPI**:

```text
GET https://brasilapi.com.br/api/cnpj/v1/46444334000155
```

### Retorno estruturado (JSON)
- `razao_social`: `"WORK FAIR CONSULTORIA LTDA"`
- `descricao_tipo_de_logradouro`: `"AVENIDA"`
- `logradouro`: `"PRIMEIRA AVENIDA"`
- `numero`: `"26"`
- `complemento`: `"QUADRA02B ANDAR 01 SALA 01"`
- `bairro`: `"PARQUE RESIDENCIAL LARANJEIRAS"`
- `municipio`: `"SERRA"`
- `uf`: `"ES"`
- `cep`: `"29165155"`

Esses dados brutos vêm em caixa alta direto da Receita Federal. Para exibição na interface e nos dados estruturados, padronizamos com capitalização legível (*Title Case*) e formatação brasileira de CEP (`29165-155`).

---

## 2. Centralização dos Contatos Reais (`src/config/site.config.ts`)

No objeto `empresa` em `src/config/site.config.ts`:

```ts
export const empresa = {
  nome: 'Workfair Consultoria',
  razaoSocial: 'Work Fair Consultoria Ltda.',
  cnpj: '46.444.334/0001-55',
  endereco: {
    rua: 'Av. Primeira Avenida, 26, Quadra 02B, Andar 01, Sala 01, Parque Residencial Laranjeiras',
    cidade: 'Serra',
    uf: 'ES',
    cep: '29165-155',
  },
  telefones: [
    { nome: 'André', numero: '(27) 99620-0266' },
    { nome: 'Hugo', numero: '(27) 99810-1993' },
  ],
  email: 'contato@workfair.example', // [EXEMPLO]
  instagram: '@workfair_consultoria',
  instagramUrl: 'https://www.instagram.com/workfair_consultoria/',
};
```

### Por que separar `instagram` e `instagramUrl`?
- `instagram` guarda o texto legível exibido na tela (`@workfair_consultoria`), tornando a leitura limpa para o usuário.
- `instagramUrl` guarda o endereço completo (`https://www.instagram.com/workfair_consultoria/`), usado tanto no atributo `href` do rodapé quanto na propriedade `sameAs` do SEO estruturado.
- O campo `email` foi mantido como `[EXEMPLO]` porque a consulta pública do CNPJ não possui e-mail cadastrado (`null`) e ainda será informado o e-mail corporativo definitivo.

---

## 3. Link Externo Acessível e Seguro (`src/components/Rodape.astro`)

No componente do rodapé:

```astro
<li>
  Instagram:{' '}
  <a
    href={empresa.instagramUrl}
    target="_blank"
    rel="noopener noreferrer"
    class="underline hover:text-white"
  >
    {empresa.instagram}
  </a>
</li>
```

### Boas práticas aplicadas
1. **`target="_blank"` + `rel="noopener noreferrer"`:** Abre o perfil do Instagram em uma nova aba sem permitir que a página externa manipule a aba original via `window.opener` (prevenção contra *reverse tabnabbing*).
2. **Contraste e indicador visual (`underline hover:text-white`):** Em fundos escuros (`--color-noite`), depender apenas de cor para diferenciar links prejudica a acessibilidade. O sublinhado fixo (`underline`) garante identificação imediata do link por qualquer usuário, inclusive em dispositivos móveis onde não existe *hover*.

---

## 4. Enriquecimento de SEO Local via JSON-LD (`src/pages/index.astro`)

No objeto `negocio` (esquema `ProfessionalService` da `Schema.org`):

```ts
const negocio = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${canonicalOficial}#empresa`,
  name: empresa.nome,
  legalName: empresa.razaoSocial,
  taxID: empresa.cnpj,
  description: seo.descricao,
  url: canonicalOficial,
  email: empresa.email,
  telephone: '+55-27-99810-1993',
  sameAs: [empresa.instagramUrl],
  ...
};
```

### O que essas duas propriedades fazem pelos buscadores?
- **`telephone`:** Informa oficialmente ao Google o telefone comercial principal da empresa em formato internacional (`+55-27-99810-1993`).
- **`sameAs`:** Lista os perfis oficiais da empresa em redes sociais (`https://www.instagram.com/workfair_consultoria/`). Isso ajuda o Google a conectar o site institucional ao Instagram oficial no *Knowledge Graph* e fortalece sinais de autenticidade para SEO local.
