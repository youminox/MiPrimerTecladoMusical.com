"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import {
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonVariations,
  formatAmazonFetchedAt,
  getInStockAlternatives,
  resolveBestSearchItem,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import AmazonProductCard from "@/components/AmazonProductCard";
import AmazonButton from "@/components/AmazonButton";

interface ResolvedProductState {
  item: AmazonLiveItem | null;
  alternatives: AmazonLiveItem[];
  variations: AmazonLiveVariation[];
}

export default function AmazonLiveComparisonBlock({
  products,
  heading,
}: {
  products: ArticleProduct[];
  heading: string;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [resolvedMap, setResolvedMap] = useState<Record<string, ResolvedProductState>>({});
  const [isLiveES, setIsLiveES] = useState(false);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const ev = e as CustomEvent<AmazonStoreRegion>;
      if (ev.detail === "ES" || ev.detail === "US") setRegion(ev.detail);
    };
    window.addEventListener("mptm-region-change", onRegion);
    return () => window.removeEventListener("mptm-region-change", onRegion);
  }, []);

  const productKey = useMemo(
    () => products.map((p) => `${p.name}|${p.asinES || ""}|${p.queryES}`).join("||"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) {
      setIsLiveES(false);
      return;
    }

    let cancelled = false;

    async function loadLiveES() {
      const asins = products
        .map((p) => p.asinES?.trim().toUpperCase())
        .filter((a): a is string => Boolean(a));
      const searchQueries = products
        .map((p) => p.queryES?.trim())
        .filter((q): q is string => Boolean(q));
      const firstAsin = asins[0];

      const bundle = await fetchAmazonBundle({
        asins,
        searchQueries,
        variationAsin: firstAsin,
      });

      if (cancelled) return;

      const nextMap: Record<string, ResolvedProductState> = {};
      const variationCandidates: { name: string; asin: string }[] = [];

      for (const prod of products) {
        const directItem = prod.asinES
          ? bundle.items[prod.asinES.toUpperCase()] || null
          : null;
        const searchResults = prod.queryES ? bundle.searches[prod.queryES.trim()] : undefined;
        const bestItem = directItem || resolveBestSearchItem(searchResults);
        const alternatives = bestItem?.is_out_of_stock
          ? getInStockAlternatives(searchResults, bestItem.asin, 2)
          : [];

        const initialVars =
          firstAsin && bestItem?.asin === firstAsin ? bundle.variations : [];

        nextMap[prod.name] = {
          item: bestItem,
          alternatives,
          variations: initialVars,
        };

        if (
          bestItem?.asin &&
          initialVars.length === 0 &&
          variationCandidates.length < 2
        ) {
          variationCandidates.push({ name: prod.name, asin: bestItem.asin });
        }
      }

      setResolvedMap(nextMap);
      setIsLiveES(bundle.live);

      // Fetch variations in background for up to 2 resolved products
      if (variationCandidates.length > 0 && bundle.live) {
        const varResults = await Promise.all(
          variationCandidates.map(async (c) => ({
            name: c.name,
            data: await fetchAmazonVariations(c.asin),
          }))
        );
        if (cancelled) return;
        setResolvedMap((prev) => {
          const updated = { ...prev };
          for (const vr of varResults) {
            if (vr.data.variations.length > 1 && updated[vr.name]) {
              updated[vr.name] = {
                ...updated[vr.name],
                variations: vr.data.variations,
              };
            }
          }
          return updated;
        });
      }
    }

    loadLiveES();
    return () => {
      cancelled = true;
    };
  }, [region, productKey, products]);

  const anyLivePriceES = useMemo(() => {
    if (region !== "ES" || !isLiveES) return false;
    return products.some((p) => Boolean(resolvedMap[p.name]?.item?.price_display));
  }, [region, isLiveES, products, resolvedMap]);

  const latestFetchedAt = useMemo(() => {
    if (!anyLivePriceES) return null;
    for (const p of products) {
      const ts = resolvedMap[p.name]?.item?.fetched_at;
      if (ts) return formatAmazonFetchedAt(ts);
    }
    return null;
  }, [anyLivePriceES, products, resolvedMap]);

  if (!products || products.length === 0) return null;

  return (
    <section id="modelos-analizados" className="scroll-mt-24 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-black tracking-[-0.04em] text-[#100d0c]">
            {heading}
          </h2>
          {region === "ES" && anyLivePriceES && (
            <p className="text-xs font-bold text-emerald-800">
              ● Precios y disponibilidad en directo de Amazon.es
            </p>
          )}
        </div>

        {products.length > 1 && (
          <div
            role="group"
            aria-label="Cambiar vista de comparativa"
            className="inline-flex rounded-full border border-[#100d0c]/20 bg-[#f5ede7] p-1 text-xs font-black"
          >
            <button
              type="button"
              onClick={() => setViewMode("cards")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                viewMode === "cards"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c] hover:text-[#c8101a]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
                viewMode === "table"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c] hover:text-[#c8101a]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>
        )}
      </div>

      {viewMode === "cards" ? (
        <div className="space-y-6">
          {products.map((prod, idx) => {
            const resolved = resolvedMap[prod.name];
            return (
              <AmazonProductCard
                key={prod.name}
                product={prod}
                rank={products.length > 1 ? idx + 1 : undefined}
                liveItem={region === "ES" ? resolved?.item || null : null}
                region={region}
                variations={region === "ES" ? resolved?.variations || [] : []}
                alternatives={region === "ES" ? resolved?.alternatives || [] : []}
              />
            );
          })}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-[#100d0c]/15 bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#100d0c] text-[#ece0d8]">
                <th className="px-4 py-3.5 text-xs font-black uppercase tracking-wider">
                  Modelo
                </th>
                <th className="px-4 py-3.5 text-xs font-black uppercase tracking-wider">
                  Ideal para
                </th>
                <th className="px-4 py-3.5 text-xs font-black uppercase tracking-wider">
                  Claves técnicas
                </th>
                {anyLivePriceES && (
                  <th className="px-4 py-3.5 text-xs font-black uppercase tracking-wider">
                    Amazon.es
                  </th>
                )}
                <th className="px-4 py-3.5 text-xs font-black uppercase tracking-wider text-right">
                  Oferta
                </th>
              </tr>
            </thead>
            <tbody>
              {products.map((prod, idx) => {
                const live = region === "ES" ? resolvedMap[prod.name]?.item || null : null;
                const imgUrl =
                  region === "ES"
                    ? live?.image_medium_url || live?.image_large_url || null
                    : null;
                const showPrice = Boolean(region === "ES" && live?.price_display);

                return (
                  <tr
                    key={prod.name}
                    className="border-t border-[#100d0c]/10 odd:bg-white even:bg-[#f5ede7]/55 align-middle"
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {imgUrl && (
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/12 bg-white p-1.5">
                            <img
                              src={imgUrl}
                              alt={prod.name}
                              loading="lazy"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#100d0c] text-[10px] font-black text-[#ece0d8]">
                              {idx + 1}
                            </span>
                            <span className="font-black text-[#100d0c]">{prod.name}</span>
                          </div>
                          {prod.badge && (
                            <span className="mt-1 inline-block rounded-full bg-[#c8101a]/12 px-2 py-0.5 text-[10px] font-black text-[#c8101a]">
                              {prod.badge}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs font-semibold text-[#4b3f3a]">
                      {prod.bestFor}
                    </td>
                    <td className="px-4 py-3.5">
                      <ul className="space-y-1 text-xs text-[#2a221f]">
                        {(prod.keySpecs || []).slice(0, 2).map((s, si) => (
                          <li key={si}>• {s}</li>
                        ))}
                      </ul>
                    </td>
                    {anyLivePriceES && (
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        {showPrice && live ? (
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-1.5">
                              <span className="text-base font-black text-[#100d0c]">
                                {live.price_display}
                              </span>
                              {typeof live.savings_percentage === "number" &&
                                live.savings_percentage > 0 && (
                                  <span className="rounded-full bg-emerald-700 px-1.5 py-0.5 text-[10px] font-black text-white">
                                    -{live.savings_percentage}%
                                  </span>
                                )}
                            </div>
                            {live.list_price_display &&
                              live.list_price_display !== live.price_display && (
                                <p className="text-[11px] text-[#4b3f3a]/70 line-through">
                                  {live.list_price_display}
                                </p>
                              )}
                            {live.is_out_of_stock ? (
                              <span className="text-[11px] font-black text-amber-800">
                                Sin stock
                              </span>
                            ) : live.in_stock ? (
                              <span className="text-[11px] font-black text-emerald-700">
                                ✓ En stock
                              </span>
                            ) : null}
                          </div>
                        ) : (
                          <span className="text-xs font-semibold text-[#4b3f3a]">
                            Consultar en Amazon
                          </span>
                        )}
                      </td>
                    )}
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <AmazonButton
                        spec={{
                          queryES: prod.queryES,
                          queryUS: prod.queryUS,
                          asinES: prod.asinES,
                          asinUS: prod.asinUS,
                        }}
                        hrefOverride={region === "ES" ? live?.detail_page_url || null : null}
                        regionOverride={region}
                        label="Ver oferta"
                        className="!min-h-[36px] !px-3.5 !text-xs"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {anyLivePriceES && latestFetchedAt && (
        <p className="text-[11px] leading-relaxed text-[#4b3f3a]">
          * Precios y stock en Amazon.es actualizados el {latestFetchedAt} (hora de España). Los precios y la disponibilidad del producto son exactos a la fecha/hora indicada y están sujetos a cambios en Amazon.es.
        </p>
      )}
    </section>
  );
}
