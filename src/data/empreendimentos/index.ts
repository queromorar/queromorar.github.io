import { nexusUrbanResidence } from './nexus-urban-residence';
import { residencialEsplendore } from './residencial-esplendore';
import type { Empreendimento } from '../types';

export const EMPREENDIMENTOS: Empreendimento[] = [
  nexusUrbanResidence,
  residencialEsplendore,
];

export function getEmpreendimentoBySlug(slug: string): Empreendimento | undefined {
  return EMPREENDIMENTOS.find((item) => item.slug === slug);
}
