#!/usr/bin/env node
/**
 * Rebuilds lightweight data/article-index.json from src/content/articles/*.json
 * and marks existing validated articles as status: "completed" in data/seo-plan.json.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const PUBLIC_DIR = path.join(ROOT, "public");
const MAX_IMG_BYTES = 100 * 1024;

function extractWords(a) {
  const parts = [a.title, a.directAnswer];
  if (a.comparisonTable) {
    parts.push(...(a.comparisonTable.headers || []));
    for (const r of a.comparisonTable.rows || []) parts.push(...r);
  }
  for (const p of a.products || []) {
    parts.push(p.name, p.bestFor, p.analysis, ...(p.keySpecs || []), ...(p.pros || []), ...(p.cons || []));
  }
  for (const s of a.sections || []) {
    parts.push(s.heading, ...(s.paragraphs || []), ...(s.bullets || []));
    if (s.callout) parts.push(s.callout.label, s.callout.text);
    if (s.table) {
      parts.push(...(s.table.headers || []));
      for (const r of s.table.rows || []) parts.push(...r);
    }
  }
  if (a.buyersGuide) parts.push(a.buyersGuide.heading, ...(a.buyersGuide.paragraphs || []));
  for (const f of a.faqs || []) parts.push(f.question, f.answer);
  const txt = parts.filter(Boolean).join(" ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return txt ? txt.split(" ").length : 0;
}

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const planMap = new Map(plan.map((p) => [p.slug, p]));
const files = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort()
  : [];

const indexEntries = [];
const completedSlugs = new Set();

for (const file of files) {
  const fp = path.join(ARTICLES_DIR, file);
  const art = JSON.parse(fs.readFileSync(fp, "utf8"));
  const p = planMap.get(art.slug);
  if (!p) continue;

  const words = extractWords(art);
  const minReq = p.type === "transactional" ? 1100 : 850;
  if (words >= minReq) {
    completedSlugs.add(art.slug);
  }

  let validImg = null;
  if (p.type === "transactional" && p.requiresImage) {
    const candidate = `/images/articles/${p.slug}.webp`;
    const abs = path.join(PUBLIC_DIR, candidate.replace(/^\/+/, ""));
    if (fs.existsSync(abs) && fs.statSync(abs).size < MAX_IMG_BYTES) {
      validImg = candidate;
    }
  }

  // Keep article file metadata synced with plan + real wordCount
  const readTime = `${Math.max(4, Math.ceil(words / 210))} min de lectura`;
  if (
    art.wordCount !== words ||
    art.readTime !== readTime ||
    art.seoStatus !== p.seoStatus ||
    art.releaseAt !== p.releaseAt ||
    (validImg && art.image !== validImg) ||
    (!validImg && art.image !== null)
  ) {
    art.wordCount = words;
    art.readTime = readTime;
    art.seoStatus = p.seoStatus;
    art.releaseAt = p.releaseAt;
    art.publishedAt = p.releaseAt;
    art.updatedAt = p.releaseAt;
    art.requiresImage = Boolean(validImg);
    art.image = validImg;
    art.imageWidth = validImg ? 840 : null;
    art.imageHeight = validImg ? 560 : null;
    art.imageAlt = validImg ? art.imageAlt || art.title : null;
    fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
  }

  indexEntries.push({
    slug: art.slug,
    type: art.type,
    transactionalSubtype: art.transactionalSubtype || null,
    cluster: art.cluster,
    title: art.title,
    metaDescription: art.metaDescription,
    primaryKeyword: art.primaryKeyword,
    wordCount: words,
    requiresImage: Boolean(validImg),
    image: validImg,
    imageWidth: validImg ? 840 : null,
    imageHeight: validImg ? 560 : null,
    imageAlt: validImg ? art.imageAlt || art.title : null,
    readTime,
    seoStatus: p.seoStatus,
    releaseAt: p.releaseAt,
    publishedAt: p.releaseAt,
    updatedAt: p.releaseAt,
  });
}

for (const entry of plan) {
  entry.status = completedSlugs.has(entry.slug) ? "completed" : "pending";
}

fs.writeFileSync(INDEX_PATH, JSON.stringify(indexEntries, null, 2) + "\n", "utf8");
fs.writeFileSync(PLAN_PATH, `[\n${plan.map((e) => JSON.stringify(e)).join(",\n")}\n]\n`, "utf8");

console.log(`Rebuilt article-index.json (${indexEntries.length} entries). Completed in seo-plan.json: ${completedSlugs.size}/${plan.length}`);
