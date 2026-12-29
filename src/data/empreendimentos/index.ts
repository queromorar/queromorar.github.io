import { vibratto } from './vibratto';
import { residencialEsplendore } from './residencial-esplendore';
import { nexusUrbanResidence } from './nexus-urban-residence';
import type { Empreendimento } from '../types';

export const EMPREENDIMENTOS: Empreendimento[] = [
  vibratto,
  residencialEsplendore,
  nexusUrbanResidence,
];

export function getEmpreendimentoBySlug(slug: string): Empreendimento | undefined {
  return EMPREENDIMENTOS.find((item) => item.slug === slug);
}
