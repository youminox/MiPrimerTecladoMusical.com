"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  getInStockAlternatives,
  resolveBestSearchItem,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface ShowcaseItem {
  name: string;
  badge: string;
  category: string;
  highlight: string;
  reviewSlug: string;
  queryES: string;
  queryUS: string;
}

const FLAGSHIP_KEYBOARDS: ShowcaseItem[] = [
  {
    name: "Roland FP-10",
    badge: "Top 88 Teclas Calidad-Precio",
    category: "Piano Digital 88 Contrapesadas",
    highlight: "Acción PHA-4 Standard con escape, tacto marfil y Bluetooth MIDI.",
    reviewSlug: "roland-fp-10",
    queryES: "Roland FP-10 piano digital 88 teclas",
    queryUS: "Roland FP-10 88 key digital piano",
  },
  {
    name: "Yamaha P-145",
    badge: "Más Compacto 88 Teclas",
    category: "Piano Digital 88 Contrapesadas",
    highlight: "Teclado Graded Hammer Compact (GHC), sonido CFIIIS y 11,1 kg.",
    reviewSlug: "yamaha-p-145",
    queryES: "Yamaha P-145 piano digital 88 teclas",
    queryUS: "Yamaha P-145 88 key digital piano",
  },
  {
    name: "Yamaha PSR-E383",
    badge: "Nº 1 Principiantes 61 Teclas",
    category: "Teclado Portátil 61 Sensibles",
    highlight: "61 teclas sensibles, 650 voces, USB Audio/MIDI y lecciones guiadas.",
    reviewSlug: "yamaha-psr-e383",
    queryES: "Yamaha PSR-E383 teclado musical",
    queryUS: "Yamaha PSR-E383 portable keyboard",
  },
  {
    name: "Casio Casiotone CT-S300",
    badge: "Más Portátil con Asa",
    category: "Teclado Portátil 61 Sensibles",
    highlight: "3,3 kg, 61 teclas sensibles tipo piano, pitch bend y uso a pilas.",
    reviewSlug: "casio-casiotone-ct-s300",
    queryES: "Casio Casiotone CT-S300 teclado",
    queryUS: "Casio Casiotone CT-S300 61 key keyboard",
  },
];

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveByQuery, setLiveByQuery] = useState<Record<string, AmazonLiveItem[]>>({});
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const ev = e as CustomEvent<AmazonStoreRegion>;
      if (ev.detail === "ES" || ev.detail === "US") setRegion(ev.detail);
    };
    window.addEventListener("mptm-region-change", onRegion);
    return () => window.removeEventListener("mptm-region-change", onRegion);
  }, []);

  useEffect(() => {
    if (region !== "ES") return;
    let cancelled = false;
    fetchAmazonBundle({
      searchQueries: FLAGSHIP_KEYBOARDS.map((k) => k.queryES),
    }).then((bundle) => {
      if (!cancelled && bundle.live) {
        setLiveByQuery(bundle.searches);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [region]);

  const isES = region === "ES";

  let latestFetched: string | null = null;
  if (isES) {
    for (const k of FLAGSHIP_KEYBOARDS) {
      const best = resolveBestSearchItem(liveByQuery[k.queryES]);
      if (best?.price_display && best.fetched_at) {
        latestFetched = formatAmazonFetchedAt(best.fetched_at);
        break;
      }
    }
  }

  return (
    <section
      id="vitrina-amazon"
      className="scroll-mt-20 border-b border-[#100d0c]/15 bg-[#f5ede7] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white">
              Vitrina Recomendada · {isES ? "Amazon.es en Directo" : "Amazon.com"}
            </span>
            <h2 className="mt-4 font-display text-[clamp(36px,5vw,70px)] text-[#100d0c]">
              Los 4 modelos estrella para empezar hoy.
            </h2>
            <p className="mt-3 text-base text-[#4b3f3a]">
              Selección editorial de los pianos digitales de 88 teclas contrapesadas y teclados de 61 teclas sensibles más fiables y recomendados por profesores.
            </p>
          </div>
          <Link
            href="/mejores-pianos-digitales-88-teclas-contrapesadas/"
            className="more self-start"
          >
            Ver comparativa completa 88 teclas
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FLAGSHIP_KEYBOARDS.map((item) => {
            const results = isES ? liveByQuery[item.queryES] : undefined;
            const live = isES ? resolveBestSearchItem(results) : null;
            const imgUrl =
              isES && !failedImgs[item.name]
                ? live?.image_large_url || live?.image_medium_url || null
                : null;
            const hasLivePrice = Boolean(isES && live?.price_display);
            const alternatives =
              isES && live?.is_out_of_stock
                ? getInStockAlternatives(results, live.asin, 1)
                : [];

            return (
              <div
                key={item.name}
                className="mptm-card flex flex-col justify-between rounded-3xl border border-[#100d0c]/15 bg-white p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#100d0c] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#ece0d8]">
                      {item.badge}
                    </span>
                    {hasLivePrice && live?.in_stock && !live.is_out_of_stock && (
                      <span className="text-[11px] font-black text-emerald-700">
                        ✓ En stock
                      </span>
                    )}
                  </div>

                  {imgUrl && (
                    <a
                      href={live?.detail_page_url || undefined}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="mt-4 flex h-40 w-full items-center justify-center rounded-2xl border border-[#100d0c]/10 bg-white p-3"
                      aria-label={`Ver ${item.name} en Amazon España`}
                    >
                      <img
                        src={imgUrl}
                        alt={live?.title || item.name}
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedImgs((prev) => ({ ...prev, [item.name]: true }))
                        }
                        className="max-h-full max-w-full object-contain"
                      />
                    </a>
                  )}

                  <p className="mt-4 text-[11px] font-black uppercase tracking-wider text-[#7a4a00]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 text-xl font-black tracking-[-0.03em] text-[#100d0c]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4b3f3a]">
                    {item.highlight}
                  </p>

                  {hasLivePrice && live && (
                    <div className="mt-4 flex flex-wrap items-baseline gap-2">
                      <span className="text-2xl font-black text-[#100d0c]">
                        {live.price_display}
                      </span>
                      {live.list_price_display &&
                        live.list_price_display !== live.price_display && (
                          <span className="text-xs font-semibold text-[#4b3f3a]/70 line-through">
                            {live.list_price_display}
                          </span>
                        )}
                      {typeof live.savings_percentage === "number" &&
                        live.savings_percentage > 0 && (
                          <span className="rounded-full bg-emerald-700 px-2 py-0.5 text-[10px] font-black text-white">
                            -{live.savings_percentage}%
                          </span>
                        )}
                    </div>
                  )}

                  {isES && live?.is_out_of_stock && (
                    <div className="mt-3 rounded-xl border border-amber-500/40 bg-amber-50 p-2.5 text-[11px] text-amber-950">
                      <p className="font-black">⚠ Temporalmente sin stock</p>
                      {alternatives[0] && (
                        <a
                          href={alternatives[0].detail_page_url || "#"}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className="mt-1 block font-bold underline text-[#c8101a]"
                        >
                          Alternativa en stock: {alternatives[0].title?.slice(0, 48)}
                          {alternatives[0].price_display
                            ? ` (${alternatives[0].price_display})`
                            : ""}
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-5 space-y-2.5 border-t border-[#100d0c]/10 pt-4">
                  <AmazonButton
                    spec={{ queryES: item.queryES, queryUS: item.queryUS }}
                    hrefOverride={isES ? live?.detail_page_url || null : null}
                    regionOverride={region}
                    label={hasLivePrice ? "Ver oferta" : "Ver en Amazon"}
                    className="w-full !min-h-[40px] !text-xs"
                  />
                  <Link
                    href={`/${item.reviewSlug}/`}
                    className="block text-center text-xs font-black text-[#100d0c] hover:text-[#c8101a] transition-colors"
                  >
                    Leer análisis completo →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {latestFetched && (
          <p className="mt-6 text-[11px] text-[#4b3f3a]">
            * Precios y disponibilidad en Amazon.es consultados el {latestFetched} (hora de España). Sujetos a cambios en Amazon.es. Enlaces de afiliado.
          </p>
        )}
      </div>
    </section>
  );
}
