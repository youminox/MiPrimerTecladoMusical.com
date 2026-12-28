"use client";

import type { ArticleProduct } from "@/lib/types";
import AmazonButton from "@/components/AmazonButton";

export default function AmazonProductCard({
  product,
  rank,
}: {
  product: ArticleProduct;
  rank?: number;
}) {
  return (
    <div className="mptm-card rounded-3xl border border-[#100d0c]/15 bg-[#f5ede7] p-6 sm:p-7">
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
            {product.priceRange && (
              <span className="rounded-full border border-[#100d0c]/15 bg-white px-3 py-0.5 text-xs font-bold text-[#100d0c]">
                {product.priceRange}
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

        <AmazonButton
          spec={{
            queryES: product.queryES,
            queryUS: product.queryUS,
            asinES: product.asinES,
            asinUS: product.asinUS,
          }}
          label="Ver oferta en Amazon"
        />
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
          Enlace de afiliado Amazon España y USA/Latam · Precio y stock actualizados en Amazon.
        </span>
        <AmazonButton
          spec={{
            queryES: product.queryES,
            queryUS: product.queryUS,
            asinES: product.asinES,
            asinUS: product.asinUS,
          }}
          label="Comprobar disponibilidad"
        />
      </div>
    </div>
  );
}
