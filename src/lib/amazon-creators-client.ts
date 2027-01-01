"use client";

import { AMAZON_TAG_ES } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
}

export interface AmazonBundleResult {
  live: boolean;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
  reason?: string;
}

const ASIN_RE = /^[A-Z0-9]{10}$/;
const MAX_ASINS_PER_CALL = 10;
const MAX_SEARCHES_PER_CALL = 6;
const CACHE_TTL_MS = 10 * 60 * 1000;

interface TimedEntry<T> {
  value: T;
  expiresAt: number;
}

const itemCache = new Map<string, TimedEntry<AmazonLiveItem>>();
const searchCache = new Map<string, TimedEntry<AmazonLiveItem[]>>();
const variationCache = new Map<
  string,
  TimedEntry<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();

const inflightRequests = new Map<string, Promise<AmazonBundleResult>>();
const inflightVariations = new Map<
  string,
  Promise<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();

function getFresh<T>(map: Map<string, TimedEntry<T>>, key: string): T | undefined {
  const entry = map.get(key);
  if (!entry) return undefined;
  if (entry.expiresAt <= Date.now()) {
    map.delete(key);
    return undefined;
  }
  return entry.value;
}

function setFresh<T>(map: Map<string, TimedEntry<T>>, key: string, value: T) {
  map.set(key, { value, expiresAt: Date.now() + CACHE_TTL_MS });
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  if (arr.length === 0) return [];
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

async function postBundleChunk(payload: {
  asins: string[];
  search_queries: string[];
  variation_asin?: string;
}): Promise<AmazonBundleResult> {
  const key = JSON.stringify(payload);
  const existing = inflightRequests.get(key);
  if (existing) return existing;

  const promise = (async (): Promise<AmazonBundleResult> => {
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bundle",
          country: "ES",
          partner_tag: AMAZON_TAG_ES,
          asins: payload.asins,
          search_queries: payload.search_queries,
          ...(payload.variation_asin ? { variation_asin: payload.variation_asin } : {}),
        }),
      });
      if (!res.ok) {
        return {
          live: false,
          items: {},
          searches: {},
          dimensions: [],
          variations: [],
          reason: `http_${res.status}`,
        };
      }
      const data = await res.json();
      const items = (data?.items && typeof data.items === "object"
        ? data.items
        : {}) as Record<string, AmazonLiveItem>;
      const searches = (data?.searches && typeof data.searches === "object"
        ? data.searches
        : {}) as Record<string, AmazonLiveItem[]>;
      const dimensions = Array.isArray(data?.dimensions)
        ? (data.dimensions as string[])
        : [];
      const variations = Array.isArray(data?.variations)
        ? (data.variations as AmazonLiveVariation[])
        : [];

      for (const [asin, item] of Object.entries(items)) {
        if (item?.asin) setFresh(itemCache, asin.toUpperCase(), item);
      }
      for (const [q, arr] of Object.entries(searches)) {
        const cleanArr = Array.isArray(arr) ? arr : [];
        setFresh(searchCache, q.trim().toLowerCase(), cleanArr);
        for (const it of cleanArr) {
          if (it?.asin) setFresh(itemCache, it.asin.toUpperCase(), it);
        }
      }
      if (payload.variation_asin) {
        setFresh(variationCache, payload.variation_asin.toUpperCase(), {
          dimensions,
          variations,
        });
      }

      return {
        live: Boolean(data?.live),
        items,
        searches,
        dimensions,
        variations,
        reason: typeof data?.reason === "string" ? data.reason : undefined,
      };
    } catch {
      return {
        live: false,
        items: {},
        searches: {},
        dimensions: [],
        variations: [],
        reason: "network_error",
      };
    } finally {
      inflightRequests.delete(key);
    }
  })();

  inflightRequests.set(key, promise);
  return promise;
}

/**
 * Deduplicated client with in-memory caching for Amazon Creators API (ES).
 * Automatically chunks ASINs (up to 10/request) and search queries (up to 6/request).
 */
export async function fetchAmazonBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResult> {
  const cleanAsins = Array.from(
    new Set(
      (req.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );
  const cleanQueries = Array.from(
    new Set(
      (req.searchQueries || [])
        .map((q) => String(q || "").trim())
        .filter(Boolean)
    )
  );
  const cleanVarAsin =
    req.variationAsin && ASIN_RE.test(req.variationAsin.trim().toUpperCase())
      ? req.variationAsin.trim().toUpperCase()
      : undefined;

  const items: Record<string, AmazonLiveItem> = {};
  const searches: Record<string, AmazonLiveItem[]> = {};
  let dimensions: string[] = [];
  let variations: AmazonLiveVariation[] = [];

  const missingAsins: string[] = [];
  for (const asin of cleanAsins) {
    const cached = getFresh(itemCache, asin);
    if (cached) items[asin] = cached;
    else missingAsins.push(asin);
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const cached = getFresh(searchCache, q.toLowerCase());
    if (cached) searches[q] = cached;
    else missingQueries.push(q);
  }

  let needVarAsin = cleanVarAsin;
  if (cleanVarAsin) {
    const cachedVar = getFresh(variationCache, cleanVarAsin);
    if (cachedVar) {
      dimensions = cachedVar.dimensions;
      variations = cachedVar.variations;
      needVarAsin = undefined;
    }
  }

  const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_CALL);
  const queryChunks = chunkArray(missingQueries, MAX_SEARCHES_PER_CALL);
  const totalChunks = Math.max(
    asinChunks.length,
    queryChunks.length,
    needVarAsin ? 1 : 0
  );

  let reason: string | undefined;

  if (totalChunks > 0) {
    const promises: Promise<AmazonBundleResult>[] = [];
    for (let i = 0; i < totalChunks; i++) {
      promises.push(
        postBundleChunk({
          asins: asinChunks[i] || [],
          search_queries: queryChunks[i] || [],
          variation_asin: i === 0 ? needVarAsin : undefined,
        })
      );
    }
    const results = await Promise.all(promises);
    for (const r of results) {
      Object.assign(items, r.items);
      Object.assign(searches, r.searches);
      if (r.variations.length > 0 && variations.length === 0) {
        variations = r.variations;
        dimensions = r.dimensions;
      }
      if (!reason && r.reason) reason = r.reason;
    }
  }

  const live =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((arr) => arr.length > 0) ||
    variations.length > 0;

  return {
    live,
    items,
    searches,
    dimensions,
    variations,
    reason: live ? undefined : reason,
  };
}

export async function fetchAmazonVariations(
  rawAsin: string
): Promise<{ dimensions: string[]; variations: AmazonLiveVariation[] }> {
  const asin = String(rawAsin || "").trim().toUpperCase();
  if (!ASIN_RE.test(asin)) return { dimensions: [], variations: [] };

  const cached = getFresh(variationCache, asin);
  if (cached) return cached;

  const existing = inflightVariations.get(asin);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "variations",
          country: "ES",
          partner_tag: AMAZON_TAG_ES,
          asin,
        }),
      });
      if (!res.ok) return { dimensions: [], variations: [] };
      const data = await res.json();
      const out = {
        dimensions: Array.isArray(data?.dimensions) ? (data.dimensions as string[]) : [],
        variations: Array.isArray(data?.variations)
          ? (data.variations as AmazonLiveVariation[])
          : [],
      };
      setFresh(variationCache, asin, out);
      return out;
    } catch {
      return { dimensions: [], variations: [] };
    } finally {
      inflightVariations.delete(asin);
    }
  })();

  inflightVariations.set(asin, promise);
  return promise;
}

export function resolveBestSearchItem(
  results?: AmazonLiveItem[]
): AmazonLiveItem | null {
  if (!Array.isArray(results) || results.length === 0) return null;
  const inStockWithPrice = results.find((r) => r.in_stock && Boolean(r.price_display));
  if (inStockWithPrice) return inStockWithPrice;
  const inStock = results.find((r) => r.in_stock);
  if (inStock) return inStock;
  return results[0] || null;
}

export function getInStockAlternatives(
  results: AmazonLiveItem[] | undefined,
  excludeAsin?: string | null,
  limit = 2
): AmazonLiveItem[] {
  if (!Array.isArray(results) || results.length === 0) return [];
  const ex = (excludeAsin || "").toUpperCase();
  return results
    .filter((r) => r.in_stock && (!ex || r.asin.toUpperCase() !== ex))
    .slice(0, limit);
}

export function formatAmazonFetchedAt(iso?: string | null): string | null {
  if (!iso) return null;
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return null;
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Madrid",
    }).format(d);
  } catch {
    return null;
  }
}
