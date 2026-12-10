import { SITE_CONFIG } from '../data/site';

export type OrigemWhatsApp =
  | 'header'
  | 'hero'
  | 'card'
  | 'ficha'
  | 'balanco'
  | 'simulacao'
  | 'flutuante'
  | 'rodape';

export interface WhatsAppLinkOptions {
  empreendimento?: string;
  slug?: string;
  origem: OrigemWhatsApp;
  mensagemExtra?: string;
}

export function buildWhatsAppUrl({
  empreendimento,
  slug = 'geral',
  origem,
  mensagemExtra,
}: WhatsAppLinkOptions): string {
  const baseText = empreendimento
    ? `Olá Anderson, vi a análise do ${empreendimento} no site Quero Morar e gostaria de mais informações.`
    : 'Olá Anderson, vim pelo site Quero Morar e gostaria de ajuda para escolher um apartamento no DF.';

  const fullText = mensagemExtra ? `${baseText} ${mensagemExtra}` : baseText;
  const tag = `[ref:${slug}:${origem}]`;

  const params = new URLSearchParams({
    text: `${fullText} ${tag}`,
  });

  return `https://wa.me/${SITE_CONFIG.whatsappE164}?${params.toString()}`;
}
