# Quero Morar WebSite — Regras e Memória do Agente (`AGENTS.md`)

Pasta de trabalho exclusiva do site oficial do **Quero Morar**: `F:\Antigravity - Quero Morar\03_Redes\GitHub\WebSite\`

## 1. Isolamento Obrigatório de Conta (Regra Crítica)
- **Conta Google e GitHub única para tudo do site:** `contato.queromorar@gmail.com` (usuário GitHub: `queromorar`, repositório `queromorar/queromorar.github.io`)
  - Hospedagem e CI/CD (GitHub Pages / GitHub Actions)
  - Domínio futuro (Registro.br / Cloudflare)
  - Analytics (Google Analytics 4 + Google Search Console)
  - Formulários / Alerta de Tabela (Google Apps Script / Planilha)
- **Configuração Git local obrigatória em `03_Redes\GitHub\WebSite\`:**
  - `user.name = queromorar` e `user.email = contato.queromorar@gmail.com` (via `~/.gitconfig-queromorar`).
  - `credential.https://github.com.helper` definido localmente como `manager` (limpando antes com `""`) para impedir que o `gh` global intercepte pushes com outra conta.
- **PROIBIDO:** nunca vincular, autenticar, testar ou misturar qualquer recurso com `teodoro.gomes@gmail.com`.

## 2. Identidade Visual Oficial (Somente Leitura do Kit Gráfico)
- Fonte de referência: `F:\Antigravity - Quero Morar\04_Motor\ClaudeMode\assets\Kit Grafico\`
- **NUNCA alterar** qualquer arquivo dentro de `ClaudeMode\`. Copiar apenas os ativos necessários para `WebSite\public\brand\` ou `WebSite\src\assets\`.
- **Paleta oficial (Tema Verde):**
  - Petróleo (fundo principal): `#0d2a33`
  - Verde acento ("MORAR", destaques, ícones): `#25d366`
  - Verde botão (CTA principal / hover): `#1fb859`
  - Linhas / texto claro: `#e8f1f2`
  - Superfícies claras de leitura (fichas/cards opcionais): `#f4f8f9` e `#ffffff` com texto `#0d2a33`
- **Tipografia:** `Montserrat` (Regular 400, Medium 500, SemiBold 600, Bold 700, ExtraBold 800).

## 3. Dados Comerciais & Legais Obrigatórios
- **Apresentador / Corretor:** Anderson Andrade — Jornalista e Corretor de Imóveis
- **Registro:** `CRECI-DF 33943`
- **Direção e Edição:** Teodoro Garcia (créditos do projeto sempre **Anderson Andrade e Teodoro Garcia**; nunca incluir "Corretor Associado Beiramar Imóveis")
- **WhatsApp oficial:** `+55 (61) 99411-7465` (`https://wa.me/5561994117465`)
- **YouTube oficial:** `https://www.youtube.com/@queromorar` (`UCwtTCWRVHaUoFW-3dN2HOZQ`)
- **E-mail oficial:** `contato.queromorar@gmail.com`
- **Aviso legal obrigatório no rodapé e em páginas de empreendimento:**
  > Anderson Andrade — Jornalista e Corretor de Imóveis (CRECI-DF 33943). Direção e Edição: Teodoro Garcia. Imagens e plantas ilustrativas conforme book da construtora; prevalece sempre o memorial descritivo e o contrato de compra e venda. Valores, disponibilidade, aprovação de crédito e enquadramento em programas habitacionais estão sujeitos a análise individual e alteração sem aviso prévio.

## 4. Rastreamento de WhatsApp por Empreendimento
Todo link de WhatsApp gerado no site deve usar o helper `src/utils/whatsapp.ts` para garantir rastreabilidade:
- Parâmetro `text=` específico por empreendimento e origem do clique (`hero`, `ficha`, `flutuante`, `simulacao`, `rodape`).
- Atributos `data-track="whatsapp"`, `data-empreendimento="<slug>"`, `data-origem="<posicao>"` para disparo automático de evento no GA4 (quando o Measurement ID estiver configurado).

## 5. Como Adicionar um Novo Empreendimento (Ep04+)
1. Converter imagens selecionadas (fachada, lazer, interiores, plantas e miniatura) de `01_Episodios\EpXX <Nome>\02 Roteiro e Book\...\perspectivas_4x\` para `.webp` otimizado em `WebSite\public\images\empreendimentos\<slug>\`.
2. Criar o arquivo de dados em `WebSite\src\data\empreendimentos\<slug>.ts` seguindo `Empreendimento` (`src/data/types.ts`), incluindo `youtubeVideoId`, `capitulos` (do `pack_seo.json`), `simulacao` (para a Calculadora Reversa) e `comparativo` (para o Comparador Lado a Lado).
3. Exportar o novo empreendimento no topo do array `EMPREENDIMENTOS` em `src/data/empreendimentos/index.ts` (o catálogo da Home, o Comparador, a Calculadora e o rodapé são atualizados automaticamente).
4. Rodar `npm run build` em `WebSite\` (com `ASTRO_TELEMETRY_DISABLED=1`), conferir o commit como `queromorar <contato.queromorar@gmail.com>`, fazer `git push origin main` e validar o deploy no GitHub Pages (`https://queromorar.github.io/`).
