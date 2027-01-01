"use client";

import { useEffect, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import {
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  formatAmazonFetchedAt,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

export default function AmazonProductCard({
  product,
  rank,
  liveItem = null,
  region: regionProp,
  variations = [],
  alternatives = [],
}: {
  product: ArticleProduct;
  rank?: number;
  liveItem?: AmazonLiveItem | null;
  region?: AmazonStoreRegion;
  variations?: AmazonLiveVariation[];
  alternatives?: AmazonLiveItem[];
}) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonStoreRegion>("ES");
  const [selectedVarAsin, setSelectedVarAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (regionProp) return;
    setDetectedRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const ev = e as CustomEvent<AmazonStoreRegion>;
      if (ev.detail === "ES" || ev.detail === "US") setDetectedRegion(ev.detail);
    };
    window.addEventListener("mptm-region-change", onRegion);
    return () => window.removeEventListener("mptm-region-change", onRegion);
  }, [regionProp]);

  const region = regionProp || detectedRegion;
  const isES = region === "ES";

  const activeVariation =
    isES && variations.length > 1 && selectedVarAsin
      ? variations.find((v) => v.asin === selectedVarAsin) || null
      : null;

  // Reset image error state whenever image URL changes
  const activeImageUrl = isES
    ? activeVariation?.image_url ||
      liveItem?.image_large_url ||
      liveItem?.image_medium_url ||
      null
    : null;

  useEffect(() => {
    setImgFailed(false);
  }, [activeImageUrl]);

  // Strict Hybrid Mode: ONLY show price, list price, savings %, stock, and timestamp in ES with live price_display
  const livePriceDisplay = isES
    ? activeVariation
      ? activeVariation.price_display
      : liveItem?.price_display || null
    : null;
  const hasLivePrice = Boolean(isES && livePriceDisplay);

  const liveListPrice = hasLivePrice
    ? activeVariation
      ? activeVariation.list_price_display
      : liveItem?.list_price_display || null
    : null;

  const liveSavingsPct = hasLivePrice
    ? activeVariation
      ? activeVariation.savings_percentage
      : liveItem?.savings_percentage ?? null
    : null;

  const isInStock = hasLivePrice
    ? activeVariation
      ? activeVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;

  const isOutOfStock = isES
    ? activeVariation
      ? activeVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;

  const activeHrefOverride = isES
    ? activeVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;

  const fetchedLabel = hasLivePrice
    ? formatAmazonFetchedAt(liveItem?.fetched_at)
    : null;

  const showImageFrame = Boolean(activeImageUrl && !imgFailed);

  return (
    <div className="mptm-card rounded-3xl border border-[#100d0c]/15 bg-[#f5ede7] p-6 sm:p-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {/* HD Amazon Product Photo in clean white frame (ES live) */}
        {showImageFrame && activeImageUrl && (
          <a
            href={activeHrefOverride || undefined}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="mx-auto flex h-44 w-44 shrink-0 items-center justify-center rounded-2xl border border-[#100d0c]/12 bg-white p-3 shadow-xs transition-transform hover:scale-[1.02] sm:mx-0"
            aria-label={`Ver ${product.name} en Amazon España`}
          >
            <img
              src={activeImageUrl}
              alt={liveItem?.title || product.name}
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="max-h-full max-w-full object-contain"
            />
          </a>
        )}

        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                {typeof rank === "number" && (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#100d0c] text-xs font-black text-[#ece0d8]">
                    #{rank}
                  </span>
                )}
                {product.badge && (
                  <span className="rounded-full bg-[#c8101a]/12 px-3 py-0.5 text-xs font-black text-[#c8101a]">
                    {product.badge}
                  </span>
                )}
                {hasLivePrice && isInStock && !isOutOfStock && (
                  <span className="rounded-full bg-emerald-700/12 px-2.5 py-0.5 text-xs font-black text-emerald-800">
                    ✓ En stock
                  </span>
                )}
              </div>

              <h3 className="text-2xl sm:text-3xl font-black tracking-[-0.04em] text-[#100d0c]">
                {product.name}
              </h3>

              <p className="text-sm font-semibold text-[#7a4a00]">
                Ideal para: {product.bestFor}
              </p>
            </div>

            {/* Live ES Price Block (Strict Hybrid Mode: NEVER hardcoded, ONLY ES + live price_display) */}
            <div className="flex flex-col items-start sm:items-end gap-2">
              {hasLivePrice && livePriceDisplay && (
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-2xl font-black tracking-tight text-[#100d0c]">
                    {livePriceDisplay}
                  </span>
                  {liveListPrice && liveListPrice !== livePriceDisplay && (
                    <span className="text-sm font-semibold text-[#4b3f3a]/70 line-through">
                      {liveListPrice}
                    </span>
                  )}
                  {typeof liveSavingsPct === "number" && liveSavingsPct > 0 && (
                    <span className="rounded-full bg-emerald-700 px-2 py-0.5 text-[11px] font-black text-white">
                      -{liveSavingsPct}%
                    </span>
                  )}
                </div>
              )}

              <AmazonButton
                spec={{
                  queryES: product.queryES,
                  queryUS: product.queryUS,
                  asinES: product.asinES,
                  asinUS: product.asinUS,
                }}
                hrefOverride={activeHrefOverride}
                regionOverride={region}
                label={hasLivePrice ? "Ver oferta en Amazon" : "Consultar precio en Amazon"}
              />
            </div>
          </div>

          {/* Interactive GetVariations Selector (ES live when variations.length > 1) */}
          {isES && variations.length > 1 && (
            <div className="rounded-2xl border border-[#100d0c]/12 bg-white/85 p-3">
              <p className="text-[11px] font-black uppercase tracking-wider text-[#4b3f3a]">
                Opciones y acabados disponibles en Amazon.es:
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {variations.slice(0, 6).map((v) => {
                  const isActive =
                    activeVariation?.asin === v.asin ||
                    (!activeVariation && liveItem?.asin === v.asin);
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => setSelectedVarAsin(v.asin)}
                      className={`rounded-xl border px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
                        isActive
                          ? "border-[#c8101a] bg-[#100d0c] text-[#ece0d8]"
                          : "border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a]"
                      } ${v.is_out_of_stock ? "opacity-65" : ""}`}
                    >
                      <span>{v.label}</span>
                      {v.price_display ? (
                        <span className="ml-1.5 font-black opacity-90">
                          · {v.price_display}
                        </span>
                      ) : null}
                      {v.is_out_of_stock ? (
                        <span className="ml-1 text-[10px]">(Sin stock)</span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Out-of-stock amber alert + Automatic in-stock alternatives via SearchItems */}
          {isES && isOutOfStock && (
            <div className="rounded-2xl border border-amber-500/40 bg-amber-50 p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900">
                <span>⚠</span>
                <span>Temporalmente sin stock en Amazon.es</span>
              </div>
              {alternatives.length > 0 ? (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-amber-950">
                    Alternativas similares disponibles ahora mismo en stock:
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {alternatives.map((alt) => (
                      <a
                        key={alt.asin}
                        href={alt.detail_page_url || "#"}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="flex items-center gap-3 rounded-xl border border-amber-500/25 bg-white p-2.5 hover:border-[#c8101a] transition-colors"
                      >
                        {(alt.image_medium_url || alt.image_large_url) && (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1 border border-[#100d0c]/10">
                            <img
                              src={alt.image_medium_url || alt.image_large_url || ""}
                              alt={alt.title || "Alternativa en stock"}
                              loading="lazy"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-xs font-black text-[#100d0c]">
                            {alt.title || alt.asin}
                          </p>
                          <div className="mt-1 flex flex-wrap items-center gap-1.5">
                            {alt.price_display && (
                              <span className="text-xs font-black text-[#c8101a]">
                                {alt.price_display}
                              </span>
                            )}
                            <span className="text-[10px] font-black text-emerald-700">
                              ✓ En stock
                            </span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-amber-950">
                  Pulsa el botón para comprobar vendedores alternativos o nuevas reposiciones en Amazon.es.
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.keySpecs.map((spec, idx) => (
            <span
              key={idx}
              className="rounded-xl border border-[#100d0c]/12 bg-white px-3 py-1 text-xs font-bold text-[#100d0c]"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      <p className="mt-4 text-[16px] leading-relaxed text-[#2a221f]">{product.analysis}</p>

      {(product.pros?.length > 0 || product.cons?.length > 0) && (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {product.pros?.length > 0 && (
            <div className="rounded-2xl border border-[#0a2a9c]/15 bg-white p-4">
              <p className="text-xs font-black uppercase tracking-wider text-[#0a2a9c]">
                ✓ Puntos fuertes
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]">
                {product.pros.map((p, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[#0a2a9c] font-black">+</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.cons?.length > 0 && (
            <div className="rounded-2xl border border-[#c8101a]/15 bg-white p-4">
              <p className="text-xs font-black uppercase tracking-wider text-[#c8101a]">
                ✕ Aspectos a mejorar
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]">
                {product.cons.map((c, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[#c8101a] font-black">–</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
        <span className="text-xs text-[#4b3f3a]">
          {hasLivePrice && fetchedLabel
            ? `Precio en Amazon.es consultado el ${fetchedLabel} (hora de España). Los precios y disponibilidad pueden variar.`
            : "Enlace de afiliado Amazon España y USA/Latam · Consulta precio y disponibilidad actualizados en Amazon."}
        </span>
        <AmazonButton
          spec={{
            queryES: product.queryES,
            queryUS: product.queryUS,
            asinES: product.asinES,
            asinUS: product.asinUS,
          }}
          hrefOverride={activeHrefOverride}
          regionOverride={region}
          label="Comprobar disponibilidad"
        />
      </div>
    </div>
  );
}
