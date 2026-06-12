import {
  Server,
  Zap,
  Database,
  Layers,
  ShieldCheck,
  DollarSign,
  Rocket,
  Target,
  Sparkles,
  Workflow,
  GitBranch,
  Globe,
  Lock,
  Bell,
  Inbox,
  Network,
  Code2,
  Boxes,
  Timer,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Users,
  BookOpen,
  Cpu,
  HardDrive,
  Activity,
  Wallet,
  Gauge,
  PlugZap,
  Calendar,
  Building2,
  MessageSquare,
  Search,
  Eye,
  Mail,
  Key,
  Brain,
  FileText,
  Container,
} from "lucide-react";

import { Slide } from "@/components/Slide";
import { FeatureCard } from "@/components/FeatureCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

/* =============================================================
   01 — CAPA
============================================================= */
const Cover = () => (
  <Slide variant="cover" align="center">
    <div className="flex h-full flex-col items-center justify-center gap-8 text-center">
      <div className="flex items-center gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-aws-orange/20 ring-1 ring-aws-orange/40">
          <Zap className="h-7 w-7 text-aws-orange" />
        </div>
        <Badge variant="warning" className="px-3 py-1 text-sm">
          Mentoria DIO · Nível Básico/Intermediário
        </Badge>
      </div>

      <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
        <span className="gradient-text">Cloud para Aplicações Serverless</span>
        <br />
        <span className="text-foreground">O Futuro da Arquitetura de Software</span>
      </h1>

      <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
        Pare de cuidar de servidores e foque no que gera valor: o seu código.
        Da teoria à prática com <strong className="text-foreground">AWS Lambda, API Gateway e DynamoDB</strong>.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground">
        <Badge variant="info">Atualizado · 2026</Badge>
        <Badge variant="success">~60 min · slides + demo ao vivo</Badge>
        <Badge variant="secondary">Hands-on com AWS SAM</Badge>
      </div>

      <div className="pt-6 text-xs text-muted-foreground">
        Pressione <kbd className="rounded bg-secondary px-1.5 py-0.5 text-foreground">→</kbd> para
        avançar · <kbd className="rounded bg-secondary px-1.5 py-0.5 text-foreground">F</kbd> para
        tela cheia
      </div>
    </div>
  </Slide>
);

/* =============================================================
   02 — BOAS-VINDAS / OBJETIVOS
============================================================= */
const Welcome = () => (
  <Slide
    eyebrow="Boas-vindas"
    title={<>O que você vai levar dessa mentoria</>}
    subtitle="Objetivos práticos — pense neles como o seu checklist do final"
  >
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <FeatureCard
        icon={Target}
        title="Entender o que é serverless de verdade"
        description="Sem mitos: o que muda no seu jeito de construir software"
        accent="orange"
      />
      <FeatureCard
        icon={Zap}
        title="Conhecer a stack serverless da AWS"
        description="Lambda, API Gateway, DynamoDB, SQS/SNS, EventBridge, Step Functions"
        accent="sky"
      />
      <FeatureCard
        icon={Workflow}
        title="Pensar orientado a eventos"
        description="A mudança mental do monolito para arquiteturas event-driven"
        accent="teal"
      />
      <FeatureCard
        icon={DollarSign}
        title="Entender o modelo de custo"
        description="Pague pelo uso, escale a zero e aproveite o free tier"
        accent="violet"
      />
      <FeatureCard
        icon={AlertTriangle}
        title="Saber quando NÃO usar"
        description="Trade-offs reais: cold start, limites e observabilidade"
        accent="rose"
      />
      <FeatureCard
        icon={Rocket}
        title="Sair com um roadmap e uma demo"
        description="Uma API serverless funcionando + o que estudar depois"
        accent="amber"
      />
    </div>
  </Slide>
);

/* =============================================================
   03 — AGENDA
============================================================= */
const Agenda = () => {
  const items = [
    { t: "Conceitos & a virada de chave", d: "O que é serverless · evolução do servidor", icon: Layers },
    { t: "Compute: AWS Lambda", d: "Função, eventos, limites e novidades 2025/2026", icon: Zap },
    { t: "A stack serverless", d: "API Gateway, DynamoDB, mensageria, orquestração", icon: Boxes },
    { t: "Arquitetura de referência", d: "Como as peças se encaixam em uma app real", icon: Network },
    { t: "Trade-offs & custo", d: "Vantagens, quando NÃO usar, modelo de preço", icon: DollarSign },
    { t: "Demo ao vivo + Roadmap", d: "API serverless com SAM · próximos passos · Q&A", icon: Rocket },
  ];
  return (
    <Slide eyebrow="Agenda" title="Como vamos navegar" subtitle="Seis blocos · ~35 min de conteúdo + ~20 min de demo + Q&A">
      <ol className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {items.map((it, i) => (
          <li key={i}>
            <Card className="bg-secondary/30">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-aws-orange/20 text-aws-orange">
                  <it.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Bloco {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="text-base font-semibold text-foreground">{it.t}</div>
                  <div className="text-sm text-muted-foreground">{it.d}</div>
                </div>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </Slide>
  );
};

/* =============================================================
   04 — EVOLUÇÃO: DO SERVIDOR FÍSICO AO SERVERLESS
============================================================= */
const Evolution = () => {
  const steps = [
    { t: "Servidor físico", d: "Você compra, monta e mantém a máquina. Semanas para provisionar.", icon: HardDrive, accent: "rose" as const, year: "~2000" },
    { t: "Máquina virtual / EC2", d: "A nuvem aluga a máquina. Minutos para subir, mas você ainda administra o SO.", icon: Server, accent: "amber" as const, year: "~2006" },
    { t: "Containers", d: "Empacota a aplicação. Portável e denso, mas você ainda gerencia o cluster.", icon: Boxes, accent: "sky" as const, year: "~2014" },
    { t: "Serverless", d: "Você entrega só o código. A AWS cuida de tudo embaixo e escala a zero.", icon: Zap, accent: "teal" as const, year: "2014+" },
  ];
  return (
    <Slide
      eyebrow="Bloco 01 · Conceitos"
      title="A jornada: cada vez menos infraestrutura para gerenciar"
      subtitle="Serverless é o próximo passo natural — você sobe no nível de abstração"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        {steps.map((s, i) => (
          <FeatureCard key={i} icon={s.icon} title={s.t} accent={s.accent}>
            <Badge variant="secondary" className="mb-2">{s.year}</Badge>
            <p>{s.d}</p>
          </FeatureCard>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <span>Mais controle / mais trabalho operacional</span>
        <ArrowRight className="h-4 w-4 text-aws-orange" />
        <span className="text-foreground">Menos trabalho / mais foco no negócio</span>
      </div>
    </Slide>
  );
};

/* =============================================================
   05 — O QUE É SERVERLESS (E O QUE NÃO É)
============================================================= */
const WhatIs = () => (
  <Slide
    eyebrow="Bloco 01 · Conceitos"
    title="O que é Serverless?"
    subtitle="Spoiler: ainda existem servidores — você só não precisa pensar neles"
  >
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <Card className="bg-secondary/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-aws-teal">
            <CheckCircle2 className="h-5 w-5" /> O que serverless É
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>Um modelo onde você <strong className="text-foreground">escreve código em funções</strong> e a nuvem executa sob demanda.</p>
          <p>A AWS provisiona, escala, aplica patch e garante alta disponibilidade <strong className="text-foreground">automaticamente</strong>.</p>
          <p>Você paga <strong className="text-foreground">só pelo que executa</strong> — sem requisições, custo zero.</p>
        </CardContent>
      </Card>
      <Card className="bg-secondary/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-rose-300">
            <XCircle className="h-5 w-5" /> O que serverless NÃO é
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p><strong className="text-foreground">Não</strong> é "sem servidor" — eles existem, mas são responsabilidade da AWS.</p>
          <p><strong className="text-foreground">Não</strong> é só Lambda — é um ecossistema de serviços gerenciados.</p>
          <p><strong className="text-foreground">Não</strong> é bala de prata — tem trade-offs (veremos adiante).</p>
        </CardContent>
      </Card>
    </div>
    <div className="mt-6 rounded-xl border border-aws-orange/30 bg-aws-orange/10 p-4 text-center text-sm md:text-base">
      <Sparkles className="mr-2 inline h-4 w-4 text-aws-orange" />
      A analogia: <strong className="text-foreground">você não tem um gerador de energia em casa</strong> — você liga a tomada e paga só o que consome. Serverless é a "tomada" da computação.
    </div>
  </Slide>
);

/* =============================================================
   06 — OS PILARES DO SERVERLESS
============================================================= */
const Pillars = () => (
  <Slide
    eyebrow="Bloco 01 · Conceitos"
    title="Os 4 pilares que definem serverless"
    subtitle="Se um serviço tem essas 4 características, ele é serverless"
  >
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <FeatureCard icon={Server} title="Sem provisionar servidores" accent="orange">
        Nada de escolher tipo de instância, instalar SO ou aplicar patch. Você foca no código.
      </FeatureCard>
      <FeatureCard icon={TrendingUp} title="Escala automática (e a zero)" accent="sky">
        De 0 a milhares de requisições por segundo sem configurar nada. Sem uso, sem custo.
      </FeatureCard>
      <FeatureCard icon={Wallet} title="Pagamento por valor" accent="teal">
        Você paga por execução / requisição / consumo — não por servidor ligado ocioso.
      </FeatureCard>
      <FeatureCard icon={ShieldCheck} title="Alta disponibilidade embutida" accent="violet">
        Tolerância a falhas e múltiplas zonas de disponibilidade são padrão, sem esforço extra.
      </FeatureCard>
    </div>
  </Slide>
);

/* =============================================================
   07 — MONOLITO vs EVENT-DRIVEN
============================================================= */
const MindsetShift = () => (
  <Slide
    eyebrow="Bloco 01 · Conceitos"
    title="A virada de chave: do monolito ao orientado a eventos"
    subtitle="Serverless muda como você pensa a arquitetura"
  >
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <Card className="border-rose-500/30 bg-rose-500/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Server className="h-5 w-5 text-rose-300" /> Monolito tradicional
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>• Uma aplicação grande rodando 24/7 em servidores</p>
          <p>• Você dimensiona para o pico e paga mesmo parado</p>
          <p>• Deploy do sistema inteiro a cada mudança</p>
          <p>• Uma falha pode derrubar tudo</p>
        </CardContent>
      </Card>
      <Card className="border-aws-teal/30 bg-aws-teal/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Workflow className="h-5 w-5 text-aws-teal" /> Serverless event-driven
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>• Funções pequenas reagindo a <strong className="text-foreground">eventos</strong></p>
          <p>• Cada função escala de forma independente</p>
          <p>• Deploy granular, baixo risco</p>
          <p>• Componentes desacoplados = menor raio de impacto</p>
        </CardContent>
      </Card>
    </div>
    <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
      <Badge variant="info">evento</Badge> <ArrowRight className="h-4 w-4" />
      <Badge variant="warning">função</Badge> <ArrowRight className="h-4 w-4" />
      <Badge variant="success">resultado / novo evento</Badge>
      <span className="ml-2">— o "verbo" da arquitetura serverless</span>
    </div>
  </Slide>
);

/* =============================================================
   08 — AWS LAMBDA: VISÃO GERAL
============================================================= */
const LambdaOverview = () => (
  <Slide
    eyebrow="Bloco 02 · Compute"
    title="AWS Lambda — o coração do serverless"
    subtitle="Funções como serviço (FaaS): seu código roda em resposta a um evento"
  >
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      <FeatureCard icon={Bell} title="1. Evento" accent="sky">
        Algo acontece: uma requisição HTTP, um arquivo no S3, uma mensagem na fila, um agendamento.
      </FeatureCard>
      <FeatureCard icon={Zap} title="2. Função" accent="orange">
        A AWS sobe um ambiente, roda seu código (Node, Python, Java, Go, .NET…) e devolve o resultado.
      </FeatureCard>
      <FeatureCard icon={CheckCircle2} title="3. Resposta" accent="teal">
        Retorna dado, grava em banco, dispara outro evento. Depois o ambiente é desligado.
      </FeatureCard>
    </div>
    <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
      {[
        { k: "Você cuida", v: "Só do código da função" },
        { k: "AWS cuida", v: "SO, escala, rede, patch, HA" },
        { k: "Cobrança", v: "Por requisição + tempo (ms) × memória" },
        { k: "Ocioso", v: "Custo zero" },
      ].map((c, i) => (
        <div key={i} className="rounded-lg border border-border bg-secondary/30 p-3 text-center">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.k}</div>
          <div className="mt-1 text-sm font-semibold text-foreground">{c.v}</div>
        </div>
      ))}
    </div>
  </Slide>
);

/* =============================================================
   09 — LAMBDA: COMO FUNCIONA + LIMITES
============================================================= */
const LambdaLimits = () => (
  <Slide
    eyebrow="Bloco 02 · Compute"
    title="Lambda por dentro: limites e o famoso cold start"
    subtitle="Os números que todo dev serverless precisa conhecer"
  >
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <div className="grid grid-cols-2 gap-3">
        {[
          { k: "15 min", v: "Tempo máximo de execução", icon: Timer },
          { k: "10 GB", v: "Memória máxima (CPU proporcional)", icon: Cpu },
          { k: "10 GB", v: "Armazenamento temporário (/tmp)", icon: HardDrive },
          { k: "ARM/x86", v: "Graviton (ARM) é mais barato", icon: Gauge },
        ].map((c, i) => (
          <div key={i} className="rounded-lg border border-border bg-secondary/30 p-4 text-center">
            <c.icon className="mx-auto mb-2 h-5 w-5 text-aws-orange" />
            <div className="text-xl font-bold text-foreground">{c.k}</div>
            <div className="text-xs text-muted-foreground">{c.v}</div>
          </div>
        ))}
      </div>
      <Card className="bg-secondary/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Activity className="h-5 w-5 text-aws-sky" /> O que é cold start?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>Na <strong className="text-foreground">primeira</strong> chamada (ou após ociosidade), a AWS precisa preparar o ambiente. Isso adiciona alguns milissegundos a ~1s.</p>
          <p>Chamadas seguintes reaproveitam o ambiente ("warm") e são rápidas.</p>
          <p className="text-foreground">Como mitigar:</p>
          <p>• <strong className="text-foreground">SnapStart</strong> (Java, Python, .NET) — reduz drasticamente</p>
          <p>• Provisioned Concurrency · runtimes leves · menos dependências</p>
        </CardContent>
      </Card>
    </div>
  </Slide>
);

/* =============================================================
   10 — LAMBDA: TRIGGERS / EVENT SOURCES
============================================================= */
const LambdaTriggers = () => {
  const triggers = [
    { t: "API Gateway", d: "Requisição HTTP / REST", icon: Globe, accent: "sky" as const },
    { t: "S3", d: "Upload / alteração de arquivo", icon: HardDrive, accent: "teal" as const },
    { t: "DynamoDB Streams", d: "Mudança em registro", icon: Database, accent: "orange" as const },
    { t: "SQS", d: "Mensagem na fila", icon: Inbox, accent: "violet" as const },
    { t: "SNS / EventBridge", d: "Evento publicado", icon: Bell, accent: "amber" as const },
    { t: "EventBridge Scheduler", d: "Agendamento (cron)", icon: Calendar, accent: "rose" as const },
  ];
  return (
    <Slide
      eyebrow="Bloco 02 · Compute"
      title="O que pode acionar uma função Lambda?"
      subtitle="Mais de 200 fontes de eventos — a Lambda é a 'cola' da AWS"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {triggers.map((t, i) => (
          <FeatureCard key={i} icon={t.icon} title={t.t} accent={t.accent}>
            {t.d}
          </FeatureCard>
        ))}
      </div>
      <p className="mt-5 text-center text-sm text-muted-foreground">
        Padrão mental: <strong className="text-foreground">"quando ACONTECE X, execute meu código Y"</strong>.
      </p>
    </Slide>
  );
};

/* =============================================================
   11 — NOVIDADES LAMBDA 2025/2026
============================================================= */
const LambdaNews = () => (
  <Slide
    eyebrow="Bloco 02 · Novidades 2025/2026"
    title="O serverless continua evoluindo rápido"
    subtitle="Anúncios recentes da AWS (re:Invent 2025) que valem conhecer"
  >
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <FeatureCard icon={Cpu} title="Lambda Managed Instances" accent="orange">
        Roda funções em instâncias EC2 na sua conta com o modelo serverless. A AWS gerencia patch,
        balanceamento e auto-scaling. Mais controle de custo para tráfego constante.
      </FeatureCard>
      <FeatureCard icon={Workflow} title="Lambda Durable Functions" accent="sky">
        Funções de múltiplos passos com checkpoints e replay. Execução de até <strong className="text-foreground">1 ano</strong> (assíncrono).
        Borra a linha entre Lambda e Step Functions.
      </FeatureCard>
      <FeatureCard icon={Building2} title="Tenant Isolation Mode" accent="teal">
        Fronteiras de computação por inquilino dentro de uma única função — ideal para SaaS multi-tenant.
      </FeatureCard>
      <FeatureCard icon={Code2} title="Serverless MCP Server" accent="violet">
        Ferramenta para assistentes de IA (como agentes de código) construírem apps serverless com contexto da AWS.
      </FeatureCard>
    </div>
    <p className="mt-4 text-center text-xs text-muted-foreground">
      Para iniciantes: você <strong className="text-foreground">não precisa</strong> dominar isso agora — mas saiba que o ecossistema está mais poderoso do que nunca.
    </p>
  </Slide>
);

/* =============================================================
   12 — API GATEWAY
============================================================= */
const ApiGateway = () => (
  <Slide
    eyebrow="Bloco 03 · A stack"
    title="Amazon API Gateway — a porta de entrada"
    subtitle="Expõe suas funções Lambda como uma API HTTP segura e escalável"
  >
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      <FeatureCard icon={Globe} title="HTTP API" accent="teal">
        Mais simples, mais rápida e ~70% mais barata. Ideal para a maioria das APIs REST modernas.
      </FeatureCard>
      <FeatureCard icon={Network} title="REST API" accent="sky">
        Recursos avançados: API keys, planos de uso, cache, validação de request, WAF.
      </FeatureCard>
      <FeatureCard icon={PlugZap} title="WebSocket API" accent="orange">
        Comunicação em tempo real bidirecional (chats, dashboards, jogos).
      </FeatureCard>
    </div>
    <div className="mt-6 rounded-xl border border-border bg-secondary/30 p-4">
      <div className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">O que ele faz por você</div>
      <div className="flex flex-wrap gap-2 text-sm">
        {["Roteamento", "Autenticação (Cognito/JWT)", "Throttling / rate limit", "CORS", "Logs & métricas", "Transformação de payload"].map((b) => (
          <Badge key={b} variant="secondary">{b}</Badge>
        ))}
      </div>
    </div>
  </Slide>
);

/* =============================================================
   13 — DYNAMODB
============================================================= */
const DynamoDB = () => (
  <Slide
    eyebrow="Bloco 03 · A stack"
    title="Amazon DynamoDB — o banco serverless por excelência"
    subtitle="NoSQL de chave-valor com performance de milissegundos em qualquer escala"
  >
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <FeatureCard icon={Zap} title="Performance previsível" accent="orange">
        Latência de milissegundos de um dígito, processando milhões de requisições por segundo.
      </FeatureCard>
      <FeatureCard icon={TrendingUp} title="On-Demand: escala a zero" accent="teal">
        Modo sob demanda: paga por leitura/escrita. Sem tráfego, custo perto de zero.
      </FeatureCard>
      <FeatureCard icon={ShieldCheck} title="Totalmente gerenciado" accent="sky">
        Replicação multi-AZ, backup, criptografia e até tabelas globais multi-região.
      </FeatureCard>
      <FeatureCard icon={Activity} title="DynamoDB Streams" accent="violet">
        Cada alteração vira um evento que pode acionar uma Lambda — event-driven nativo.
      </FeatureCard>
    </div>
    <p className="mt-4 text-center text-sm text-muted-foreground">
      É o banco que vamos usar na <strong className="text-foreground">demo</strong>. Modele pensando nos seus padrões de acesso, não em tabelas relacionais.
    </p>
  </Slide>
);

/* =============================================================
   14 — BANCOS SERVERLESS: ESCOLHA
============================================================= */
const Databases = () => (
  <Slide
    eyebrow="Bloco 03 · A stack"
    title="Preciso de SQL? Também tem opção serverless"
    subtitle="Escolha o banco pela natureza do dado, não pela moda"
  >
    <div className="overflow-hidden rounded-xl border border-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-secondary/50 text-muted-foreground">
          <tr>
            <th className="p-3">Serviço</th>
            <th className="p-3">Tipo</th>
            <th className="p-3">Use quando…</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          <tr>
            <td className="p-3 font-semibold text-aws-orange">DynamoDB</td>
            <td className="p-3">NoSQL chave-valor</td>
            <td className="p-3 text-muted-foreground">Escala massiva, padrões de acesso conhecidos, latência baixa</td>
          </tr>
          <tr>
            <td className="p-3 font-semibold text-aws-sky">Aurora Serverless v2</td>
            <td className="p-3">SQL (MySQL/PostgreSQL)</td>
            <td className="p-3 text-muted-foreground">Relacional, transações complexas; agora escala até a zero</td>
          </tr>
          <tr>
            <td className="p-3 font-semibold text-aws-teal">Aurora DSQL</td>
            <td className="p-3">SQL distribuído</td>
            <td className="p-3 text-muted-foreground">PostgreSQL serverless, multi-região ativo-ativo, escala automática</td>
          </tr>
          <tr>
            <td className="p-3 font-semibold text-violet-300">S3</td>
            <td className="p-3">Objetos / arquivos</td>
            <td className="p-3 text-muted-foreground">Imagens, vídeos, backups, data lake, sites estáticos</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p className="mt-4 text-center text-xs text-muted-foreground">
      Novidade 2025/2026: criar tabelas DynamoDB e bancos Aurora prontos para produção <strong className="text-foreground">em segundos</strong>.
    </p>
  </Slide>
);

/* =============================================================
   15 — MENSAGERIA & EVENTOS
============================================================= */
const Messaging = () => (
  <Slide
    eyebrow="Bloco 03 · A stack"
    title="Desacoplando com mensageria e eventos"
    subtitle="Como as peças conversam sem dependerem diretamente umas das outras"
  >
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <FeatureCard icon={Inbox} title="Amazon SQS" accent="orange">
        <strong className="text-foreground">Fila.</strong> Uma mensagem, um consumidor. Absorve picos e garante que nada se perca (buffer).
      </FeatureCard>
      <FeatureCard icon={Bell} title="Amazon SNS" accent="sky">
        <strong className="text-foreground">Pub/Sub.</strong> Uma mensagem, muitos assinantes (fan-out). Notificações por e-mail, SMS, HTTP.
      </FeatureCard>
      <FeatureCard icon={Network} title="Amazon EventBridge" accent="teal">
        <strong className="text-foreground">Barramento de eventos.</strong> Roteia eventos por regras/conteúdo. Integra SaaS e seus próprios serviços.
      </FeatureCard>
    </div>
    <div className="mt-6 rounded-xl border border-aws-orange/30 bg-aws-orange/10 p-4 text-center text-sm">
      <MessageSquare className="mr-2 inline h-4 w-4 text-aws-orange" />
      Analogia: <strong className="text-foreground">SQS</strong> é a fila do banco (um caixa por vez) ·
      <strong className="text-foreground"> SNS</strong> é o alto-falante (todo mundo ouve) ·
      <strong className="text-foreground"> EventBridge</strong> é o classificador de correspondência (entrega para quem interessa).
    </div>
  </Slide>
);

/* =============================================================
   16 — ORQUESTRAÇÃO: STEP FUNCTIONS
============================================================= */
const Orchestration = () => (
  <Slide
    eyebrow="Bloco 03 · A stack"
    title="Orquestração: quando o processo tem várias etapas"
    subtitle="AWS Step Functions coordena funções em um fluxo de trabalho visual"
  >
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <Card className="bg-secondary/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <GitBranch className="h-5 w-5 text-aws-sky" /> AWS Step Functions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>• Máquina de estados visual: sequência, paralelo, condições, retry</p>
          <p>• Ótimo para processos longos (pedido → pagamento → envio)</p>
          <p>• Você vê cada execução passo a passo — ótimo para depurar</p>
          <p>• Tratamento de erro e re-tentativas declarativos</p>
        </CardContent>
      </Card>
      <Card className="bg-secondary/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Workflow className="h-5 w-5 text-aws-teal" /> Lambda Durable Functions (novo)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>• Fluxo multi-step <strong className="text-foreground">dentro do código</strong> da função</p>
          <p>• Checkpoints + replay, execução de até 1 ano</p>
          <p>• Bom quando o fluxo é mais "código" que "diagrama"</p>
          <p>• Step Functions ainda vence em visualização e paralelismo real</p>
        </CardContent>
      </Card>
    </div>
    <p className="mt-4 text-center text-xs text-muted-foreground">
      Regra prática: 1-2 passos? Use Lambda direto. Fluxo com várias etapas e estados? Pense em orquestração.
    </p>
  </Slide>
);

/* =============================================================
   17 — O ECOSSISTEMA COMPLETO
============================================================= */
const Ecosystem = () => {
  const groups = [
    { title: "Computação", color: "text-aws-orange", items: ["Lambda", "Fargate", "Lambda Managed Instances"] },
    { title: "APIs & Frontend", color: "text-aws-sky", items: ["API Gateway", "AppSync (GraphQL)", "CloudFront", "S3 (site estático)"] },
    { title: "Dados", color: "text-aws-teal", items: ["DynamoDB", "Aurora Serverless v2", "Aurora DSQL", "S3"] },
    { title: "Integração", color: "text-violet-300", items: ["SQS", "SNS", "EventBridge", "Step Functions"] },
    { title: "Identidade & Segurança", color: "text-amber-300", items: ["Cognito", "IAM", "Secrets Manager"] },
    { title: "Observabilidade", color: "text-rose-300", items: ["CloudWatch", "X-Ray", "CloudWatch Logs"] },
  ];
  return (
    <Slide
      eyebrow="Bloco 03 · A stack"
      title="O ecossistema serverless da AWS"
      subtitle="Lambda raramente vem sozinha — ela orquestra serviços gerenciados"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {groups.map((g, i) => (
          <Card key={i} className="bg-secondary/30">
            <CardContent className="p-4">
              <div className={`mb-2 text-sm font-bold ${g.color}`}>{g.title}</div>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((it) => (
                  <Badge key={it} variant="secondary" className="text-xs">{it}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Slide>
  );
};

/* =============================================================
   17b — PANORAMA: O TAMANHO DO ECOSSISTEMA SERVERLESS
============================================================= */
const Panorama = () => {
  const groups = [
    {
      title: "Computação",
      accent: "from-aws-orange/15 border-aws-orange/30",
      icon: "text-aws-orange bg-aws-orange/15",
      services: [
        { n: "Lambda", i: Zap },
        { n: "Fargate", i: Container },
        { n: "App Runner", i: Rocket },
        { n: "Lambda Managed Instances", i: Cpu },
        { n: "Batch (Fargate)", i: Boxes },
      ],
    },
    {
      title: "Integração & APIs",
      accent: "from-aws-sky/15 border-aws-sky/30",
      icon: "text-aws-sky bg-aws-sky/15",
      services: [
        { n: "API Gateway", i: Globe },
        { n: "AppSync", i: Network },
        { n: "Step Functions", i: GitBranch },
        { n: "EventBridge", i: Network },
        { n: "SQS", i: Inbox },
        { n: "SNS", i: Bell },
      ],
    },
    {
      title: "Bancos & Armazenamento",
      accent: "from-aws-teal/15 border-aws-teal/30",
      icon: "text-aws-teal bg-aws-teal/15",
      services: [
        { n: "DynamoDB", i: Database },
        { n: "Aurora Serverless v2", i: Database },
        { n: "Aurora DSQL", i: Database },
        { n: "Amazon S3", i: HardDrive },
        { n: "ElastiCache Serverless", i: Activity },
        { n: "Redshift Serverless", i: Database },
        { n: "OpenSearch Serverless", i: Search },
        { n: "Keyspaces", i: Database },
      ],
    },
    {
      title: "Analytics & Streaming",
      accent: "from-violet-500/15 border-violet-500/30",
      icon: "text-violet-300 bg-violet-500/15",
      services: [
        { n: "Athena", i: Search },
        { n: "Glue", i: Workflow },
        { n: "EMR Serverless", i: Boxes },
        { n: "MSK Serverless", i: Activity },
        { n: "Kinesis (on-demand)", i: Activity },
        { n: "Data Firehose", i: Activity },
        { n: "QuickSight", i: TrendingUp },
      ],
    },
    {
      title: "IA / ML",
      accent: "from-amber-500/15 border-amber-500/30",
      icon: "text-amber-300 bg-amber-500/15",
      services: [
        { n: "Bedrock", i: Sparkles },
        { n: "SageMaker Serverless", i: Brain },
        { n: "Comprehend", i: MessageSquare },
        { n: "Rekognition", i: Eye },
        { n: "Textract", i: FileText },
      ],
    },
    {
      title: "Frontend, Segurança & DevOps",
      accent: "from-rose-500/15 border-rose-500/30",
      icon: "text-rose-300 bg-rose-500/15",
      services: [
        { n: "CloudFront", i: Globe },
        { n: "Lambda@Edge", i: Zap },
        { n: "Amplify Hosting", i: Rocket },
        { n: "Cognito", i: Lock },
        { n: "Secrets Manager", i: Key },
        { n: "SES", i: Mail },
        { n: "CloudWatch", i: Gauge },
        { n: "X-Ray", i: Activity },
      ],
    },
  ];

  return (
    <Slide
      eyebrow="Bloco 03 · A stack"
      title="O tamanho do universo serverless da AWS"
      subtitle="Não é só Lambda — são dezenas de serviços que escalam (e cobram) sob demanda"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {groups.map((g, i) => (
          <div
            key={i}
            className={`rounded-xl border bg-gradient-to-br to-transparent p-3 ${g.accent}`}
          >
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-foreground/90">
              {g.title}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {g.services.map((s) => (
                <div
                  key={s.n}
                  className="flex items-center gap-1.5 rounded-lg border border-border bg-background/40 px-2 py-1"
                >
                  <span className={`flex h-5 w-5 items-center justify-center rounded ${g.icon}`}>
                    <s.i className="h-3 w-3" />
                  </span>
                  <span className="text-[11px] leading-none text-muted-foreground">{s.n}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-center text-xs text-muted-foreground">
        <Badge variant="warning" className="px-3 py-1 text-sm">40+ serviços serverless — e crescendo</Badge>
        <span>
          Os 2 pilares de <strong className="text-foreground">computação</strong>:
          <strong className="text-aws-orange"> Lambda</strong> (funções / eventos) e
          <strong className="text-aws-orange"> Fargate</strong> (containers sem gerenciar servidores).
        </span>
      </div>
    </Slide>
  );
};

/* =============================================================
   18 — ARQUITETURA DE REFERÊNCIA (A DEMO)
============================================================= */
const Architecture = () => {
  const flow = [
    { t: "Usuário / Browser", d: "Frontend (HTML/JS)", icon: Users, accent: "violet" as const },
    { t: "API Gateway", d: "HTTP API · rotas /recados", icon: Globe, accent: "sky" as const },
    { t: "AWS Lambda", d: "Lógica: criar/listar recados", icon: Zap, accent: "orange" as const },
    { t: "DynamoDB", d: "Tabela de recados", icon: Database, accent: "teal" as const },
  ];
  return (
    <Slide
      eyebrow="Bloco 04 · Arquitetura"
      title="Arquitetura de referência: API web 100% serverless"
      subtitle="É exatamente isso que vamos construir e implantar ao vivo na demo"
    >
      <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
        {flow.map((f, i) => (
          <div key={i} className="flex flex-1 items-center gap-3">
            <FeatureCard icon={f.icon} title={f.t} accent={f.accent} className="flex-1">
              {f.d}
            </FeatureCard>
            {i < flow.length - 1 && (
              <ArrowRight className="hidden h-6 w-6 shrink-0 text-aws-orange md:block" />
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-border bg-secondary/30 p-3 text-center text-sm">
          <strong className="text-foreground">Sem servidores</strong> para gerenciar
        </div>
        <div className="rounded-lg border border-border bg-secondary/30 p-3 text-center text-sm">
          Escala de <strong className="text-foreground">0 a milhões</strong> sozinho
        </div>
        <div className="rounded-lg border border-border bg-secondary/30 p-3 text-center text-sm">
          Quase tudo cabe no <strong className="text-foreground">free tier</strong>
        </div>
      </div>
    </Slide>
  );
};

/* =============================================================
   19 — PADRÕES EVENT-DRIVEN
============================================================= */
const Patterns = () => (
  <Slide
    eyebrow="Bloco 04 · Arquitetura"
    title="Padrões serverless que você vai reencontrar sempre"
    subtitle="Receitas prontas para problemas comuns"
  >
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <FeatureCard icon={Globe} title="API REST/HTTP" accent="sky">
        API Gateway → Lambda → DynamoDB. O CRUD clássico (nossa demo).
      </FeatureCard>
      <FeatureCard icon={Inbox} title="Fila para absorver picos" accent="orange">
        API → SQS → Lambda. Desacopla e protege o processamento de rajadas.
      </FeatureCard>
      <FeatureCard icon={Bell} title="Fan-out (1 → N)" accent="teal">
        SNS/EventBridge → várias Lambdas. Um evento dispara vários processamentos.
      </FeatureCard>
      <FeatureCard icon={HardDrive} title="Processamento de arquivo" accent="violet">
        Upload no S3 → Lambda → gera thumbnail / processa dados / indexa.
      </FeatureCard>
    </div>
  </Slide>
);

/* =============================================================
   20 — VANTAGENS
============================================================= */
const Advantages = () => (
  <Slide
    eyebrow="Bloco 05 · Trade-offs"
    title="Por que serverless é chamado de 'futuro da arquitetura'"
    subtitle="Os ganhos que fazem times migrarem"
  >
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <FeatureCard icon={Rocket} title="Velocidade (time-to-market)" accent="orange">
        Menos infraestrutura para montar = você entrega features muito mais rápido.
      </FeatureCard>
      <FeatureCard icon={Wallet} title="Custo proporcional ao uso" accent="teal">
        Projetos novos e cargas variáveis pagam pouco. Sem uso, não paga.
      </FeatureCard>
      <FeatureCard icon={TrendingUp} title="Escala sem dor de cabeça" accent="sky">
        A AWS escala por você — do primeiro usuário ao viral, sem reescrever nada.
      </FeatureCard>
      <FeatureCard icon={ShieldCheck} title="Menos operação, mais foco" accent="violet">
        Sem patch de SO, sem dimensionar cluster. Time pequeno entrega como time grande.
      </FeatureCard>
    </div>
  </Slide>
);

/* =============================================================
   21 — QUANDO NÃO USAR / DESAFIOS
============================================================= */
const WhenNot = () => (
  <Slide
    eyebrow="Bloco 05 · Trade-offs"
    title="Serverless não é bala de prata — conheça os trade-offs"
    subtitle="Maturidade técnica é saber quando NÃO usar uma ferramenta"
  >
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <FeatureCard icon={Timer} title="Cold start" accent="rose">
        Latência inicial pode incomodar APIs ultra-sensíveis. Mitigável com SnapStart / Provisioned Concurrency.
      </FeatureCard>
      <FeatureCard icon={Gauge} title="Limites de execução" accent="amber">
        15 min por invocação. Cargas muito longas/pesadas podem pedir containers ou EC2.
      </FeatureCard>
      <FeatureCard icon={Lock} title="Vendor lock-in" accent="violet">
        Você se acopla aos serviços da AWS. Boas abstrações reduzem, mas não eliminam.
      </FeatureCard>
      <FeatureCard icon={Activity} title="Observabilidade distribuída" accent="sky">
        Muitas funções = muitos pontos. Exige bons logs, tracing (X-Ray) e métricas desde o início.
      </FeatureCard>
    </div>
    <p className="mt-4 text-center text-sm text-muted-foreground">
      Cargas <strong className="text-foreground">constantes e previsíveis</strong> 24/7 e altíssimas podem sair mais barato em containers/EC2 — sempre faça as contas.
    </p>
  </Slide>
);

/* =============================================================
   22 — CUSTO
============================================================= */
const Cost = () => (
  <Slide
    eyebrow="Bloco 05 · Trade-offs"
    title="O modelo de custo: pague pelo que usar"
    subtitle="O grande atrativo — especialmente para quem está começando"
  >
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <Card className="border-aws-teal/30 bg-aws-teal/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <DollarSign className="h-5 w-5 text-aws-teal" /> Free tier generoso (sempre grátis)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>• <strong className="text-foreground">Lambda:</strong> 1 milhão de requisições/mês grátis</p>
          <p>• <strong className="text-foreground">DynamoDB:</strong> 25 GB de armazenamento grátis</p>
          <p>• <strong className="text-foreground">API Gateway:</strong> 1 milhão de chamadas/mês (12 meses)</p>
          <p className="text-foreground">Dá para rodar projeto de portfólio com custo ~R$ 0.</p>
        </CardContent>
      </Card>
      <Card className="bg-secondary/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Wallet className="h-5 w-5 text-aws-orange" /> Como a Lambda cobra
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>Custo ≈ <strong className="text-foreground">nº de requisições</strong> + <strong className="text-foreground">tempo (ms) × memória</strong>.</p>
          <p>Menos memória e código mais rápido = mais barato.</p>
          <p>Graviton (ARM) reduz o preço em ~20%.</p>
          <p className="text-foreground">Sem requisições no mês? Fatura zero nesse serviço.</p>
        </CardContent>
      </Card>
    </div>
    <p className="mt-4 text-center text-xs text-muted-foreground">
      ⚠️ Sempre confira a calculadora oficial de preços da AWS para estimativas reais — valores mudam por região.
    </p>
  </Slide>
);

/* =============================================================
   23 — A DEMO
============================================================= */
const Demo = () => (
  <Slide
    eyebrow="Bloco 06 · Hands-on"
    title="Hora da prática: Mural de Recados Serverless"
    subtitle="Vamos implantar uma API real com Infraestrutura como Código (AWS SAM)"
  >
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <Card className="bg-secondary/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Boxes className="h-5 w-5 text-aws-orange" /> O que vamos fazer
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>1. Ver o <strong className="text-foreground">template.yaml</strong> (SAM): Lambda + API + DynamoDB</p>
          <p>2. <code className="rounded bg-background px-1.5 py-0.5 text-aws-teal">sam build</code> e <code className="rounded bg-background px-1.5 py-0.5 text-aws-teal">sam deploy</code></p>
          <p>3. Testar a API (criar e listar recados)</p>
          <p>4. Abrir o frontend e ver tudo funcionando</p>
          <p>5. Ver logs no CloudWatch</p>
        </CardContent>
      </Card>
      <Card className="bg-secondary/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Code2 className="h-5 w-5 text-aws-sky" /> Por que IaC (SAM)?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>• Toda a infra descrita em <strong className="text-foreground">um arquivo versionável</strong></p>
          <p>• Reproduzível: mesmo ambiente em dev, teste e prod</p>
          <p>• <code className="rounded bg-background px-1.5 py-0.5 text-aws-teal">sam delete</code> remove tudo — sem deixar custo esquecido</p>
          <p>• É o jeito profissional de trabalhar com serverless</p>
        </CardContent>
      </Card>
    </div>
    <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm">
      <Badge variant="info">API Gateway</Badge>
      <ArrowRight className="h-4 w-4 text-aws-orange" />
      <Badge variant="warning">Lambda (Node.js)</Badge>
      <ArrowRight className="h-4 w-4 text-aws-orange" />
      <Badge variant="success">DynamoDB</Badge>
    </div>
  </Slide>
);

/* =============================================================
   24 — ROADMAP DE ESTUDOS
============================================================= */
const Roadmap = () => (
  <Slide
    eyebrow="Bloco 06 · Próximos passos"
    title="Seu roadmap para dominar serverless"
    subtitle="Um caminho prático para quem está começando ou em transição"
  >
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <FeatureCard icon={BookOpen} title="1. Fundamentos" accent="orange">
        Conta AWS + free tier · IAM básico · console. Crie sua 1ª Lambda pelo console.
      </FeatureCard>
      <FeatureCard icon={Code2} title="2. Mão na massa" accent="sky">
        AWS SAM ou Serverless Framework · API + Lambda + DynamoDB · CloudWatch Logs.
      </FeatureCard>
      <FeatureCard icon={Rocket} title="3. Aprofundar" accent="teal">
        Event-driven (SQS/SNS/EventBridge) · Step Functions · CI/CD · observabilidade.
      </FeatureCard>
    </div>
    <div className="mt-5 rounded-xl border border-border bg-secondary/30 p-4">
      <div className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">Certificações que ajudam</div>
      <div className="flex flex-wrap gap-2 text-sm">
        <Badge variant="warning">AWS Cloud Practitioner (CLF-C02)</Badge>
        <Badge variant="info">AWS Developer Associate (DVA-C02)</Badge>
        <Badge variant="success">AWS Solutions Architect Associate (SAA-C03)</Badge>
      </div>
    </div>
  </Slide>
);

/* =============================================================
   25 — RECAP
============================================================= */
const Recap = () => (
  <Slide
    eyebrow="Encerramento"
    title="O que levamos hoje"
    subtitle="Os 6 pontos que valem fixar"
  >
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {[
        { icon: Zap, t: "Serverless = foco no código", d: "Os servidores existem, mas a AWS cuida deles." },
        { icon: Workflow, t: "Pense em eventos", d: "Funções pequenas reagindo a gatilhos, desacopladas." },
        { icon: Boxes, t: "É um ecossistema", d: "Lambda + API Gateway + DynamoDB + integração." },
        { icon: DollarSign, t: "Pague pelo uso", d: "Escala a zero e free tier generoso para começar." },
        { icon: AlertTriangle, t: "Conheça os trade-offs", d: "Cold start, limites, lock-in, observabilidade." },
        { icon: Rocket, t: "Aprende fazendo", d: "Suba a demo, quebre, conserte, repita." },
      ].map((it, i) => (
        <Card key={i} className="bg-secondary/30">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-aws-orange/20 text-aws-orange">
              <it.icon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-foreground">{it.t}</div>
              <div className="text-xs text-muted-foreground">{it.d}</div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
    <Separator className="my-5" />
    <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
      <Users className="h-5 w-5" />
      <ArrowRight className="h-5 w-5 text-aws-orange" />
      <span>Hora das suas perguntas — manda no chat!</span>
    </div>
  </Slide>
);

/* =============================================================
   26 — OBRIGADO
============================================================= */
const ThankYou = () => (
  <Slide variant="cover" align="center">
    <div className="flex h-full flex-col items-center justify-center gap-8 text-center">
      <Sparkles className="h-12 w-12 text-aws-orange" />
      <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
        <span className="gradient-text">Obrigado!</span>
      </h1>
      <p className="max-w-xl text-lg text-muted-foreground">
        O futuro da arquitetura é <strong className="text-foreground">menos infraestrutura e mais ideias</strong>.
        Pegue a demo, faça deploy e construa algo seu.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground">
        <Badge variant="warning">#DIOMentoria</Badge>
        <Badge variant="info">#AWS</Badge>
        <Badge variant="success">#Serverless</Badge>
        <Badge variant="secondary">#Lambda</Badge>
      </div>
    </div>
  </Slide>
);

/* =============================================================
   EXPORTS
============================================================= */
export const slides: React.ReactNode[] = [
  <Cover key="01" />,
  <Welcome key="02" />,
  <Agenda key="03" />,
  <Evolution key="04" />,
  <WhatIs key="05" />,
  <Pillars key="06" />,
  <MindsetShift key="07" />,
  <LambdaOverview key="08" />,
  <LambdaLimits key="09" />,
  <LambdaTriggers key="10" />,
  <LambdaNews key="11" />,
  <ApiGateway key="12" />,
  <DynamoDB key="13" />,
  <Databases key="14" />,
  <Messaging key="15" />,
  <Orchestration key="16" />,
  <Ecosystem key="17" />,
  <Panorama key="17b" />,
  <Architecture key="18" />,
  <Patterns key="19" />,
  <Advantages key="20" />,
  <WhenNot key="21" />,
  <Cost key="22" />,
  <Demo key="23" />,
  <Roadmap key="24" />,
  <Recap key="25" />,
  <ThankYou key="26" />,
];

export const slideTitles: string[] = [
  "Capa",
  "Boas-vindas e objetivos",
  "Agenda",
  "Evolução: do servidor ao serverless",
  "O que é Serverless",
  "Os 4 pilares do serverless",
  "Monolito vs event-driven",
  "AWS Lambda — visão geral",
  "Lambda — limites e cold start",
  "Lambda — gatilhos / eventos",
  "Novidades Lambda 2025/2026",
  "Amazon API Gateway",
  "Amazon DynamoDB",
  "Bancos serverless — qual escolher",
  "Mensageria & eventos (SQS/SNS/EventBridge)",
  "Orquestração (Step Functions)",
  "O ecossistema serverless",
  "Panorama: 40+ serviços serverless",
  "Arquitetura de referência (a demo)",
  "Padrões event-driven",
  "Vantagens do serverless",
  "Quando NÃO usar / trade-offs",
  "Modelo de custo",
  "A demo — Mural de Recados",
  "Roadmap de estudos",
  "Recap",
  "Obrigado",
];
