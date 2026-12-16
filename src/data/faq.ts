/**
 * Perguntas frequentes. A lista alimenta a seção da página e o JSON-LD FAQPage.
 * REVISÃO TÉCNICA: André e Hugo precisam aprovar todas as respostas.
 * Não inclua prazos legais, valores de multa ou números de portaria sem conferir.
 */
export interface Pergunta {
  pergunta: string;
  resposta: string;
}

export const faq: Pergunta[] = [
  {
    pergunta: 'Quem precisa ter PGR?',
    resposta:
      'Em regra, empresas com empregados contratados pela CLT precisam gerenciar os riscos ocupacionais, e o PGR é o programa que organiza esse gerenciamento. A NR-1 prevê tratamento diferenciado e hipóteses de dispensa para o MEI e para algumas microempresas e empresas de pequeno porte, conforme o grau de risco e as exposições identificadas. No diagnóstico, verificamos em qual situação a sua empresa está.',
  },
  {
    pergunta: 'Qual é a diferença entre PGR e PCMSO?',
    resposta:
      'O PGR, ligado à NR-1, identifica e avalia os riscos do trabalho e define o plano de ação. O PCMSO, previsto na NR-7, é o programa médico: acompanha a saúde dos trabalhadores e define os exames com base nos riscos do PGR. Um depende das informações do outro.',
  },
  {
    pergunta: 'Quando o LTCAT é obrigatório?',
    resposta:
      'O LTCAT é o laudo previdenciário que registra se há exposição a agentes nocivos que podem dar direito à aposentadoria especial. Ele embasa as informações de exposição que a empresa presta ao INSS, hoje por meio do eSocial, e deve ser assinado por médico do trabalho ou engenheiro de segurança do trabalho. Também precisa ser revisto quando o ambiente de trabalho muda. O PGR não o substitui automaticamente, por isso avaliamos o seu caso no diagnóstico.',
  },
  {
    pergunta: 'O que muda com a NR-1 e os riscos psicossociais?',
    resposta:
      'Os fatores de risco psicossociais relacionados ao trabalho passam a fazer parte do gerenciamento de riscos ocupacionais. Na prática, a empresa precisa identificar e avaliar esses fatores, incluí-los no inventário de riscos e no plano de ação do PGR e acompanhar as medidas adotadas.',
  },
  {
    pergunta: 'A avaliação psicossocial é um teste psicológico dos funcionários?',
    resposta:
      'Não. O foco está nas condições e na organização do trabalho, como sobrecarga, metas, falta de apoio e assédio. O objetivo não é dar diagnóstico de saúde mental a cada pessoa.',
  },
  {
    pergunta: 'Quais são os eventos de SST no eSocial?',
    resposta:
      'São três: S-2210, para a Comunicação de Acidente de Trabalho (CAT); S-2220, para o monitoramento da saúde do trabalhador; e S-2240, para as condições ambientais do trabalho e a exposição a agentes nocivos. Podemos conferir o que está pendente na sua empresa.',
  },
  {
    // [EXEMPLO] O prazo abaixo é fictício. Confirmar com a Workfair.
    pergunta: 'Quanto tempo leva para receber os documentos?',
    resposta:
      'Depende do número de funções, dos ambientes e das informações disponíveis. Como referência de exemplo, a documentação de uma empresa de pequeno porte pode ficar pronta em até 15 dias úteis após a visita técnica. O prazo do seu caso vai no orçamento.',
  },
  {
    // [EXEMPLO] A política de atendimento abaixo é fictícia. Confirmar com a Workfair.
    pergunta: 'Vocês atendem fora da Grande Vitória?',
    resposta:
      'Sim. Nossa base é a Grande Vitória (Vitória, Vila Velha, Serra, Cariacica, Viana, Guarapari e Fundão), e também atendemos empresas de outras cidades do Espírito Santo e de outros estados. Fale com a gente para combinar como será o atendimento no seu caso.',
  },
];
