# 🎯 ROTEIRO DE GANHOS — Apresentação & Demo

> Companion do `ROTEIRO.md`. Enquanto o `ROTEIRO.md` diz **o que falar e quando**,
> este aqui diz **qual ganho/benefício martelar em cada momento** — a "venda de valor"
> para um público iniciante e em transição de carreira.
>
> Regra de ouro: **toda funcionalidade técnica precisa virar um benefício humano.**
> Não diga só "escala automática" — diga "você não perde venda na Black Friday e não paga servidor parado".

---

## 🧭 A grande narrativa (o fio condutor da live)

> **"Serverless tira de você o trabalho que não gera valor (cuidar de servidor)
> e devolve o seu tempo para o que importa: resolver o problema do usuário."**

Repita essa ideia em 3 momentos: na abertura, no meio (demo) e no fechamento.
É o que a audiência vai lembrar amanhã.

---

## 💎 Os 5 ganhos-âncora (memorize estes)

| # | Ganho | Frase de impacto | Para quem em transição… |
|---|---|---|---|
| 1 | **Foco no código** | "Você entrega valor, não administra máquina." | Você compete com sênior entregando produto, não configurando servidor. |
| 2 | **Custo que começa em ZERO** | "Sem uso, fatura zero. Seu portfólio custa R$ 0." | Dá para ter projeto real no ar sem gastar do bolso. |
| 3 | **Escala sem esforço** | "Do 1º usuário ao viral, sem reescrever nada." | Seu projeto aguenta o dia da entrevista técnica e o dia do lançamento. |
| 4 | **Velocidade (time-to-market)** | "Da ideia ao ar em minutos, não semanas." | Você constrói portfólio mais rápido = mais oportunidades. |
| 5 | **Menos operação = time pequeno entrega como time grande** | "1 pessoa sobe uma API profissional." | Você sozinho consegue mostrar um sistema completo. |

---

## 📊 Ganhos por bloco da apresentação

### Abertura (slides 1–3)
- 🎯 **Ganho a plantar:** "no fim dessa hora você sai sabendo explicar serverless E com uma app real no ar."
- 💬 Venda: "Não é palestra teórica. É mão na massa que vira linha no seu currículo."

### Bloco 01 — Conceitos (slides 4–7)
- 🎯 **Ganho:** *clareza mental*. Tirar o medo do termo.
- 💬 "O maior ganho aqui é parar de achar que nuvem é coisa de gênio. É mais simples do que parece."
- 🔑 Ganho do modelo event-driven: "componentes desacoplados = quando um quebra, o resto continua de pé."

### Bloco 02 — Lambda (slides 8–11)
- 🎯 **Ganho:** entender que você escreve **só a função** — a AWS faz o resto.
- 💬 "O ganho da Lambda é brutal: você foca em ~10 linhas de lógica e tem escala, rede, patch e alta disponibilidade de graça."
- 💰 Ganho de custo concreto: "Graviton (ARM) = mesma função ~20% mais barata, trocando uma linha."
- ⚠️ Honestidade que vira ganho de confiança: "cold start existe, mas para 95% dos casos não te atrapalha."

### Bloco 03 — A stack + Panorama (slides 12–18)
- 🎯 **Ganho:** perceber que existe um serviço gerenciado pronto para quase tudo.
- 💬 "O ganho do ecossistema é não reinventar a roda: fila pronta (SQS), banco pronto (DynamoDB), notificação pronta (SNS)."
- 🚀 No slide do **Panorama (18)**: "o ganho de carreira é gigante — essa é uma área que só cresce e paga bem."
- 🧩 Fargate: "se você já sabe Docker, o ganho é entrar no serverless SEM jogar fora o que já aprendeu."

### Bloco 04 — Arquitetura (slides 19–20)
- 🎯 **Ganho:** ver que peças simples montam um sistema profissional.
- 💬 "O ganho dos padrões é que você resolve problemas novos com receitas testadas por milhões de empresas."

### Bloco 05 — Trade-offs & custo (slides 21–23)
- 🎯 **Ganho:** maturidade — saber quando usar e quando NÃO usar.
- 💬 "O maior ganho profissional é esse: quem sabe os trade-offs toma decisão melhor que quem só segue hype."
- 💰 Slide de custo: aterrisse o ganho número 2 (custo zero / free tier) com força.

---

## 💻 GANHOS DA DEMO (o ponto alto — onde o valor fica TANGÍVEL)

> A demo é onde os ganhos deixam de ser promessa e viram prova ao vivo.
> Em cada passo, **diga em voz alta o ganho que acabou de acontecer.**

| Passo da demo | O que mostrar | 🎯 GANHO para verbalizar |
|---|---|---|
| **1. `template.yaml`** | A infra inteira em 1 arquivo | "Ganho: toda a infraestrutura versionada no Git. Reproduzível, revisável, sem clicar em 50 telas." |
| **Permissões no template** | Read numa função, Write na outra | "Ganho de segurança: menor privilégio desde o dia 1, de graça." |
| **2. `sam build`** | Empacota o código | "Ganho: um comando padroniza o build — funciona igual na sua máquina e na do colega." |
| **3. `sam deploy`** | API pública no ar em ~1 min | "Ganho: da ideia ao ar em MINUTOS. Não pedi servidor, não configurei rede, não instalei nada." |
| **Saída `ApiUrl`** | A URL real | "Ganho: já tenho um endpoint HTTPS profissional, com escala e monitoramento embutidos." |
| **4. `curl` POST/GET** | Criar e listar recado | "Ganho: passou por API Gateway, rodou uma Lambda e gravou no DynamoDB — 3 serviços, zero servidor meu." |
| **Validação (400)** | Campo faltando barrado | "Ganho: validação de entrada protegendo os dados — qualidade desde o começo." |
| **5. Frontend ao vivo** | Publicar recado do chat | "Ganho: front + back, tudo serverless. E olha a latência — milissegundos." |
| **6. CloudWatch / X-Ray** | Logs e trace | "Ganho: observabilidade de fábrica. Eu vejo cada execução sem instalar ferramenta nenhuma." |
| **7. `sam delete`** | Apaga tudo | "Ganho final: subo e destruo ambiente com um comando. Zero custo esquecido — o pesadelo de todo iniciante." |

### 🔢 Números reais desta demo (use como prova de valor)
- **3 serviços** orquestrados (API Gateway + Lambda + DynamoDB), **0 servidores** gerenciados por você.
- Deploy completo da stack em **~1 a 2 minutos**.
- Resposta da API em **milissegundos** (DynamoDB single-digit ms).
- Custo parado: **praticamente R$ 0** (free tier: 1 mi de req Lambda/mês, 25 GB DynamoDB).
- Linhas de código de infra: **~100 linhas de YAML** para uma API inteira.
- Linhas de lógica por função: **~50 linhas** (e dá para fazer menos).

> 💡 Durante o ensaio, deixe a API da demo no ar e cole a URL aqui para consulta rápida:
> `https://<SEU-API-ID>.execute-api.<REGIAO>.amazonaws.com/prod`
> (rotas `GET /recados` e `POST /recados`). A URL real aparece na saída `ApiUrl` do `sam deploy`.

---

## 🎁 O que a audiência LEVA (ganhos de saída — diga no fechamento)

1. **Entendimento real** do que é serverless (e do que não é).
2. **Um repositório pronto** — slides + demo — para clonar e estudar.
3. **Uma API funcionando** que eles mesmos conseguem subir hoje, de graça.
4. **Um roadmap** claro de estudo + as 3 certificações que abrem portas.
5. **Vocabulário de entrevista**: Lambda, event-driven, free tier, menor privilégio, IaC.

> Frase de fechamento (amarra tudo):
> "Vocês saíram daqui com teoria, com prática NO AR e com um caminho.
> O que falta agora é só repetir — e isso ninguém faz por vocês."

---

## 🗣️ Banco de frases de impacto (use ao longo da live)

- "Serverless não é mágica, é **delegar o chato** para a AWS."
- "Você paga o **garçom por prato servido**, não por ficar parado na cozinha."
- "O melhor servidor é o que **você não precisa cuidar**."
- "Escala é problema da AWS. **Ideia** é problema seu."
- "Currículo bom não é o que você sabe — é o que você **já colocou no ar**."
- "Em serverless, o ambiente de teste e o de produção custam quase a mesma coisa: **quase nada**."

---

## ⚠️ Ganhos x Honestidade (não venda ilusão — isso TAMBÉM é um ganho)

Mostrar os limites aumenta sua autoridade. Diga claramente:
- Cold start existe (mitigável).
- Carga constante e altíssima 24/7 pode ser mais barata em container/EC2.
- Vendor lock-in é um trade-off real.

> "Eu te mostro os ganhos E os limites porque o ganho mais valioso que você leva
> daqui é **saber decidir** — não sair daqui fã de uma tecnologia."

**Boa live — e bons ganhos! 🚀**
