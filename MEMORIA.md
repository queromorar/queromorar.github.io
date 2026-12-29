# Memória Operacional — WebSite Quero Morar

**Última atualização:** 29/12/2026
**Pasta de trabalho:** `F:\Antigravity - Quero Morar\03_Redes\GitHub\WebSite\`
**Repositório & Produção (conta `queromorar`):** `https://github.com/queromorar/queromorar.github.io` → `https://queromorar.github.io/`

## Estado Atual (Em Produção)
- [x] Site Astro 5 publicado no **GitHub Pages** via GitHub Actions (`.github/workflows/deploy.yml`).
- [x] **3 empreendimentos publicados** com dados reais (roteiros, revisões e `pack_seo.json`), imagens `.webp`, capítulos clicáveis, Calculadora Reversa, Comparador Lado a Lado e Termômetro de Lançamento (Alerta de Tabela):
  - **Ep. 03 — Vibratto** (Águas Claras · DF): `/empreendimentos/vibratto/` · YouTube `cDm4EHO2KIk` (18 capítulos clicáveis, 14 imagens `.webp`).
  - **Ep. 02 — Residencial Esplendore** (Taguatinga Norte · DF): `/empreendimentos/residencial-esplendore/` · YouTube `sx33nCtWV6I` (9 capítulos clicáveis, 9 imagens `.webp`).
  - **Ep. 01 — Nexus Urban Residence** (Taguatinga Sul · DF): `/empreendimentos/nexus-urban-residence/` · YouTube `Fc4-2-jAXmk` (10 capítulos clicáveis, 9 imagens `.webp`).
- [x] Isolamento de conta travado localmente em `.git/config` (`user.name=queromorar`, `user.email=contato.queromorar@gmail.com`, `credential.https://github.com.helper=manager`).
- [x] `site_url` atualizado para `https://queromorar.github.io/` em `02_Canal\Youtube\config\canal.json`.

## Histórico de Modificações (Commits em `main`)
- **`da9b477` (29/12/2026):** Adicionado Ep. 03 — Vibratto (`cDm4EHO2KIk`) com 18 capítulos clicáveis, 14 imagens `.webp`, dados na Calculadora Reversa e no Comparador Lado a Lado; reforço dos capítulos clicáveis para funcionar no 1º clique antes do play (`autoplay=1&start=...`) e rolagem interna na lista; `object-fit: contain` nas plantas; rodapé dinâmico a partir de `EMPREENDIMENTOS`; `site` em `astro.config.mjs` ajustado para `https://queromorar.github.io` (corrigindo `og:image` no WhatsApp). Validado em produção (Deploy #4).
- **`97a24fc` (11/12/2026):** Calculadora Reversa de Poder de Compra, Comparador Lado a Lado, capítulos clicáveis, Termômetro de Lançamento (Alerta de Tabela) e script da planilha Google Apps Script (`docs/alerta-tabela-apps-script.gs`).
- **`9c4fb45` (10/12/2026):** Versão inicial do site em Astro 5 com Ep. 01 (Nexus) e Ep. 02 (Esplendore), Kit Gráfico e WhatsApp rastreável.

## Pendências Externas (Conta `contato.queromorar@gmail.com`)
1. **Domínio próprio (adiado por hora):** Site operando em `https://queromorar.github.io/`. Quando registrar `queromorar.com.br`, atualizar `site` em `astro.config.mjs` e configurar DNS na conta `contato.queromorar@gmail.com`.
2. **Google Analytics 4:** Criar propriedade GA4 na conta `contato.queromorar@gmail.com` e preencher `ga4MeasurementId` em `src/data/site.ts`.
3. **Instagram:** Atualizar `instagramUrl` em `src/data/site.ts` quando o perfil oficial estiver no ar.
