# Arquitetura & Estratégia de Conversão — Site Quero Morar

**Última atualização:** 29/12/2026
**URL em produção:** `https://queromorar.github.io/`
**Repositório:** `https://github.com/queromorar/queromorar.github.io` (conta `queromorar` / `contato.queromorar@gmail.com`)

## 1. Visão Geral da Arquitetura
- **Gerador Estático:** Astro 5 (SSG — Static Site Generation) com TypeScript (`astro.config.mjs` com `output: 'static'` e `site: 'https://queromorar.github.io'`).
- **Motivo da escolha:**
  - Entrega HTML/CSS estático ultraleve (LCP rápido no mobile 4G para audiência vinda do YouTube e WhatsApp).
  - SEO e compartilhamento nativos por empreendimento (meta tags, `canonical` e `og:image` apontando para as imagens `.webp` em produção).
  - Escalabilidade semanal: cada novo episódio vira um arquivo em `src/data/empreendimentos/`, alimentando automaticamente a vitrine da Home, o Comparador Lado a Lado, a Calculadora Reversa, o rodapé dinâmico e a rota `/empreendimentos/<slug>/`.
  - Deploy automatizado via GitHub Actions (`.github/workflows/deploy.yml`) no **GitHub Pages**, com custo zero.

## 2. Mapa de Rotas e Recursos Ativos
- `/` — **Página Inicial (Conversão & Autoridade)**
  - **Hero** com proposta editorial, credenciais de Anderson Andrade (`CRECI-DF 33943`), direção/edição (`Teodoro Garcia`) e CTA direto para WhatsApp + YouTube (`@queromorar`).
  - **Catálogo de Empreendimentos** (ordenado do episódio mais recente para o mais antigo), com cards contendo botão **+ Comparar**, acesso à análise completa e WhatsApp rastreável.
  - **Comparador Lado a Lado** (`src/components/ComparadorEmpreendimentos.astro`): compara 2 ou 3 empreendimentos em metragem, valor do m², distância do metrô, prazo de entrega, condomínio estimado, vagas e condições.
  - **Metodologia Quero Morar** (3 pilares: localização real, planta/acabamento e planejamento financeiro).
  - **Calculadora Reversa de Poder de Compra** (`src/components/CalculadoraPoderCompra.astro`): estima teto de financiamento (MCMV Faixas 1–3, MCMV Faixa 4, SBPE/SFH e Cheque Morar Bem DF) a partir de renda familiar, FGTS e entrada, cruzando em tempo real com o catálogo.
- `/empreendimentos/[slug]` — **Página Dedicada por Empreendimento**
  - `/empreendimentos/vibratto/` (Ep. 03 — Águas Claras · DF · YouTube `cDm4EHO2KIk`)
  - `/empreendimentos/residencial-esplendore/` (Ep. 02 — Taguatinga Norte · DF · YouTube `sx33nCtWV6I`)
  - `/empreendimentos/nexus-urban-residence/` (Ep. 01 — Taguatinga Sul · DF · YouTube `Fc4-2-jAXmk`)
  - Estrutura de alta conversão:
    1. **Hero do Empreendimento** (destaque de preço/condição, resumo sincero, CTA WhatsApp rastreável e atalho para vídeo).
    2. **Player Integrado do YouTube com Capítulos Clicáveis** (`youtube-nocookie.com/embed/...`): no 1º clique antes do play, inicia direto no segundo exato (`autoplay=1&start=...`); durante a reprodução, salta via `postMessage` (`seekTo`) sem recarregar o player. Lista com rolagem interna alinhada ao vídeo.
    3. **Ficha Técnica Estruturada**, **Lazer** e **Acabamentos/Diferenciais**.
    4. **Balanço Sincero:** Pontos Positivos vs. Pontos de Atenção.
    5. **Galeria de Plantas e Perspectivas** (`.webp` otimizadas; plantas exibidas com `object-fit: contain` para não cortar cotas nem legendas).
    6. **Condições Comerciais + Termômetro de Lançamento (Alerta de Tabela)** integrado ao Google Apps Script (`docs/alerta-tabela-apps-script.gs`, conta `contato.queromorar@gmail.com`) + **Simulador Direto para WhatsApp**.
    7. **Botão Flutuante de WhatsApp** contextualizado e rastreado por empreendimento.

## 3. Infraestrutura Isolada (`contato.queromorar@gmail.com`)
| Camada | Serviço Atual / Planejado | Conta | Status |
| :--- | :--- | :--- | :--- |
| Repositório | GitHub (`queromorar/queromorar.github.io`) | `queromorar` (`contato.queromorar@gmail.com`) | **Ativo** |
| Hospedagem & CI/CD | GitHub Pages + GitHub Actions (`.github/workflows/deploy.yml`) | `queromorar` (`contato.queromorar@gmail.com`) | **Ativo** (`https://queromorar.github.io/`) |
| Alerta de Tabela (Leads) | Google Apps Script + Google Sheets (`docs/alerta-tabela-apps-script.gs`) | `contato.queromorar@gmail.com` | **Ativo** |
| Rastreamento WhatsApp | Tags `[ref:<slug>:<origem>]` + eventos GA4 (`whatsapp_click`) | `contato.queromorar@gmail.com` | **Ativo** (tags) / GA4 pendente |
| Analytics | Google Analytics 4 + Search Console | `contato.queromorar@gmail.com` | Pendente (`ga4MeasurementId` em `site.ts`) |
| Domínio Próprio | Registro.br (`queromorar.com.br`) + DNS | `contato.queromorar@gmail.com` | Opcional / adiado por decisão do Teodoro |
