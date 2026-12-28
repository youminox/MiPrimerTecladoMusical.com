#!/usr/bin/env node
/**
 * Deep SEO & Anti-Cannibalization Audit for data/seo-plan.json (MiPrimerTecladoMusical.com)
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];

const EXPECTED_TOTAL = 300;
const EXPECTED_TX = 150;
const EXPECTED_INFO = 150;
const EXPECTED_IMAGES = 20;
const EXPECTED_DAY1 = 60;
const EXPECTED_VAULT = 240;

if (plan.length !== EXPECTED_TOTAL) {
  errors.push(`Total entries must be ${EXPECTED_TOTAL}, found ${plan.length}`);
}

const tx = plan.filter((p) => p.type === "transactional");
const info = plan.filter((p) => p.type === "informational");
if (tx.length !== EXPECTED_TX) errors.push(`Expected ${EXPECTED_TX} transactional, found ${tx.length}`);
if (info.length !== EXPECTED_INFO) errors.push(`Expected ${EXPECTED_INFO} informational, found ${info.length}`);

// Subtypes check
const subtypeCounts = {};
for (const item of tx) {
  if (!["single-product", "brand", "product-type", "top-ranking", "vs-comparison"].includes(item.transactionalSubtype)) {
    errors.push(`Invalid transactionalSubtype on ${item.slug}: ${item.transactionalSubtype}`);
  }
  subtypeCounts[item.transactionalSubtype] = (subtypeCounts[item.transactionalSubtype] || 0) + 1;
  if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length === 0) {
    errors.push(`Missing amazonBrandsModels on transactional ${item.slug}`);
  }
}

const expectedSubtypes = {
  "single-product": 65,
  "top-ranking": 14,
  brand: 16,
  "product-type": 30,
  "vs-comparison": 25,
};
for (const [k, v] of Object.entries(expectedSubtypes)) {
  if ((subtypeCounts[k] || 0) !== v) {
    errors.push(`Subtype ${k}: expected ${v}, found ${subtypeCounts[k] || 0}`);
  }
}

// Images check
const imgItems = plan.filter((p) => p.requiresImage);
if (imgItems.length !== EXPECTED_IMAGES) {
  errors.push(`Expected exactly ${EXPECTED_IMAGES} requiresImage items, found ${imgItems.length}`);
}
for (const it of imgItems) {
  if (it.type !== "transactional") errors.push(`Informational item marked requiresImage: ${it.slug}`);
  if (it.seoStatus !== "indexed") errors.push(`requiresImage item not Day-1 indexed: ${it.slug}`);
  if (!it.uniqueVisualBrief) errors.push(`Missing uniqueVisualBrief on ${it.slug}`);
}

// Day-1 & Vault distribution check
const day1 = plan.filter((p) => p.seoStatus === "indexed");
const vault = plan.filter((p) => p.seoStatus === "vault");
if (day1.length !== EXPECTED_DAY1) errors.push(`Expected ${EXPECTED_DAY1} Day-1 indexed, found ${day1.length}`);
if (vault.length !== EXPECTED_VAULT) errors.push(`Expected ${EXPECTED_VAULT} vault, found ${vault.length}`);

const day1ByCluster = {};
for (const it of day1) {
  day1ByCluster[it.cluster] = (day1ByCluster[it.cluster] || 0) + 1;
}
if (Object.keys(day1ByCluster).length !== 7) {
  errors.push(`Expected 7 clusters in Day-1 wave, found ${Object.keys(day1ByCluster).length}`);
}
for (const [c, cnt] of Object.entries(day1ByCluster)) {
  if (cnt < 5) errors.push(`Cluster ${c} has only ${cnt} Day-1 articles (expected >= 5)`);
}

// Vault daily cap & cluster anti-collision check
const vaultByDate = new Map();
for (const it of vault) {
  if (!vaultByDate.has(it.releaseAt)) vaultByDate.set(it.releaseAt, []);
  vaultByDate.get(it.releaseAt).push(it);
}
if (vaultByDate.size !== 120) {
  errors.push(`Expected 120 vault days, found ${vaultByDate.size}`);
}
for (const [date, items] of vaultByDate.entries()) {
  if (items.length !== 2) errors.push(`Vault date ${date} has ${items.length} items (expected 2)`);
  if (items.length === 2 && items[0].cluster === items[1].cluster) {
    errors.push(`Vault date ${date} releases 2 items in same cluster (${items[0].cluster})`);
  }
}

// Uniqueness & chronological link safety check
const slugs = new Set();
const titles = new Set();
const metas = new Set();
const keywords = new Set();
const bySlug = new Map(plan.map((p) => [p.slug, p]));

for (const it of plan) {
  if (!/^[a-z0-9-]+$/.test(it.slug)) errors.push(`Dirty slug: ${it.slug}`);
  if (/(?:^|-)202[0-9](?:-|$)/.test(it.slug)) errors.push(`Year found in evergreen slug: ${it.slug}`);
  if (slugs.has(it.slug)) errors.push(`Duplicate slug: ${it.slug}`);
  slugs.add(it.slug);

  const t = it.title.trim().toLowerCase();
  if (titles.has(t)) errors.push(`Duplicate title: ${it.title}`);
  titles.add(t);

  const m = it.metaDescription.trim().toLowerCase();
  if (metas.has(m)) errors.push(`Duplicate metaDescription on ${it.slug}`);
  metas.add(m);

  const k = it.primaryKeyword.trim().toLowerCase();
  if (keywords.has(k)) errors.push(`Duplicate primaryKeyword: ${it.primaryKeyword}`);
  keywords.add(k);

  if (!Array.isArray(it.relatedClusterSlugs) || it.relatedClusterSlugs.length < 3) {
    errors.push(`Item ${it.slug} has fewer than 3 relatedClusterSlugs`);
  }

  for (const rel of it.relatedClusterSlugs || []) {
    const target = bySlug.get(rel);
    if (!target) {
      errors.push(`Broken relatedClusterSlug ${rel} in ${it.slug}`);
    } else if (target.releaseAt > it.releaseAt) {
      errors.push(
        `Chronological link violation: ${it.slug} (${it.releaseAt}) links to future vault ${rel} (${target.releaseAt})`
      );
    }
  }
}

console.log("=== SEO PLAN AUDIT (MiPrimerTecladoMusical.com) ===");
console.log(
  `Total: ${plan.length} | TX: ${tx.length} | INFO: ${info.length} | Images: ${imgItems.length}`
);
console.log(
  `Day-1 Indexed: ${day1.length} | Vault: ${vault.length} | Vault Days: ${vaultByDate.size}`
);
console.log("Subtypes:", subtypeCounts);
console.log("Day-1 by cluster:", day1ByCluster);

if (errors.length > 0) {
  console.error(`\nVALIDATION FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 30)) console.error("  -", e);
  process.exit(1);
}
console.log("SEO PLAN AUDIT PASSED (0 errors).");
