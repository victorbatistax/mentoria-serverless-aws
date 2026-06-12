# 🚀 Demo — Mural de Recados Serverless

Uma API web **100% serverless** na AWS, criada para a mentoria DIO
*Cloud para Aplicações Serverless*. Sem nenhum servidor para gerenciar.

```
┌──────────┐     ┌────────────────┐     ┌──────────────┐     ┌─────────────┐
│ Frontend │ ──▶ │  API Gateway   │ ──▶ │ AWS Lambda   │ ──▶ │  DynamoDB   │
│  (HTML)  │     │  (HTTP API)    │     │ (Node.js 24) │     │ (NoSQL)     │
└──────────┘     └────────────────┘     └──────────────┘     └─────────────┘
                  GET  /recados  ─────▶  listarRecados  ─────▶  Scan
                  POST /recados  ─────▶  criarRecado    ─────▶  PutItem
```

- **Amazon API Gateway (HTTP API)** — porta de entrada HTTP, barata e rápida
- **AWS Lambda** — duas funções: uma lista, outra cria recados
- **Amazon DynamoDB** — banco NoSQL serverless em modo *on-demand* (escala a zero)
- **AWS SAM** — Infraestrutura como Código: tudo em um `template.yaml`

---

## 📋 Pré-requisitos

| Ferramenta | Como verificar | Instalação |
|---|---|---|
| Conta AWS | — | https://aws.amazon.com/free (free tier cobre esta demo) |
| AWS CLI | `aws --version` | https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html |
| AWS SAM CLI | `sam --version` | https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html |
| Credenciais | `aws sts get-caller-identity` | `aws configure` |

> 💡 **Custo:** com o *free tier* da AWS, rodar esta demo custa praticamente **R$ 0**.
> Lembre-se de remover a stack ao final (`sam delete`).

---

## ▶️ Deploy em 3 passos

```bash
cd demo

# 1) Empacota o código e prepara o artefato
sam build

# 2) Implanta na AWS (modo guiado na primeira vez)
sam deploy --guided
```

No `sam deploy --guided`, responda:

- **Stack Name:** `mural-recados`
- **AWS Region:** `us-east-1` (ou a sua preferida)
- **Confirm changes before deploy:** `Y`
- **Allow SAM CLI IAM role creation:** `Y`
- **Disable rollback:** `N`
- **Functions may not have authorization defined (...):** `Y` *(é uma demo pública)*
- **Save arguments to configuration file:** `Y`

Ao final, copie o valor de **`ApiUrl`** que aparece em *Outputs*. Exemplo:

```
Key                 ApiUrl
Value               https://abc123.execute-api.us-east-1.amazonaws.com/prod
```

---

## 🧪 Testando a API

### Via curl

```bash
# Defina a URL retornada no deploy
API="https://abc123.execute-api.us-east-1.amazonaws.com/prod"

# Criar um recado (POST)
curl -X POST "$API/recados" \
  -H "Content-Type: application/json" \
  -d '{"autor":"Maria","mensagem":"Meu primeiro app serverless!"}'

# Listar todos os recados (GET)
curl "$API/recados"
```

### Via frontend

⚠️ **Importante (CORS):** sirva o `frontend/` por **HTTP**, não abra o arquivo
por duplo-clique (`file://`). Ao abrir via `file://`, o navegador envia
`Origin: null` no preflight, e o HTTP API com `AllowOrigins: "*"` **não**
devolve os headers de CORS para origem `null` — o resultado é o erro
**"Failed to fetch"** ao publicar. Pelo `curl` funciona (curl não faz preflight).

```bash
# A partir da pasta demo/, suba um servidor estático simples:
cd frontend
python3 -m http.server 8080
# (ou:  npx serve .   |   php -S localhost:8080)
```

1. Abra **http://localhost:8080** no navegador.
2. Cole a **URL da API** (saída `ApiUrl`) no topo e clique em **Salvar**.
3. Publique recados e veja a lista atualizar — tudo rodando na AWS. 🎉

> 💡 Em produção, você hospedaria esse frontend em **S3 + CloudFront** (que dá uma
> origem `https://` real) e restringiria `AllowOrigins` ao domínio do seu site.

---

## 🔍 Testando localmente (sem deploy)

O SAM permite invocar as funções na sua máquina (precisa de Docker):

```bash
sam build
sam local invoke ListarRecadosFunction --event events/listar.json
sam local invoke CriarRecadoFunction   --event events/criar.json
```

> ⚠️ A escrita/leitura local ainda aponta para o DynamoDB real da sua conta
> (a menos que você configure o DynamoDB Local). Para a live, o caminho mais
> simples é fazer o deploy de verdade.

---

## 📜 Vendo os logs (observabilidade)

```bash
# Acompanha os logs da função em tempo real
sam logs --stack-name mural-recados --name CriarRecadoFunction --tail
```

Ou abra o **Amazon CloudWatch → Log groups** no console da AWS.
O **AWS X-Ray** também está habilitado (`Tracing: Active`) para ver o trace das chamadas.

---

## 🧹 Limpando tudo (IMPORTANTE)

Para não deixar recursos rodando, remova a stack inteira:

```bash
sam delete --stack-name mural-recados
```

Isso apaga a API, as Lambdas e a tabela DynamoDB. Esse é um dos superpoderes
da Infraestrutura como Código: subir e destruir ambientes com um comando.

---

## 🗂️ Estrutura do projeto

```
demo/
├── template.yaml                  # Infra como Código (AWS SAM)
├── src/
│   └── handlers/
│       ├── listarRecados.mjs      # GET  /recados
│       └── criarRecado.mjs        # POST /recados
├── frontend/
│   └── index.html                 # Frontend estático (sem build)
└── events/
    ├── listar.json                # Evento de teste (GET)
    └── criar.json                 # Evento de teste (POST)
```

---

## 💡 Ideias para evoluir (desafios pós-live)

- Adicionar rota `DELETE /recados/{id}` (apague um recado)
- Proteger a API com **Amazon Cognito** (login)
- Hospedar o frontend em **S3 + CloudFront**
- Disparar uma notificação via **SNS** a cada novo recado (fan-out)
- Trocar o `Scan` por `Query` com uma boa modelagem de chaves
- Criar um pipeline de **CI/CD** com `sam pipeline init`
