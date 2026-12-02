# Prompt para iniciar a conversa no notebook

Antes: no notebook, abra a pasta do projeto no VS Code. Se ainda não existir, use `git clone` do
repositório privado `Workfair-site` e depois `npm install`. Cole o texto abaixo na primeira mensagem.

---

```
Oi, Claude. Vou continuar um projeto que começamos em outro computador (o desktop). Você não tem a
memória daquela conversa, então todo o contexto está nos arquivos da pasta do projeto.

PRIMEIRO, sem rodar nenhum comando que altere algo:
1. Rode "git pull" (regra minha: no começo de toda sessão) e depois leia, nesta ordem, CONTEXTO.md
   e README.md na pasta do projeto.
2. Me responda com um resumo curto (no máximo 12 linhas): o que é o projeto, o estado atual e os
   3 próximos passos que você acha mais importantes. Se algo no CONTEXTO.md parecer
   desatualizado, confira com comandos somente de leitura (git status, git log --oneline,
   npm run verificar) e me avise.
3. Depois me pergunte o que eu já fiz desde a última atualização do CONTEXTO.md (commit, link
   enviado ao cliente, retorno dele, SSH) e espere minha resposta antes de seguir.

REGRAS QUE VALEM SEMPRE (estão detalhadas na Seção 12 do CONTEXTO.md):
- Respostas curtas e fáceis de ler: estou com a visão cansada. Português do Brasil.
- Commit e push são MEUS. Você não roda git add, git commit nem git push, a menos que eu autorize
  naquele caso. Na hora, me lembre, sugira a mensagem (tipo: mensagem, em português) e me mande os
  comandos completos, um por linha (PowerShell), dizendo o que deve aparecer na tela.
- Antes de qualquer ação difícil de desfazer ou visível para fora (publicar no servidor, apagar,
  mexer em DNS, Cloudflare ou em outro projeto), me pergunte primeiro. Se eu pedir para você
  responder antes de rodar comandos, só responda.
- Não invente fatos, não use número real de WhatsApp e nunca cite o nome do concorrente na página.
- Nunca escreva senha, token ou conteúdo de chave em arquivo, commit ou resposta.

O QUE EU QUERO FAZER HOJE:
[ESCREVA AQUI. Exemplos: "o cliente respondeu, vou te passar o retorno" / "quero corrigir o e-mail
do rodapé que o Cloudflare está alterando" / "quero configurar o SSH no notebook" / "quero medir
o Lighthouse da página no ar"]
```
