import type { Metadata } from "next";
import KeyboardRecommender from "@/components/KeyboardRecommender";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Recomendador Interactivo de Teclados Musicales y Pianos Digitales`,
  description:
    "Encuentra tu primer teclado o piano digital ideal según edad, experiencia, presupuesto, cantidad de teclas (25, 49, 61, 76 u 88), sensibilidad y espacio disponible.",
  alternates: { canonical: `${SITE_URL}/recomendador/` },
};

export default function RecomendadorPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);
  return (
    <div className="pb-12">
      <section className="bg-[#e0d4ce] py-12 border-b border-[#100d0c]/15">
        <div className="wrap max-w-4xl">
          <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#ece0d8]">
            Herramienta Gratuita · {SITE_DOMAIN}
          </span>
          <h1 className="mt-4 font-display text-[clamp(36px,5.5vw,70px)] text-[#100d0c]">
            Recomendador de teclado musical y piano digital.
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#2a221f]">
            Ajusta los seis parámetros clave para recibir un diagnóstico técnico honesto y los modelos reales de Yamaha, Roland, Casio, Korg, Alesis, Donner o Arturia que mejor encajan contigo en Amazon.
          </p>
        </div>
      </section>
      <KeyboardRecommender publishedSlugs={publishedSlugs} />
    </div>
  );
}
