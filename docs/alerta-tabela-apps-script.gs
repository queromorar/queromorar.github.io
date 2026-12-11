/**
 * Google Apps Script — Recebe cadastros silenciosos do Termômetro de Lançamento (Quero Morar)
 *
 * IMPORTANTE: Crie a planilha e este script logado na conta contato.queromorar@gmail.com
 *
 * Passo a passo:
 * 1. Acesse Google Sheets logado como contato.queromorar@gmail.com e crie uma planilha:
 *    Nome sugerido: "Quero Morar - Alertas de Tabela"
 *    Cabeçalhos na linha 1 (A1:F1): Data/Hora | Empreendimento | Slug | WhatsApp | Nome | Status
 * 2. Na planilha, vá em Extensões > Apps Script.
 * 3. Cole este código, salve e clique em Implantar > Nova implantação > App da Web.
 * 4. Em "Executar como": Eu (contato.queromorar@gmail.com).
 * 5. Em "Quem pode acessar": Qualquer pessoa.
 * 6. Copie a URL gerada (termina em /exec) e cole em `alertaTabelaWebhookUrl` no arquivo `src/data/site.ts`.
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var data = JSON.parse(e.postData.contents || '{}');

    sheet.appendRow([
      data.dataHora || new Date().toISOString(),
      data.empreendimento || '',
      data.empSlug || '',
      data.whatsapp || '',
      data.nome || '',
      'Pendente',
    ]);

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
