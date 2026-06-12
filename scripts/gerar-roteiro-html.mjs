// Gera um HTML local, self-contained, a partir de ROTEIRO.md e GANHOS.md.
// Uso: node scripts/gerar-roteiro-html.mjs
// Requer 'marked' (instalado via npx pelo script de shell que o invoca).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

marked.setOptions({ gfm: true, breaks: false });

function slugify(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60);
}

// Converte um .md em { html, toc } adicionando ids às h2/h3.
function render(mdPath, prefix) {
  const md = readFileSync(mdPath, "utf8");
  let html = marked.parse(md);
  const toc = [];
  html = html.replace(/<(h[23])>([\s\S]*?)<\/\1>/g, (_m, tag, inner) => {
    const text = inner.replace(/<[^>]+>/g, "").trim();
    const id = `${prefix}-${slugify(text)}`;
    toc.push({ level: tag === "h2" ? 2 : 3, text, id });
    return `<${tag} id="${id}">${inner}</${tag}>`;
  });
  return { html, toc };
}

const roteiro = render(join(root, "ROTEIRO.md"), "rot");
const ganhos = render(join(root, "GANHOS.md"), "gan");

function tocHtml(items, only2 = true) {
  return items
    .filter((i) => (only2 ? i.level === 2 : true))
    .map((i) => `<a href="#${i.id}" class="toc-link">${i.text}</a>`)
    .join("");
}

const page = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Roteiro & Ganhos · Mentoria Serverless DIO</title>
<style>
  :root{
    --bg:#0f1b2d; --panel:#16243a; --panel2:#0d1726; --border:#24364f;
    --orange:#ff9900; --sky:#1e88ff; --teal:#00c2a8;
    --text:#f1f5fb; --muted:#9fb0c7;
  }
  *{box-sizing:border-box}
  html{scroll-behavior:smooth}
  body{
    margin:0; color:var(--text);
    font-family:"Inter",system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
    background:
      radial-gradient(1100px 600px at 8% -8%, rgba(255,153,0,.12), transparent 60%),
      radial-gradient(900px 520px at 108% 6%, rgba(30,136,255,.12), transparent 60%),
      var(--bg);
    line-height:1.6;
  }
  a{color:var(--sky); text-decoration:none}
  a:hover{text-decoration:underline}
  .layout{display:grid; grid-template-columns:300px 1fr; gap:0; max-width:1280px; margin:0 auto}
  /* Sidebar */
  aside{
    position:sticky; top:0; align-self:start; height:100vh; overflow:auto;
    padding:24px 16px; border-right:1px solid var(--border);
    background:rgba(13,23,38,.5); backdrop-filter:blur(6px);
  }
  .brand{font-weight:800; font-size:1.05rem; margin-bottom:2px;
    background:linear-gradient(120deg,#ff9900,#1e88ff 70%,#00c2a8);
    -webkit-background-clip:text; background-clip:text; color:transparent}
  .brand-sub{color:var(--muted); font-size:.78rem; margin-bottom:18px}
  .tabs{display:flex; gap:6px; margin-bottom:16px}
  .tab{flex:1; text-align:center; padding:8px 10px; border-radius:10px; cursor:pointer;
    border:1px solid var(--border); background:var(--panel2); color:var(--muted);
    font-size:.82rem; font-weight:600; user-select:none}
  .tab.active{background:var(--orange); color:#15202e; border-color:transparent}
  .toc-group-title{font-size:.7rem; text-transform:uppercase; letter-spacing:.08em;
    color:var(--muted); margin:14px 0 6px}
  .toc-link{display:block; padding:5px 10px; border-radius:8px; color:var(--muted);
    font-size:.82rem; border-left:2px solid transparent}
  .toc-link:hover{background:var(--panel2); color:var(--text); text-decoration:none}
  .toc-link.active{color:var(--text); border-left-color:var(--orange); background:var(--panel2)}
  /* Content */
  main{padding:34px 40px 120px; min-width:0}
  .doc{display:none}
  .doc.active{display:block; animation:fade .3s ease}
  @keyframes fade{from{opacity:0; transform:translateY(6px)}to{opacity:1; transform:none}}
  h1{font-size:2rem; line-height:1.2; margin:.2em 0 .4em}
  h1:first-child{margin-top:0}
  h2{font-size:1.4rem; margin:1.6em 0 .5em; padding-top:8px; border-top:1px solid var(--border);
    color:var(--text)}
  h3{font-size:1.1rem; margin:1.2em 0 .4em; color:var(--orange)}
  p,li{color:#d7e0ee}
  strong{color:#fff}
  code{font-family:"JetBrains Mono",ui-monospace,SFMono-Regular,monospace;
    background:var(--panel2); padding:2px 6px; border-radius:6px; color:var(--teal); font-size:.88em}
  pre{background:var(--panel2); border:1px solid var(--border); border-radius:12px;
    padding:14px 16px; overflow:auto}
  pre code{background:none; padding:0; color:#cfe3ff}
  blockquote{margin:1em 0; padding:10px 16px; border-left:3px solid var(--orange);
    background:rgba(255,153,0,.07); border-radius:0 10px 10px 0; color:#e7eef9}
  blockquote p{margin:.4em 0}
  hr{border:none; border-top:1px solid var(--border); margin:1.8em 0}
  table{width:100%; border-collapse:collapse; margin:1em 0; font-size:.9rem;
    border:1px solid var(--border); border-radius:10px; overflow:hidden}
  th,td{padding:9px 12px; text-align:left; border-bottom:1px solid var(--border); vertical-align:top}
  thead th{background:rgba(30,136,255,.12); color:#fff; font-weight:700}
  tbody tr:nth-child(even){background:rgba(255,255,255,.02)}
  ul,ol{padding-left:1.3em}
  li{margin:.2em 0}
  .topbar{display:flex; justify-content:space-between; align-items:center; margin-bottom:18px;
    color:var(--muted); font-size:.82rem}
  .btn{border:1px solid var(--border); background:var(--panel2); color:var(--text);
    padding:7px 12px; border-radius:9px; cursor:pointer; font-size:.8rem}
  .btn:hover{border-color:var(--orange)}
  @media (max-width:880px){
    .layout{grid-template-columns:1fr}
    aside{position:static; height:auto; border-right:none; border-bottom:1px solid var(--border)}
    main{padding:24px 18px 80px}
  }
  @media print{
    aside,.topbar{display:none}
    .layout{display:block}
    .doc{display:block !important}
    body{background:#fff; color:#111}
    p,li,strong,h1,h2,h3{color:#111}
    h3{color:#a85b00}
    a{color:#0b5}
  }
</style>
</head>
<body>
<div class="layout">
  <aside>
    <div class="brand">Mentoria Serverless · DIO</div>
    <div class="brand-sub">Roteiro do instrutor &amp; Ganhos</div>
    <div class="tabs">
      <div class="tab active" data-doc="roteiro">🎤 Roteiro</div>
      <div class="tab" data-doc="ganhos">🎯 Ganhos</div>
    </div>
    <nav id="toc-roteiro">
      <div class="toc-group-title">Seções do roteiro</div>
      ${tocHtml(roteiro.toc)}
    </nav>
    <nav id="toc-ganhos" style="display:none">
      <div class="toc-group-title">Seções dos ganhos</div>
      ${tocHtml(ganhos.toc)}
    </nav>
  </aside>
  <main>
    <div class="topbar">
      <span>Gerado a partir de ROTEIRO.md e GANHOS.md · uso offline</span>
      <button class="btn" onclick="window.print()">🖨️ Imprimir / PDF</button>
    </div>
    <article class="doc active" id="doc-roteiro">${roteiro.html}</article>
    <article class="doc" id="doc-ganhos">${ganhos.html}</article>
  </main>
</div>
<script>
  const tabs=document.querySelectorAll(".tab");
  function show(doc){
    tabs.forEach(t=>t.classList.toggle("active",t.dataset.doc===doc));
    document.getElementById("doc-roteiro").classList.toggle("active",doc==="roteiro");
    document.getElementById("doc-ganhos").classList.toggle("active",doc==="ganhos");
    document.getElementById("toc-roteiro").style.display=doc==="roteiro"?"block":"none";
    document.getElementById("toc-ganhos").style.display=doc==="ganhos"?"block":"none";
    window.scrollTo({top:0});
  }
  tabs.forEach(t=>t.addEventListener("click",()=>show(t.dataset.doc)));
  // Ao clicar num link da TOC, garante que o doc certo esteja visível
  document.querySelectorAll(".toc-link").forEach(a=>{
    a.addEventListener("click",()=>{
      const inGanhos=a.getAttribute("href").startsWith("#gan-");
      show(inGanhos?"ganhos":"roteiro");
    });
  });
</script>
</body>
</html>`;

const outDir = join(root, "docs");
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "roteiro.html");
writeFileSync(outFile, page, "utf8");
console.log("OK ->", outFile);
