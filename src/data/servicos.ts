import type { ServicoSlug } from '../config/site.config';
import type { IconeNome } from '../components/Icone.astro';

export interface Servico {
  slug: Exclude<ServicoSlug, 'geral'>;
  nome: string;
  titulo: string;
  quando: string;
  icone: IconeNome;
}

export const servicos: Servico[] = [
  {
    slug: 'pgr',
    nome: 'PGR',
    titulo: 'PGR: Programa de Gerenciamento de Riscos',
    quando:
      'Para a empresa que precisa identificar os riscos de cada função e manter um plano de ação atualizado.',
    icone: 'prancheta',
  },
  {
    slug: 'pcmso',
    nome: 'PCMSO',
    titulo: 'PCMSO: Controle Médico de Saúde Ocupacional',
    quando:
      'Para definir os exames de cada função e acompanhar a saúde da equipe com base nos riscos levantados no PGR.',
    icone: 'coracao',
  },
  {
    slug: 'ltcat',
    nome: 'LTCAT',
    titulo: 'LTCAT: Laudo das Condições Ambientais',
    quando:
      'Para registrar a exposição a agentes nocivos e embasar as informações previdenciárias dos trabalhadores.',
    icone: 'laudo',
  },
  {
    slug: 'ltip',
    nome: 'LTIP',
    titulo: 'LTIP: Laudo de Insalubridade e Periculosidade',
    quando:
      'Para saber se uma função dá direito ao adicional de insalubridade (NR-15) ou de periculosidade (NR-16).',
    icone: 'alerta',
  },
  {
    slug: 'riscos-psicossociais',
    nome: 'riscos psicossociais',
    titulo: 'Riscos psicossociais (NR-1)',
    quando:
      'Para incluir fatores como sobrecarga, pressão excessiva e assédio no gerenciamento de riscos da empresa.',
    icone: 'pessoas',
  },
  {
    slug: 'esocial',
    nome: 'eSocial SST',
    titulo: 'eSocial SST',
    quando:
      'Para quem precisa enviar os eventos de SST (S-2210, S-2220 e S-2240) com informações corretas e sem acumular pendências.',
    icone: 'envio',
  },
  {
    slug: 'exames-aso',
    nome: 'exames e ASO',
    titulo: 'Exames ocupacionais e ASO',
    quando:
      'Na admissão, nos exames periódicos, no retorno ao trabalho, na mudança de riscos da função e na demissão.',
    icone: 'estetoscopio',
  },
  {
    slug: 'cipa',
    nome: 'CIPA',
    titulo: 'CIPA',
    quando:
      'Para formar a CIPA ou preparar o representante designado pela NR-5, da organização do processo ao treinamento.',
    icone: 'escudo',
  },
  {
    slug: 'treinamentos-nr',
    nome: 'treinamentos',
    titulo: 'Treinamentos de NRs',
    quando:
      'Quando a função exige capacitação, como trabalho em altura (NR-35), eletricidade (NR-10) ou máquinas (NR-12).',
    icone: 'capacete',
  },
  {
    slug: 'auditoria-pericia',
    nome: 'auditoria e perícia',
    titulo: 'Auditoria interna e perícia',
    quando:
      'Para conferir a segurança antes de uma fiscalização ou ter apoio técnico em uma perícia trabalhista.',
    icone: 'lupa',
  },
];
