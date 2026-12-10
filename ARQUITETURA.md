# Arquitetura & Estratégia de Conversão — Site Quero Morar

## 1. Visão Geral da Arquitetura
- **Gerador Estático:** Astro 5 (SSG — Static Site Generation) com TypeScript.
- **Motivo da escolha:**
  - Entrega HTML/CSS puro com zero JavaScript bloqueante (LCP < 1s no mobile 4G, essencial para quem vem de anúncios/YouTube no celular).
  - SEO nativo por empreendimento (meta tags, Open Graph, JSON-LD `RealEstateListing` / `VideoObject` e `sitemap.xml`).
  - Escalabilidade semanal: cada novo episódio do canal vira um arquivo de dados em `src/data/empreendimentos/`, gerando automaticamente a página dedicada, card na home e links de WhatsApp rastreáveis.
  - Custo zero de servidor e compatibilidade total com **Cloudflare Pages** na conta `contato.queromorar@gmail.com`.

## 2. Mapa de Rotas do MVP
- `/` — **Página Inicial (Conversão & Autoridade)**
  - Hero direto com proposta de valor ("Análises sinceras de imóveis no DF — sem maquiagem"), credenciais do Anderson Andrade (CRECI-DF 33943) e CTA imediato para WhatsApp + catálogo.
  - Vitrine dos Empreendimentos Analisados (Nexus Urban Residence e Residencial Esplendore) com badges de status, preço/condição, metragem e acesso rápido à análise.
  - Metodologia Quero Morar (3 pilares: Análise Técnica Real, Prós e Pontos de Atenção, Simulação Sem Compromisso).
  - Bloco Canal do YouTube (`@queromorar`) + Formulário rápido de pré-qualificação que encaminha o resumo direto para o WhatsApp do Anderson.
- `/empreendimentos/[slug]` — **Página Dedicada por Empreendimento**
  - `/empreendimentos/nexus-urban-residence` (Ep. 01)
  - `/empreendimentos/residencial-esplendore` (Ep. 02)
  - Estrutura de alta conversão:
    1. **Hero do Empreendimento** (título, região, destaque de preço/condição, CTA WhatsApp rastreável + âncora para vídeo).
    2. **Player Integrado do YouTube** (com capítulos do episódio; enquanto o vídeo estiver em revisão/não listado, exibe a miniatura oficial com aviso de estreia e link para `@queromorar`).
    3. **Ficha Técnica Estruturada** (localização, torres, unidades, metragens, vagas, previsão de entrega, construtora/comercialização).
    4. **Galeria & Plantas** (perspectivas do book + plantas humanizadas com aviso ilustrativo).
    5. **Balanço Sincero: Pontos Positivos vs. Pontos de Atenção** (o grande diferencial editorial do Quero Morar, que gera confiança antes do clique no WhatsApp).
    6. **Condições de Compra & Financiamento** + **Mini-Simulador / Pré-atendimento** que monta a mensagem personalizada no WhatsApp.
    7. **CTA Sticky Mobile / Barra Flutuante** rastreada por empreendimento.

## 3. Infraestrutura Isolada (`contato.queromorar@gmail.com`)
| Camada | Serviço Recomendado | Conta | Custo |
| :--- | :--- | :--- | :--- |
| Domínio | Registro.br (`queromorar.com.br` ou `queromorardf.com.br`) | `contato.queromorar@gmail.com` | ~R$ 40/ano |
| DNS + CDN + SSL | Cloudflare | `contato.queromorar@gmail.com` | Grátis |
| Repositório | GitHub (privado) | `contato.queromorar@gmail.com` | Grátis |
| Hospedagem | Cloudflare Pages | `contato.queromorar@gmail.com` | Grátis |
| Analytics | Google Analytics 4 + Search Console | `contato.queromorar@gmail.com` | Grátis |
| Rastreamento WhatsApp | Eventos GA4 (`whatsapp_click`) + UTM + texto pré-preenchido | `contato.queromorar@gmail.com` | Grátis |
