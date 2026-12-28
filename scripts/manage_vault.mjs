#!/usr/bin/env node
/**
 * Vault CLI Manager for MiPrimerTecladoMusical.com
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const todayIso = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Lima" }).format(new Date());

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const args = process.argv.slice(2);
const cmd = args[0] || "status";

if (cmd === "status") {
  const indexed = plan.filter((p) => p.seoStatus === "indexed");
  const vault = plan.filter((p) => p.seoStatus === "vault");
  const activeToday = plan.filter(
    (p) => p.seoStatus === "indexed" || (p.seoStatus === "vault" && todayIso >= p.releaseAt)
  );
  const completed = plan.filter((p) => p.status === "completed");

  const byMonth = {};
  for (const v of vault) {
    const m = v.releaseAt.slice(0, 7);
    byMonth[m] = (byMonth[m] || 0) + 1;
  }

  console.log("=== VAULT STATUS (MiPrimerTecladoMusical.com) ===");
  console.log(`Today (Lima): ${todayIso}`);
  console.log(`Total Plan: ${plan.length} | Completed on disk: ${completed.length}`);
  console.log(`Day-1 Indexed: ${indexed.length} | Vault: ${vault.length} | Active Today: ${activeToday.length}`);
  console.log("Vault schedule by month:", byMonth);
  process.exit(0);
}

if (cmd === "release") {
  const cIdx = args.indexOf("--count");
  const count = cIdx >= 0 ? Math.max(1, Number(args[cIdx + 1]) || 0) : 0;
  if (!count) {
    console.error("Usage: node scripts/manage_vault.mjs release --count N");
    process.exit(1);
  }

  const candidates = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  for (const item of candidates) {
    item.seoStatus = "indexed";
    item.releaseAt = todayIso;
    const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(artPath)) {
      const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = todayIso;
      art.publishedAt = todayIso;
      art.updatedAt = todayIso;
      fs.writeFileSync(artPath, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }

  const lines = plan.map((entry) => JSON.stringify(entry));
  fs.writeFileSync(PLAN_PATH, `[\n${lines.join(",\n")}\n]\n`, "utf8");
  console.log(`Released ${candidates.length} vault articles to active date ${todayIso}.`);
  console.log("Run `node scripts/rebuild-article-index.mjs` to refresh data/article-index.json.");
  process.exit(0);
}

console.error(`Unknown command: ${cmd}`);
process.exit(1);
