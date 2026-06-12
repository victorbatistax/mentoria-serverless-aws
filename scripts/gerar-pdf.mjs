// Gera um PDF da apresentação capturando cada slide do deck (Vite preview).
// Usa o Google Chrome já instalado (puppeteer-core, sem baixar Chromium) + pdf-lib.
// Uso: node scripts/gerar-pdf.mjs [baseUrl]
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";
import { PDFDocument } from "pdf-lib";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const base = process.argv[2] || "http://localhost:4173/";

// Caminho do Chrome/Chromium. Configurável por env var para portabilidade.
// Defina CHROME_PATH (ou PUPPETEER_EXECUTABLE_PATH) se o seu navegador estiver em outro lugar.
const CHROME =
  process.env.CHROME_PATH ||
  process.env.PUPPETEER_EXECUTABLE_PATH ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"; // default macOS

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--force-color-profile=srgb"],
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto(base, { waitUntil: "networkidle0" });
  await page.waitForSelector(".slide-host");

  // Conta os slides pelos "bullets" da barra inferior.
  const total = await page.evaluate(
    () => document.querySelectorAll('[aria-label^="Ir para slide"]').length,
  );
  if (!total) throw new Error("Não consegui detectar a quantidade de slides.");
  console.log(`Slides detectados: ${total}`);

  const pdf = await PDFDocument.create();

  for (let i = 1; i <= total; i++) {
    await page.click(`[aria-label="Ir para slide ${i}"]`);
    await sleep(650); // espera a animação fade-in terminar
    const el = await page.$(".slide-host");
    const png = await el.screenshot({ type: "png" });
    const img = await pdf.embedPng(png);
    const pageObj = pdf.addPage([img.width, img.height]);
    pageObj.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
    process.stdout.write(`\r  capturado ${i}/${total}`);
  }
  console.log();

  pdf.setTitle("Cloud para Aplicações Serverless — Mentoria DIO");
  pdf.setSubject("O Futuro da Arquitetura de Software");
  pdf.setCreator("Mentoria DIO · gerado a partir do deck React/Vite");

  const bytes = await pdf.save();
  const outDir = join(root, "docs");
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "apresentacao-serverless.pdf");
  writeFileSync(outFile, bytes);
  console.log("OK ->", outFile, `(${(bytes.length / 1024 / 1024).toFixed(2)} MB)`);
} finally {
  await browser.close();
}
