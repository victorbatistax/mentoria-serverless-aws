# Cloud para Aplicações Serverless — Mentoria DIO

Apresentação interativa em **HTML/React + shadcn/ui** + **roteiro detalhado do
instrutor** + **demo serverless funcional na AWS** para a mentoria
*Cloud para Aplicações Serverless: O Futuro da Arquitetura de Software*
(nível básico/intermediário · transmissão ao vivo de 1h no YouTube).

> **Conteúdo atualizado para 2025/2026**, incluindo as novidades do re:Invent 2025:
> Lambda Managed Instances, Lambda Durable Functions, Aurora Serverless v2 (escala a zero),
> Aurora DSQL e mais.

---

## ✨ O que está incluído

| Arquivo / Pasta | Conteúdo |
|---|---|
| `src/slides/index.tsx` | **27 slides** (abertura, conceitos, Lambda, stack, panorama, arquitetura, trade-offs, demo, roadmap) |
| `src/components/Deck.tsx` | Player de slides com navegação por teclado, fullscreen e progresso |
| `ROTEIRO.md` | **Roteiro do instrutor** com cronograma de 60 min, falas, analogias, FAQ e dicas de live |
| `demo/` | **Aplicação serverless real** (AWS SAM): API Gateway + Lambda + DynamoDB + frontend |

---

## 🚀 Como rodar os slides

```bash
# Instale dependências
npm install

# Modo desenvolvimento (abre em http://localhost:5173)
npm run dev

# Build de produção
npm run build

# Servir o build
npm run preview
```

**Requisitos:** Node 18+ (testado em Node 24 / npm 11).

---

## 📄 Gerar PDF e roteiro em HTML (opcional)

Artefatos prontos já versionados em `docs/`:

- `docs/apresentacao-serverless.pdf` — a apresentação (27 slides, 16:9)
- `docs/roteiro.html` — roteiro do instrutor + ganhos, em HTML local (offline)

Para regerar:

```bash
# PDF: captura cada slide do preview. Suba o preview antes (npm run preview).
# Usa o Chrome instalado; em Linux/Windows defina CHROME_PATH:
#   CHROME_PATH="/usr/bin/google-chrome" npm run pdf
npm run pdf

# HTML do roteiro (a partir de ROTEIRO.md e GANHOS.md):
npm run roteiro
```

---

## ⌨️ Atalhos durante a apresentação

| Tecla | Ação |
|---|---|
| `→` / `Space` / `PageDown` | Próximo slide |
| `←` / `PageUp` | Slide anterior |
| `Home` / `End` | Primeiro / Último slide |
| `F` | Tela cheia (toggle) |

A URL é sincronizada (`#1`, `#2`, …) — compartilhe um link direto para um slide.
A barra inferior tem botões e bullets clicáveis para pular para qualquer slide.

---

## 📊 Estrutura da apresentação

| # | Slide | Bloco |
|---|---|---|
| 01 | Capa | Abertura |
| 02 | Boas-vindas e objetivos | Abertura |
| 03 | Agenda | Abertura |
| 04 | Evolução: do servidor ao serverless | Bloco 01 — Conceitos |
| 05 | O que é Serverless | Bloco 01 — Conceitos |
| 06 | Os 4 pilares do serverless | Bloco 01 — Conceitos |
| 07 | Monolito vs event-driven | Bloco 01 — Conceitos |
| 08 | AWS Lambda — visão geral | Bloco 02 — Compute |
| 09 | Lambda — limites e cold start | Bloco 02 — Compute |
| 10 | Lambda — gatilhos / eventos | Bloco 02 — Compute |
| 11 | Novidades Lambda 2025/2026 | Bloco 02 — Compute |
| 12 | Amazon API Gateway | Bloco 03 — A stack |
| 13 | Amazon DynamoDB | Bloco 03 — A stack |
| 14 | Bancos serverless — qual escolher | Bloco 03 — A stack |
| 15 | Mensageria (SQS/SNS/EventBridge) | Bloco 03 — A stack |
| 16 | Orquestração (Step Functions) | Bloco 03 — A stack |
| 17 | O ecossistema serverless | Bloco 03 — A stack |
| 18 | Panorama: 40+ serviços serverless | Bloco 03 — A stack |
| 19 | Arquitetura de referência (a demo) | Bloco 04 — Arquitetura |
| 20 | Padrões event-driven | Bloco 04 — Arquitetura |
| 21 | Vantagens do serverless | Bloco 05 — Trade-offs |
| 22 | Quando NÃO usar / trade-offs | Bloco 05 — Trade-offs |
| 23 | Modelo de custo | Bloco 05 — Trade-offs |
| 24 | A demo — Mural de Recados | Bloco 06 — Hands-on |
| 25 | Roadmap de estudos | Encerramento |
| 26 | Recap | Encerramento |
| 27 | Obrigado | Encerramento |

---

## 🧪 A demo serverless (`demo/`)

Uma API web **100% serverless** — *Mural de Recados* — que você implanta ao vivo:

```
Frontend (HTML) → API Gateway (HTTP API) → AWS Lambda (Node.js) → DynamoDB
```

- **AWS SAM** descreve toda a infra em `demo/template.yaml`
- Duas funções Lambda: `GET /recados` (listar) e `POST /recados` (criar)
- DynamoDB em modo on-demand (escala a zero), ARM/Graviton, X-Ray ativo
- Políticas de **menor privilégio** (leitura e escrita separadas)
- Frontend estático que funciona abrindo o `index.html` no navegador

👉 **Instruções completas de deploy, teste e limpeza em [`demo/README.md`](demo/README.md).**

Resumo do deploy:

```bash
cd demo
sam build
sam deploy --guided     # copie a saída ApiUrl
sam delete              # ao terminar, remove tudo (sem custo esquecido)
```

> 💡 Cabe no **free tier** da AWS — rodar a demo custa praticamente R$ 0.

---

## 🛠️ Stack técnica (slides)

- **Vite 5** + **React 18** + **TypeScript 5**
- **TailwindCSS 3** + **tailwindcss-animate**
- Componentes **shadcn/ui** (Card, Button, Badge, Separator, Progress) em `src/components/ui/`
- **lucide-react** para ícones
- Tema dark com paleta AWS (orange/sky/teal) e suporte a impressão (`@media print`)

---

## 🎤 Como usar o `ROTEIRO.md`

Traz cronograma minuto a minuto para a 1h, checklist pré-live, fala-chave de
cada slide, analogias, perguntas para o chat, o passo a passo da demo (com
**planos B**), 10 perguntas de Q&A já respondidas e dicas de transmissão no YouTube.

---

## 📚 Fontes & referências

Conteúdo verificado em fontes oficiais (acesso em junho/2026):

- AWS re:Invent 2025 — Top announcements (blog oficial AWS)
- AWS — *Introducing AWS Lambda Managed Instances*
- AWS — *Build multi-step applications with AWS Lambda Durable Functions*
- AWS — *Amazon Aurora serverless: faster performance, scales to zero*
- AWS Serverless ICYMI Q4 2025 / Q1 2026
- Documentação oficial: AWS Lambda, API Gateway, DynamoDB, AWS SAM

---

## 📄 Licença

Material elaborado para mentoria gratuita da DIO. Sinta-se à vontade para
adaptar para seus próprios eventos. Mencionar a origem é apreciado, mas não exigido.

**Bons estudos e boas mentorias!** 🚀
