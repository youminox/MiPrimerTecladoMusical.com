#!/usr/bin/env node
/**
 * Technical SEO & Compliance Audit for MiPrimerTecladoMusical.com
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const errors = [];

const mustExist = [
  "public/ads.txt",
  "public/google07464c8c60a81e7a.html",
  "public/google4054fca0f0df3434.html",
  "public/google4ebece6b64e04c74.html",
  "data/seo-plan.json",
  "data/article-index.json",
  "data/used-image-prompts.json",
  "src/app/carlos-eden-lingan-borja/page.tsx",
  "src/app/mapa-del-sitio/page.tsx",
  "src/app/recomendador/page.tsx",
];

for (const rel of mustExist) {
  if (!fs.existsSync(path.join(ROOT, rel))) {
    errors.push(`Missing required file: ${rel}`);
  }
}

// Check 20 WebP images < 100 KB
const imgDir = path.join(ROOT, "public", "images", "articles");
if (fs.existsSync(imgDir)) {
  const webps = fs.readdirSync(imgDir).filter((f) => f.endsWith(".webp"));
  if (webps.length !== 20) {
    errors.push(`Expected exactly 20 WebP images, found ${webps.length}`);
  }
  for (const w of webps) {
    const size = fs.statSync(path.join(imgDir, w)).size;
    if (size >= 100 * 1024) {
      errors.push(`Image ${w} is ${(size / 1024).toFixed(1)} KB (>= 100 KB limit)`);
    }
  }
} else {
  errors.push("Missing public/images/articles directory");
}

// Check server-only in articles.ts
const articlesTs = fs.readFileSync(path.join(ROOT, "src/lib/articles.ts"), "utf8");
if (!articlesTs.includes('import "server-only"')) {
  errors.push('src/lib/articles.ts missing import "server-only"');
}

// Check Amazon tags and rel="nofollow sponsored"
const amazonTs = fs.readFileSync(path.join(ROOT, "src/lib/amazon.ts"), "utf8");
if (!amazonTs.includes("charlielingan-20") || !amazonTs.includes("charlielingan-21")) {
  errors.push("src/lib/amazon.ts missing charlielingan-20 or charlielingan-21");
}
const amazonBtn = fs.readFileSync(path.join(ROOT, "src/components/AmazonButton.tsx"), "utf8");
if (!amazonBtn.includes("nofollow sponsored")) {
  errors.push('AmazonButton.tsx missing rel="nofollow sponsored"');
}

// Check Footer exact ownership string & no external link to charlielingan.com
const footerTsx = fs.readFileSync(path.join(ROOT, "src/components/Footer.tsx"), "utf8");
if (!footerTsx.includes("Esta web es Propiedad de") || !footerTsx.includes("/carlos-eden-lingan-borja/")) {
  errors.push("Footer.tsx missing exact ownership statement or internal link");
}
if (footerTsx.includes("https://charlielingan.com")) {
  errors.push("Footer.tsx must NOT include external link to https://charlielingan.com");
}

// Check /carlos-eden-lingan-borja/ page rules
const ownerPage = fs.readFileSync(path.join(ROOT, "src/app/carlos-eden-lingan-borja/page.tsx"), "utf8");
if (!ownerPage.includes("Charlie Lingan") || !ownerPage.includes("ProfilePage") || !ownerPage.includes("https://charlielingan.com")) {
  errors.push("carlos-eden-lingan-borja/page.tsx missing required E-E-A-T / Charlie Lingan H2 / ProfilePage");
}
if (ownerPage.includes("youminox.com") || ownerPage.includes("venzzio.com") || ownerPage.includes("proflimsa.pe")) {
  errors.push("carlos-eden-lingan-borja/page.tsx must NOT link to You Minox, Venzzio or Proflimsa");
}

console.log("=== TECHNICAL SEO & COMPLIANCE AUDIT (MiPrimerTecladoMusical.com) ===");
if (errors.length > 0) {
  console.error(`FAILED (${errors.length} errors):`);
  for (const e of errors) console.error("  -", e);
  process.exit(1);
}
console.log("SITE AUDIT PASSED (0 errors).");
