# 🎤 ROTEIRO DO INSTRUTOR

## Cloud para Aplicações Serverless: O Futuro da Arquitetura de Software
**Mentoria DIO · Nível básico/intermediário · Transmissão ao vivo no YouTube · 60 min**

---

## ⏱️ Cronograma geral (60 min)

| Bloco | Slides | Tempo | Acumulado |
|---|---|---|---|
| Abertura | 1–3 | 4 min | 0:04 |
| Bloco 01 — Conceitos | 4–7 | 7 min | 0:11 |
| Bloco 02 — Compute (Lambda) | 8–11 | 7 min | 0:18 |
| Bloco 03 — A stack serverless | 12–18 | 9 min | 0:27 |
| Bloco 04 — Arquitetura | 19–20 | 4 min | 0:31 |
| Bloco 05 — Trade-offs & custo | 21–23 | 5 min | 0:36 |
| **DEMO AO VIVO** | 24 | **17 min** | 0:53 |
| Roadmap + Recap | 25–26 | 4 min | 0:57 |
| Q&A + encerramento | 27 | 3 min | 1:00 |

> 🎯 **Regra de ouro da live:** se atrasar, **corte conteúdo dos blocos 3 e 5**, nunca a demo.
> A demo é o que prende a audiência iniciante no YouTube.

---

## 🧰 Checklist do instrutor (fazer ANTES da live)

- [ ] `npm install` e `npm run build` na raiz do projeto (slides) — testar com `npm run dev`
- [ ] Abrir os slides em tela cheia (`F`) e testar navegação (`→` `←`)
- [ ] **Demo já implantada uma vez** antes da live (`sam build && sam deploy --guided`)
- [ ] Guardar a `ApiUrl` em um bloco de notas para colar rápido
- [ ] Frontend (`demo/frontend/index.html`) aberto no navegador com a URL já configurada
- [ ] Terminal grande, fonte ≥ 18pt, tema claro/contraste alto (legibilidade no YouTube)
- [ ] Testar `curl` de criar e listar recado
- [ ] Aba do **CloudWatch Logs** já aberta no console AWS
- [ ] Aba do **DynamoDB → Explore items** já aberta
- [ ] Plano B gravado: um GIF/vídeo curto do deploy caso a internet falhe
- [ ] Pedir no chat que mandem nome+recado para usar na demo ao vivo 🎉
- [ ] Silenciar notificações, fechar abas sensíveis (segurança em live!)

---

## 🎬 ABERTURA (slides 1–3 · 4 min)

### Slide 01 — Capa
- ⏱️ ~1 min
- 💬 **Fala:** "Boa noite, pessoal! Sejam muito bem-vindos. Hoje a gente vai falar de um tema que mudou completamente a forma de construir software: **serverless**. E não é teoria solta não — no final eu vou subir uma aplicação real na AWS, ao vivo, com vocês assistindo."
- 🎯 Criar expectativa pela demo logo de cara.
- ❓ **Pergunta para o chat:** "Quem aqui já mexeu com AWS? E quem nunca criou nada na nuvem? Manda no chat!" (calibra o público)

### Slide 02 — Boas-vindas / objetivos
- ⏱️ ~1,5 min
- 💬 "Esses são os 6 objetivos. No final dessa hora, quero que vocês consigam pelo menos *explicar* o que é serverless para um amigo e saibam *por onde começar* a colocar a mão."
- ⚠️ **Não leia card por card.** Destaque 2 (entender de verdade + sair com uma demo).

### Slide 03 — Agenda
- ⏱️ ~1,5 min
- 💬 "Vamos do conceito até a prática. Os 5 primeiros blocos são rápidos, e aí a estrela da noite: a demo."
- 🧠 Avise: "Pode perguntar a qualquer momento no chat, vou parando para responder."

---

## 🧠 BLOCO 01 — CONCEITOS (slides 4–7 · 7 min)

### Slide 04 — Evolução: do servidor ao serverless
- ⏱️ ~2 min
- 💬 "Para entender serverless, vamos ver de onde a gente veio. No começo, você comprava um servidor físico — literalmente uma máquina numa sala refrigerada. Demorava semanas. Depois veio a nuvem com máquinas virtuais (EC2): minutos para subir. Depois containers. E agora: você entrega só o código."
- 🧠 **Analogia forte:** "É como transporte: cavalo → carro próprio → táxi → Uber. No serverless, você não tem o carro, não estaciona, não abastece. Você pede, usa, e paga só a corrida."
- ⚠️ **Erro comum:** iniciante acha que serverless "substitui" tudo. Diga: "Cada etapa ainda existe e tem seu lugar — serverless é mais uma opção, muito poderosa."

### Slide 05 — O que é Serverless (e o que não é)
- ⏱️ ~2 min
- 💬 "Atenção nessa palavra: *serverless* NÃO quer dizer 'sem servidor'. Os servidores existem! Você só não precisa pensar neles — quem cuida é a AWS."
- 🧠 **Analogia da tomada/gerador** (já está no slide): use ela, funciona muito bem com iniciantes.
- ❓ "Faz sentido? Manda um '👍' no chat se a ideia da tomada ajudou."

### Slide 06 — Os 4 pilares
- ⏱️ ~1,5 min
- 💬 "Como saber se um serviço é serverless? Esses 4 pilares. O mais marcante para quem está começando: **escala a zero**. Sem ninguém usando, você não paga nada."
- 🎯 Fixar: "sem provisionar / escala sozinho / paga pelo uso / alta disponibilidade de fábrica".

### Slide 07 — Monolito vs event-driven
- ⏱️ ~1,5 min
- 💬 "Serverless muda também *como você pensa*. Sai do monolito gigante ligado o tempo todo e vai para funções pequenas que reagem a **eventos**."
- 🧠 Frase de efeito: "Pensa em verbos: *quando acontece X, faça Y*."

---

## ⚡ BLOCO 02 — COMPUTE / LAMBDA (slides 8–11 · 7 min)

### Slide 08 — Lambda visão geral
- ⏱️ ~2 min
- 💬 "AWS Lambda é o coração disso tudo. A receita é sempre a mesma: chega um **evento**, sua **função** roda, devolve uma **resposta**. Você só escreve a função."
- 🎯 Reforce a tabela: "Você cuida só do código. A AWS cuida do resto. E o ocioso? Custo ZERO."

### Slide 09 — Limites e cold start
- ⏱️ ~2 min
- 💬 "Quatro números para guardar: 15 minutos no máximo, até 10 GB de RAM, 10 GB de disco temporário, e roda em ARM (Graviton), que é mais barato."
- 💬 **Cold start:** "Na primeira chamada, a AWS precisa 'acordar' o ambiente — isso adiciona um tempinho. Depois fica rápido. Existe o SnapStart que resolve bem isso em Java, Python e .NET."
- ⚠️ **Não dramatize o cold start.** Para iniciante: "Na prática, para a maioria dos apps, isso não é problema."

### Slide 10 — Gatilhos / eventos
- ⏱️ ~1,5 min
- 💬 "O que pode chamar uma Lambda? Quase tudo na AWS — mais de 200 fontes. Uma requisição HTTP, um arquivo no S3, uma mensagem na fila, um horário agendado..."
- 🧠 "Por isso dizem que a Lambda é a *cola* da AWS."

### Slide 11 — Novidades 2025/2026
- ⏱️ ~1,5 min
- 💬 "Rapidinho, para vocês verem que o serverless tá vivíssimo: a AWS lançou no re:Invent 2025 coisas como **Lambda Managed Instances** e **Durable Functions** — funções que duram até 1 ano!"
- ⚠️ **Importante dizer:** "Vocês NÃO precisam saber isso agora. É só para mostrar que vale a pena investir nessa área — ela só cresce."

---

## 🧱 BLOCO 03 — A STACK (slides 12–17 · 9 min)

### Slide 12 — API Gateway
- ⏱️ ~1,5 min
- 💬 "A Lambda sozinha não é acessível pela internet. O **API Gateway** é a porta de entrada: transforma sua função em uma API HTTP de verdade, com segurança, CORS, rate limit..."
- 🎯 "Para a maioria dos casos, use **HTTP API** — é mais simples e mais barata."

### Slide 13 — DynamoDB
- ⏱️ ~2 min
- 💬 "Toda app precisa guardar dados. O banco serverless por excelência é o **DynamoDB**: NoSQL, rápido (milissegundos), e no modo *on-demand* também escala a zero."
- 💬 "É o banco que vou usar na demo daqui a pouco."
- ⚠️ Iniciante vindo de SQL estranha NoSQL. Diga: "Pensa numa tabela gigante de chave-valor. Modela pelos seus *padrões de acesso*, não pelas tabelas."

### Slide 14 — Bancos serverless (qual escolher)
- ⏱️ ~1,5 min
- 💬 "'Mas e se eu precisar de SQL?' Tem também! Aurora Serverless v2 e Aurora DSQL. A regra: escolha pela natureza do dado, não pela moda."
- 🎯 Não se aprofunde — só mostre que há opções.

### Slide 15 — Mensageria (SQS/SNS/EventBridge)
- ⏱️ ~2 min
- 💬 "Como as peças conversam sem se prenderem? Com mensageria."
- 🧠 **Use as analogias do slide:** SQS = fila do banco · SNS = alto-falante · EventBridge = classificador de correspondência. Funciona muito bem.

### Slide 16 — Orquestração (Step Functions)
- ⏱️ ~1,5 min
- 💬 "Quando o processo tem várias etapas (pedido → pagamento → envio), você usa **Step Functions**: um fluxo visual, com retry e tratamento de erro de graça."
- 🎯 Regra prática do slide: "1-2 passos = Lambda direto. Muitas etapas = orquestração."

### Slide 17 — O ecossistema completo
- ⏱️ ~30s (rápido!)
- 💬 "Resumindo a stack: a Lambda quase nunca vem sozinha. Ela orquestra esses serviços gerenciados. Não precisa decorar — é um mapa para vocês voltarem depois."

### Slide 18 — Panorama: 40+ serviços serverless
- ⏱️ ~45s
- 💬 "E olha o tamanho desse universo: serverless NÃO é só Lambda. São dezenas de serviços — banco, analytics, IA, mensageria — todos escalando e cobrando sob demanda."
- 🎯 **Destaque o Fargate:** "Na computação, os dois pilares são **Lambda** (funções/eventos) e **AWS Fargate** (rodar containers sem gerenciar servidor). Se você já trabalha com Docker, o Fargate é a sua porta de entrada no serverless."
- 🧠 Frase: "A AWS lança serviço serverless o ano inteiro — aprender essa mentalidade vale mais que decorar nomes."
- ⚠️ Passe rápido, é um slide de 'wow, quanta coisa', não para ler item por item.

---

## 🏗️ BLOCO 04 — ARQUITETURA (slides 19–20 · 4 min)

### Slide 19 — Arquitetura de referência (a demo)
- ⏱️ ~2,5 min
- 💬 "Agora junta tudo: **navegador → API Gateway → Lambda → DynamoDB**. É o padrão mais comum de API serverless, e é EXATAMENTE o que vou subir ao vivo."
- 🎯 Marque bem: "Sem servidores, escala de 0 a milhões, e cabe no free tier."
- 🧠 Deixe a audiência ansiosa: "Guardem essa imagem na cabeça, porque em 2 minutos vocês vão ver ela funcionando de verdade."

### Slide 20 — Padrões event-driven
- ⏱️ ~1,5 min
- 💬 "Esses 4 padrões você vai reencontrar a vida inteira: API REST, fila para picos, fan-out e processamento de arquivo. Nossa demo é o primeiro."

---

## ⚖️ BLOCO 05 — TRADE-OFFS & CUSTO (slides 21–23 · 5 min)

### Slide 21 — Vantagens
- ⏱️ ~1,5 min
- 💬 "Por que chamam de futuro? Velocidade de entrega, custo proporcional, escala sem dor e menos operação. Um time pequeno entrega como um time grande."

### Slide 22 — Quando NÃO usar
- ⏱️ ~2 min
- 💬 "Maturidade técnica é saber quando NÃO usar. Cold start, limite de 15 min, vendor lock-in e observabilidade distribuída são os trade-offs reais."
- 🎯 **Mensagem honesta:** "Carga pesada, constante, 24/7 e altíssima pode sair mais barato em container/EC2. Sempre faça as contas."
- ⚠️ Isso te dá credibilidade. Iniciante valoriza quem não vende ilusão.

### Slide 23 — Custo
- ⏱️ ~1,5 min
- 💬 "A parte que todo mundo gosta: o **free tier**. 1 milhão de chamadas de Lambda por mês, de graça. Dá para fazer seu projeto de portfólio custando R$ 0."
- ⚠️ **Disclaimer obrigatório:** "Preços variam por região e mudam com o tempo — sempre confiram a calculadora oficial da AWS."

---

## 💻 DEMO AO VIVO (slide 24 · 17 min) — O CORAÇÃO DA LIVE

> 🔴 **Antes:** abra o terminal, a pasta `demo/`, o frontend e o console AWS.
> Tenha a `ApiUrl` já no clipboard como plano B.

### Roteiro da demo (passo a passo)

**1. Mostrar o `template.yaml` (~3 min)**
- 💬 "Toda a nossa infraestrutura está nesse UM arquivo. Isso se chama **Infraestrutura como Código**."
- Aponte: a tabela DynamoDB, as duas funções, a HTTP API, e as **permissões mínimas** (read numa, write na outra).
- 🎯 "Repare: a função que lista só tem permissão de leitura. A que cria, só de escrita. Isso é o **princípio do menor privilégio** — segurança desde o início."

**2. `sam build` (~1 min)**
- 💬 "Esse comando empacota meu código."
- ⚠️ Se já tiver buildado antes, é rápido. Fale enquanto roda.

**3. `sam deploy` (~3 min)**
- 💬 "Agora eu mando para a AWS. Em ~2 minutos, vou ter uma API pública no ar."
- 💡 Use `sam deploy` (sem `--guided`, já configurado) para ser rápido. Narre o que aparece.
- 🎯 No final, aponte a saída **`ApiUrl`**: "Essa URL é minha API. Não criei NENHUM servidor."

**4. Testar com `curl` (~3 min)**
- Rode o POST e o GET do README (tenha-os prontos num arquivo de texto):
  ```bash
  curl -X POST "$API/recados" -H "Content-Type: application/json" \
    -d '{"autor":"Galera da Live","mensagem":"Serverless é demais!"}'
  curl "$API/recados"
  ```
- 💬 "Olha, gravou e já consigo listar. Isso passou por API Gateway, executou uma Lambda e gravou no DynamoDB."

**5. Frontend ao vivo (~3 min)**
- Abra o `index.html`, cole a URL, publique um recado.
- 🎉 **Pegue recados que mandaram no chat** e publique — engajamento máximo!
- 💬 "Esse front é só HTML — poderia estar num S3 com CloudFront. Front + back, tudo serverless."

**6. Mostrar os bastidores (~2 min)**
- DynamoDB → Explore items: "Aqui estão os dados gravados."
- CloudWatch Logs: "E aqui os logs de cada execução — observabilidade de graça."
- (Opcional) X-Ray: "Dá para ver o trace da chamada inteira."

**7. Limpeza (~1 min)**
- 💬 "E o superpoder final: `sam delete` apaga TUDO. Sem deixar custo esquecido."
- ⚠️ **Não rode o delete na hora** se quiser deixar o mural no ar durante o Q&A. Avise que vai apagar depois.

### 🆘 Planos B da demo
- **Internet caiu / deploy falhou:** mostre o GIF/vídeo gravado e siga narrando.
- **Stack já existe:** use a já implantada antes da live, vá direto ao curl/frontend.
- **Erro de permissão IAM:** confirme `aws sts get-caller-identity`; tenha um perfil de backup.
- **"Failed to fetch" no frontend (CORS):** o `curl` funciona mas o navegador dá erro? É CORS.
  Causa nº 1: você abriu o `index.html` por **duplo-clique (`file://`)** — o navegador manda
  `Origin: null` e o HTTP API com `AllowOrigins: "*"` não devolve CORS para `null`.
  **Correção:** sirva o front por HTTP (`cd demo/frontend && python3 -m http.server 8137`) e
  abra `http://localhost:8137`. Como o `localStorage` é por origem, **cole a URL da API de novo**
  nessa porta. (Se a porta estiver ocupada, troque o número.)

> 🎓 **Vire isso em ouro didático (opcional, ~2 min):** se acontecer (ou de propósito),
> mostre que o `curl` POST funciona e o navegador não. Explique o **preflight CORS**:
> "o navegador, por segurança, pergunta antes (`OPTIONS`) se a API aceita a chamada de
> outra origem. Curl não pergunta, por isso passa." É um conceito que cai em entrevista
> e que quase todo iniciante tropeça — você ganha autoridade resolvendo ao vivo.

---

## 🚀 FECHAMENTO (slides 25–27 · 7 min)

### Slide 25 — Roadmap de estudos
- ⏱️ ~2 min
- 💬 "Querem continuar? Esse é o caminho: fundamentos → mão na massa (peguem ESSA demo!) → aprofundar. E essas 3 certificações ajudam muito em transição de carreira."
- 🎯 Para iniciante puro: comece pelo **Cloud Practitioner**.

### Slide 26 — Recap
- ⏱️ ~2 min
- 💬 "Recapitulando em 6 pontos..." — leia rápido, é reforço.
- 🧠 Frase de fechamento: "Serverless é menos infraestrutura e mais ideias."

### Slide 27 — Obrigado + Q&A
- ⏱️ ~3 min
- 💬 "Obrigado demais! Agora é com vocês — mandem as perguntas no chat."
- 🎯 Lembre onde pegar o material (repositório) e a demo.

---

## ❓ Q&A — Perguntas frequentes (prepare-se para estas)

**1. "Serverless é mais barato que servidor sempre?"**
> Não. Para cargas baixas/variáveis, quase sempre sim. Para carga altíssima e constante 24/7, container/EC2 pode ser mais barato. Faça as contas.

**2. "Tenho cold start, e agora?"**
> Para a maioria dos apps não é problema. Se for crítico: SnapStart (Java/Python/.NET), Provisioned Concurrency, runtime leve e menos dependências.

**3. "Preciso saber programar para usar Lambda?"**
> Sim, mas pouco. Uma Lambda pode ter 10 linhas. Comece com Node.js ou Python.

**4. "SQL ou NoSQL no serverless?"**
> Depende do dado. DynamoDB (NoSQL) brilha em escala e padrões de acesso conhecidos. Precisa de relacional/transações? Aurora Serverless v2 ou Aurora DSQL.

**5. "Como debugo serverless? Parece uma caixa-preta."**
> CloudWatch Logs (logs), X-Ray (tracing), CloudWatch métricas/alarmes. `sam logs --tail` e `sam local invoke` ajudam no desenvolvimento.

**6. "Vendor lock-in não é um problema?"**
> É um trade-off real. Boas práticas (separar regra de negócio do código de infra) reduzem, mas não eliminam. Pesa o custo de portabilidade contra a velocidade de entrega.

**7. "Lambda x Fargate x EC2 — quando uso cada um?"**
> Lambda: eventos, picos, curta duração. Fargate: containers sem gerenciar cluster, processos mais longos. EC2: controle total / cargas constantes e específicas.

**8. "Dá para fazer um sistema grande só com serverless?"**
> Sim. Muitas empresas rodam produtos inteiros assim. Combine API Gateway + Lambda + DynamoDB + EventBridge + Step Functions.

**9. "Por onde começo HOJE, de graça?"**
> Crie a conta AWS (free tier), pegue ESTA demo, faça `sam deploy`, quebre, conserte. Depois estude para o Cloud Practitioner.

**10. "Quanto vou pagar pela demo que subimos?"**
> Praticamente R$ 0 dentro do free tier. Mas rode `sam delete` ao terminar para garantir.

**11. "Por que dá 'Failed to fetch' no navegador se pelo curl funciona?"**
> É **CORS**. O navegador faz um pedido prévio (`OPTIONS`, o *preflight*) perguntando se a API
> aceita a chamada de outra origem; o curl não faz isso. Dois pontos: (1) configure CORS no
> HTTP API com `CorsConfiguration` (não `Api.Cors`, que é só REST API); (2) **não abra o front
> por `file://`** — sirva por HTTP (`python3 -m http.server`), pois `file://` envia `Origin: null`
> e o `AllowOrigins: "*"` não cobre `null`. Em produção, hospede em S3 + CloudFront e restrinja
> o `AllowOrigins` ao seu domínio.

---

## 💡 Dicas de transmissão no YouTube

- **Repita a pergunta do chat em voz alta** antes de responder (quem vê depois não tem o chat).
- **Aumente as fontes** do terminal e do navegador — mobile é metade da audiência.
- **Narre tudo** durante comandos lentos — silêncio em live é morte.
- **Fixe o link do repositório** no chat e na descrição.
- **Chame para ação:** "deixa o like, se inscreve e comenta o que achou de serverless".
- Tenha **água** por perto. 1 hora falando cansa. 🙂

**Boa live! 🚀**
