#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for MiPrimerTecladoMusical.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `miprimertecladomusical-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs distinct visual specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/miprimertecladomusical-images";
const TOKEN = process.env.MPTM_IMG_TOKEN || "mptm-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level bright music room framing with soft foreground keys",
  "50mm shallow depth-of-field close-up highlighting ivory-textured weighted keys and felt",
  "three-quarter elevated editorial angle over warm oak parquet flooring",
  "45-degree diagonal tabletop flat-lay over natural walnut music desk",
  "85mm crisp detail shot focusing on tactile rotary knobs, sustain lever and brushed metal",
  "low-angle architectural living room view framing full 88-key silhouette and stand",
  "horizontal editorial lifestyle view inside a sunlit Spanish apartment study",
  "clean side-profile perspective showing ultra-slim digital piano body and pedals",
  "wide daylight home practice corner photograph with indoor greenery and sheet music",
  "dynamic angled studio shot beside closed-back headphones and braided audio cables",
];

const LIGHTINGS = [
  "soft diffused morning window daylight with gentle organic highlights",
  "warm late-afternoon golden sunlight grazing natural wood and satin black chassis",
  "crisp overcast daylight rendering true ivory white and ebony matte finishes",
  "warm architectural pendant lamp balanced with cool twilight window glow",
  "soft directional side-lighting emphasizing key texture, woodgrain and metal details",
  "bright clean Scandinavian studio daylight with zero harsh glare",
  "cozy amber desk lamp illumination in an evening home music studio",
];

const SETTINGS = [
  "sunlit Mediterranean living room with travertine walls and oak parquet",
  "minimalist Nordic home music corner with pale birch shelves and linen curtains",
  "warm walnut home production desk with compact studio monitors and plants",
  "modern Spanish apartment bedroom corner with acoustic wood slat accent wall",
  "bright family study room with wooden bookshelves and woven wool rug",
  "clean contemporary conservatory practice studio with warm plaster walls",
  "cozy dark-oak home corner with framed minimalist art and natural light",
  "tidy matte slate creator desk with laptop off-frame and coiled cables",
  "warm cream living room with indoor olive tree and soft sheer curtains",
  "refined studio space with soft charcoal acoustic panels and oak trim",
];

const PALETTES = [
  "warm ivory paper, matte ebony black, walnut wood, subtle crimson felt accent",
  "satin obsidian black, natural pale oak, linen cream, brushed silver",
  "alabaster white, soft cobalt accent, honey birch, charcoal grey",
  "deep rosewood brown, warm ochre brass, ivory white, soft beige",
  "matte graphite, warm amber tungsten, smoked walnut, crisp white",
  "warm travertine, ebony black, muted terracotta, pale sage plant",
  "brushed aluminum, matte black keys, oatmeal linen, dark espresso",
  "natural cedar, ivory keys, deep navy shadow, subtle crimson highlight",
];

function loadUsed() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsed(entries) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(entries, null, 2) + "\n", "utf8");
}

function existingWebpCount() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniqueVisualSpec(item, idx, used) {
  const usedSigs = new Set(used.map((u) => u.signature));
  for (let offset = 0; offset < 120; offset++) {
    const a = (idx + offset) % CAMERA_ANGLES.length;
    const l = (idx * 3 + offset + 1) % LIGHTINGS.length;
    const s = (idx * 5 + offset + 2) % SETTINGS.length;
    const p = (idx * 7 + offset + 3) % PALETTES.length;
    const signature = `${a}-${l}-${s}-${p}`;
    if (!usedSigs.has(signature) || offset === 119) {
      return {
        angle: CAMERA_ANGLES[a],
        lighting: LIGHTINGS[l],
        setting: SETTINGS[s],
        palette: PALETTES[p],
        signature,
      };
    }
  }
  return {
    angle: CAMERA_ANGLES[0],
    lighting: LIGHTINGS[0],
    setting: SETTINGS[0],
    palette: PALETTES[0],
    signature: `fallback-${idx}`,
  };
}

async function compressUnder100KB(rawBuffer, outPath) {
  let width = 840;
  let height = 560;
  let quality = 78;

  for (let attempt = 0; attempt < 12; attempt++) {
    const outBuf = await sharp(rawBuffer)
      .resize(width, height, { fit: "cover", position: "centre" })
      .webp({ quality, effort: 6 })
      .toBuffer();

    if (outBuf.length < MAX_BYTES) {
      fs.writeFileSync(outPath, outBuf);
      return { bytes: outBuf.length, width, height, quality };
    }

    if (quality > 42) {
      quality -= 8;
    } else {
      width = Math.round(width * 0.9);
      height = Math.round(height * 0.9);
      quality = Math.max(36, quality - 4);
    }
  }

  throw new Error(`Could not compress image under 100 KB for ${outPath}`);
}

async function generateOne(item, idx) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES) {
    console.log(`[SKIP] ${item.slug}.webp already exists (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
    return;
  }

  if (item.type !== "transactional" || !item.requiresImage) {
    throw new Error(`SAFETY BLOCK: ${item.slug} is not an approved requiresImage transactional item.`);
  }

  const currentTotal = existingWebpCount();
  if (currentTotal >= MAX_TOTAL_IMAGES) {
    throw new Error(`HARD LIMIT REACHED: ${currentTotal}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`);
  }

  const used = loadUsed();
  const spec = buildUniqueVisualSpec(item, idx, used);
  const subject = item.uniqueVisualBrief || item.title;
  const action = "authentically staged for editorial musical instrument photography";
  const prompt = `${subject}, ${action}, Camera angle: ${spec.angle}, Lighting: ${spec.lighting}, Setting: ${spec.setting}, Color palette: ${spec.palette}. No text, no labels, no logos, no watermarks.`;

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-mptm-token": TOKEN,
    },
    body: JSON.stringify({ slug: item.slug, prompt, size: "landscape" }),
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json?.ok || !json?.b64_json) {
    throw new Error(`Image API failed for ${item.slug}: ${json?.error || res.status}`);
  }

  const rawBuf = Buffer.from(json.b64_json, "base64");
  const { bytes, width, height, quality } = await compressUnder100KB(rawBuf, outPath);

  const nextUsed = used.filter((u) => u.slug !== item.slug);
  nextUsed.push({
    slug: item.slug,
    subject,
    action,
    setting: spec.setting,
    lighting: spec.lighting,
    angle: spec.angle,
    palette: spec.palette,
    signature: spec.signature,
    model: "gpt-image-2.5-flare",
    quality: "low",
    width,
    height,
    bytes,
    createdAt: new Date().toISOString(),
  });
  saveUsed(nextUsed);

  console.log(
    `[OK ${existingWebpCount()}/${MAX_TOTAL_IMAGES}] ${item.slug}.webp -> ${(bytes / 1024).toFixed(1)} KB (${width}x${height}, q=${quality})`
  );
}

async function main() {
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const required = plan.filter((p) => p.type === "transactional" && p.requiresImage);
  if (required.length > MAX_TOTAL_IMAGES) {
    throw new Error(`Plan requests ${required.length} images, exceeding MAX_TOTAL_IMAGES=${MAX_TOTAL_IMAGES}`);
  }

  const args = process.argv.slice(2);
  if (args.includes("--all-required")) {
    for (let i = 0; i < required.length; i++) {
      await generateOne(required[i], i);
    }
    console.log(`Done. Total images on disk: ${existingWebpCount()}/${MAX_TOTAL_IMAGES}`);
    return;
  }

  const slugIdx = args.indexOf("--slug");
  if (slugIdx >= 0 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const idx = required.findIndex((r) => r.slug === slug);
    if (idx < 0) throw new Error(`Slug ${slug} is not marked requiresImage: true in data/seo-plan.json`);
    await generateOne(required[idx], idx);
    return;
  }

  console.error("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
  process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
