/*
  Genera el CV en PDF (español e inglés) a partir de cv.html y assets/js/data.js.

  Requisitos (una sola vez):  npm install playwright  &&  npx playwright install chromium
  Uso, desde la carpeta del repositorio:  node scripts/generar-cv.js
  Resultado: assets/cv/Diego-Onate-CV-ES.pdf y assets/cv/Diego-Onate-CV-EN.pdf
*/
const path = require("path");
const fs = require("fs");
const { pathToFileURL } = require("url");
const { chromium } = require("playwright");

(async () => {
  const root = path.resolve(__dirname, "..");
  const outDir = path.join(root, "assets", "cv");
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const lang of ["es", "en"]) {
    await page.goto(pathToFileURL(path.join(root, "cv.html")).href + "?lang=" + lang, { waitUntil: "networkidle" });
    await page.waitForSelector("html[data-ready]");
    await page.evaluate(() => document.fonts.ready);
    const file = path.join(outDir, `Diego-Onate-CV-${lang.toUpperCase()}.pdf`);
    await page.pdf({ path: file, preferCSSPageSize: true, printBackground: true });
    console.log("✓", path.relative(root, file));
  }
  await browser.close();
})();
