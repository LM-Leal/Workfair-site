/**
 * Configuração central da página. Quase tudo que muda entre a demonstração
 * e o site oficial está neste arquivo.
 */

// =====================================================================
// 1. MODO DEMONSTRAÇÃO
// =====================================================================
// true  = faixa "Página de demonstração" + meta noindex + sem canonical.
// false = site oficial (workfair.com.br).
export const modoDemo: boolean = true;

// =====================================================================
// 2. DADOS DE EXEMPLO
// =====================================================================
// Enquanto for false, o build do site oficial (modoDemo = false) FALHA.
// Mude para true só depois de trocar TODOS os dados marcados com [EXEMPLO]
// neste arquivo, em src/data/faq.ts e na página de privacidade.
export const dadosConfirmados: boolean = false;

if (!modoDemo && !dadosConfirmados) {
  throw new Error(
    'Publicação bloqueada: ainda há dados de exemplo. Troque os dados [EXEMPLO] e defina dadosConfirmados = true em src/config/site.config.ts.',
  );
}

// =====================================================================
// 3. ENDEREÇOS DO SITE
// =====================================================================
// No site oficial: dominio 'https://www.workfair.com.br' e base '/'.
export const dominio = modoDemo ? 'https://lmnexus.com.br' : 'https://www.workfair.com.br';
export const base = modoDemo ? '/exemplo-workfair' : '/';

// Usado só quando modoDemo = false.
export const canonicalOficial = 'https://www.workfair.com.br/';

// =====================================================================
// 4. WHATSAPP
// =====================================================================
// null = botões aparecem, mas não fazem nada.
// Para ligar: coloque o número com 55 + DDD, só dígitos, entre aspas.
export const whatsappNumber: string | null = '5527998101993';

// O robô de atendimento lê "quero um orçamento de <SERVIÇO>".
// Mantenha esse padrão ao editar as mensagens.
export const mensagens = {
  geral: 'Olá! Vim pelo site e quero um orçamento de consultoria em SST.',
  pgr: 'Olá! Vim pelo site e quero um orçamento de PGR.',
  pcmso: 'Olá! Vim pelo site e quero um orçamento de PCMSO.',
  ltcat: 'Olá! Vim pelo site e quero um orçamento de LTCAT.',
  ltip: 'Olá! Vim pelo site e quero um orçamento de LTIP.',
  'riscos-psicossociais':
    'Olá! Vim pelo site e quero um orçamento de avaliação de riscos psicossociais (NR-1).',
  esocial: 'Olá! Vim pelo site e quero um orçamento de eSocial SST.',
  'exames-aso': 'Olá! Vim pelo site e quero um orçamento de exames ocupacionais e ASO.',
  cipa: 'Olá! Vim pelo site e quero um orçamento de CIPA.',
  'treinamentos-nr': 'Olá! Vim pelo site e quero um orçamento de treinamentos de NRs.',
  'auditoria-pericia': 'Olá! Vim pelo site e quero um orçamento de auditoria interna e perícia.',
} as const;

export type ServicoSlug = keyof typeof mensagens;

// =====================================================================
// 5. MEDIÇÃO (GA4 e Google Ads): DESLIGADA
// =====================================================================
// Para ligar: ativo = true, IDs reais e liberar os domínios do Google na
// política de segurança (public/.htaccess). Ver README.md.
export const medicao = {
  ativo: false,
  ga4Id: 'G-XXXXXXXXXX',
  adsId: 'AW-XXXXXXXXXX',
  adsRotuloConversao: 'XXXXXXXXXXXXXXXX',
};

// =====================================================================
// 6. SEO E COMPARTILHAMENTO
// =====================================================================
export const seo = {
  titulo: 'PGR, PCMSO, LTCAT e NR-1 na Grande Vitória/ES | Workfair',
  descricao:
    'PGR, PCMSO, LTCAT, NR-1 e eSocial SST para empresas da Grande Vitória/ES. Visita técnica e documentação em dia. Peça um orçamento à Workfair.',
  // Ao trocar a imagem, mude o nome (v2, v3): o Cloudflare e o WhatsApp guardam cache.
  imagemOg: 'og-image-v1.jpg',
  imagemOgAlt:
    'Workfair: PGR, PCMSO, LTCAT, NR-1 e eSocial SST para empresas da Grande Vitória/ES',
};

// Os sete municípios da Região Metropolitana da Grande Vitória.
export const cidades = [
  'Vitória',
  'Vila Velha',
  'Serra',
  'Cariacica',
  'Viana',
  'Guarapari',
  'Fundão',
];

// =====================================================================
// 7. EMPRESA  [EXEMPLO] Todos os dados abaixo são FICTÍCIOS.
// =====================================================================
export const empresa = {
  nome: 'Workfair Consultoria',
  razaoSocial: 'Workfair Consultoria Ltda. (razão social de exemplo)', // [EXEMPLO]
  cnpj: '00.000.000/0000-00', // [EXEMPLO]
  endereco: {
    rua: 'Rua Exemplo, 000, Centro', // [EXEMPLO]
    cidade: 'Serra', // [EXEMPLO]
    uf: 'ES',
    cep: '29000-000', // [EXEMPLO]
  },
  telefones: [
    { nome: 'André', numero: '(27) 90000-0000' }, // [EXEMPLO]
    { nome: 'Hugo', numero: '(27) 90000-0001' }, // [EXEMPLO]
  ],
  email: 'contato@workfair.example', // [EXEMPLO]
  instagram: '@instagram.de.exemplo', // [EXEMPLO] sem link de propósito
};

// =====================================================================
// 8. EQUIPE  [EXEMPLO] Cargos e registros FICTÍCIOS.
// =====================================================================
export const equipe = [
  {
    nome: 'André',
    cargo: 'Consultor de SST (cargo de exemplo)', // [EXEMPLO]
    registro: 'Registro profissional nº 000000/ES (exemplo)', // [EXEMPLO]
  },
  {
    nome: 'Hugo',
    cargo: 'Consultor de SST (cargo de exemplo)', // [EXEMPLO]
    registro: 'Registro profissional nº 000001/ES (exemplo)', // [EXEMPLO]
  },
];
