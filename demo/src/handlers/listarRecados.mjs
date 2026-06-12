// ============================================================
//  GET /recados  — Lista todos os recados do mural
// ============================================================
//  Esta é uma função Lambda. Ela é executada toda vez que
//  alguém faz GET /recados na nossa API.
//
//  O AWS SDK v3 já vem instalado no runtime nodejs20.x,
//  por isso não precisamos de "npm install" para a demo.
// ------------------------------------------------------------
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";

// O client é criado FORA do handler para ser reaproveitado
// entre invocações "quentes" (warm) — isso melhora a performance.
const client = new DynamoDBClient({});
const ddb = DynamoDBDocumentClient.from(client);

const TABLE_NAME = process.env.TABLE_NAME;

export const handler = async () => {
  try {
    // Scan lê todos os itens da tabela.
    // OBS: Scan é ok para uma demo/poucos itens. Em produção, com muitos
    // dados, prefira Query com chaves bem modeladas.
    const resultado = await ddb.send(
      new ScanCommand({ TableName: TABLE_NAME }),
    );

    const recados = (resultado.Items ?? []).sort(
      (a, b) => (b.criadoEm ?? 0) - (a.criadoEm ?? 0), // mais novos primeiro
    );

    return resposta(200, { total: recados.length, recados });
  } catch (erro) {
    console.error("Erro ao listar recados:", erro);
    return resposta(500, { mensagem: "Erro interno ao listar recados" });
  }
};

// Helper para padronizar a resposta HTTP com CORS.
function resposta(statusCode, body) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
    body: JSON.stringify(body),
  };
}
