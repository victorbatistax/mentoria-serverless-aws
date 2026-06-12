// ============================================================
//  POST /recados  — Cria um novo recado no mural
// ============================================================
//  Recebe um JSON { "autor": "...", "mensagem": "..." },
//  valida, gera um id e grava no DynamoDB.
// ------------------------------------------------------------
import { randomUUID } from "node:crypto";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({});
const ddb = DynamoDBDocumentClient.from(client);

const TABLE_NAME = process.env.TABLE_NAME;

export const handler = async (event) => {
  try {
    // O corpo da requisição chega como string — precisamos parsear.
    const dados = JSON.parse(event.body || "{}");

    const autor = (dados.autor || "").trim();
    const mensagem = (dados.mensagem || "").trim();

    // Validação simples de entrada (sempre valide o input!)
    if (!autor || !mensagem) {
      return resposta(400, {
        mensagem: "Os campos 'autor' e 'mensagem' são obrigatórios.",
      });
    }
    if (mensagem.length > 280) {
      return resposta(400, {
        mensagem: "A mensagem deve ter no máximo 280 caracteres.",
      });
    }

    const recado = {
      id: randomUUID(),
      autor: autor.slice(0, 60),
      mensagem,
      criadoEm: Date.now(),
    };

    await ddb.send(
      new PutCommand({ TableName: TABLE_NAME, Item: recado }),
    );

    return resposta(201, recado);
  } catch (erro) {
    console.error("Erro ao criar recado:", erro);
    return resposta(500, { mensagem: "Erro interno ao criar recado" });
  }
};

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
