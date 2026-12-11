export interface CapituloVideo {
  tempo: string;
  titulo: string;
}

export interface GaleriaItem {
  src: string;
  alt: string;
  legenda: string;
  categoria: 'perspectiva' | 'planta';
}

export interface FichaItem {
  label: string;
  valor: string;
}

export interface SimulacaoEmpreendimento {
  precoAPartir?: number;
  aceitaMcmvFaixa4: boolean;
  aceitaChequeMorarBem: boolean;
  percentualFinanciamentoMax: number;
  observacaoCurta: string;
}

export interface ComparativoEmpreendimento {
  metragem: string;
  valorM2: string;
  distanciaMetro: string;
  prazoEntrega: string;
  taxaCondominioEstimada: string;
}

export interface Empreendimento {
  slug: string;
  episodio: string;
  nome: string;
  regiao: string;
  endereco: string;
  statusObra: string;
  previsaoEntrega: string;
  destaquePreco: string;
  resumoCurto: string;
  resumoAnalise: string;
  tipologias: string;
  metragens: string;
  vagas: string;
  construtoraIncorporadora: string;
  youtubeVideoId?: string;
  thumbYoutube: string;
  imagemCapa: string;
  capitulos: CapituloVideo[];
  fichaTecnica: FichaItem[];
  lazer: string[];
  acabamentos: string[];
  condicoesCompra: string[];
  pontosPositivos: string[];
  pontosAtencao: string[];
  galeria: GaleriaItem[];
  ctaTexto: string;
  avisoCondicoes?: string;
  simulacao?: SimulacaoEmpreendimento;
  comparativo?: ComparativoEmpreendimento;
}
