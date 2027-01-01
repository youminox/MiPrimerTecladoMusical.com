import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import RavelPianoScrollFilm from "@/components/home/RavelPianoScrollFilm";
import RavelThreadShowcase from "@/components/home/RavelThreadShowcase";
import KeyboardRecommender from "@/components/KeyboardRecommender";
import AmazonHomeShowcase from "@/components/AmazonHomeShowcase";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Guía y Recomendador de Teclados Musicales y Pianos Digitales`,
  description:
    "Elige tu primer teclado musical o piano digital con nuestro recomendador interactivo por edad, presupuesto, teclas y espacio. Comparativas reales de Yamaha, Casio, Roland, Korg y Alesis en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Guía en Español de Teclados Musicales y Pianos Digitales`,
    description:
      "Recomendador interactivo de teclado y piano digital, análisis de modelos en Amazon y guías en español para aprender desde cero.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Con cuántas teclas conviene empezar: 61, 76 u 88 teclas?",
    a: "Si quieres estudiar piano clásico o a dos manos a largo plazo, apuesta directamente por 88 teclas contrapesadas (como Roland FP-10, Yamaha P-145 o Korg B2). Si buscas un primer teclado económico para niños, tocar acordes pop o disponer de poco espacio en casa, un teclado de 61 teclas con sensibilidad a la pulsación (Yamaha PSR-E383 o Casio Casiotone CT-S300) es suficiente para todo tu primer año.",
  },
  {
    q: "¿Qué diferencia hay entre teclas sensibles y teclas contrapesadas?",
    a: "La sensibilidad a la velocidad (touch response) hace que la nota suene más fuerte o suave según la fuerza con la que pulses. Las teclas contrapesadas añaden además un mecanismo de martillo físico graduado que imita el peso real de un piano acústico (más pesado en graves y más ligero en agudos), esencial para desarrollar fuerza e independencia de dedos.",
  },
  {
    q: "¿Puedo aprender a tocar el teclado o piano desde cero de forma autodidacta?",
    a: "Sí. Con 15 a 20 minutos diarios de práctica constante, dominando el Do central, los 4 acordes pop esenciales y apoyándote en aplicaciones conectadas por USB-MIDI o Bluetooth (como Simply Piano, Flowkey o Skoove), la mayoría de principiantes adultos y niños tocan sus primeras canciones en menos de dos semanas.",
  },
  {
    q: "¿Qué accesorios básicos necesito al comprar mi primer piano digital portátil?",
    a: "Muchos pianos portátiles de 88 teclas incluyen solo un pequeño interruptor de sustain y no traen soporte ni banqueta. Conviene añadir un soporte tipo Z o doble X estable, un pedal de sustain metálico tipo piano (como M-Audio SP-2 o Roland DP-10), una banqueta regulable en altura y auriculares cerrados para estudiar de noche sin molestar a los vecinos.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const pianoShowcase = featuredWithPhotos.find(
    (a) => a.slug === "mejores-pianos-digitales-88-teclas-contrapesadas"
  );
  const keyboardShowcase = featuredWithPhotos.find(
    (a) => a.slug === "mejores-teclados-musicales-principiantes"
  );

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: LEGAL_OWNER.shortName,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Ravel Scroll Film Adapted to Piano & Musical Keyboard World (700svh pinned stage) */}
      <RavelPianoScrollFilm />

      {/* 2. Ravel Self-Drawing Red Sound-Thread & Two Flagship Rows (#pianos-88 & #teclados-61) */}
      <RavelThreadShowcase
        pianoPhoto={{
          slug: pianoShowcase?.slug || "mejores-pianos-digitales-88-teclas-contrapesadas",
          image: pianoShowcase?.image || null,
          alt: pianoShowcase?.imageAlt || "Mejores pianos digitales de 88 teclas contrapesadas",
        }}
        keyboardPhoto={{
          slug: keyboardShowcase?.slug || "mejores-teclados-musicales-principiantes",
          image: keyboardShowcase?.image || null,
          alt: keyboardShowcase?.imageAlt || "Mejores teclados musicales para principiantes",
        }}
      />

      {/* 3. Interactive 6-Parameter Keyboard & Piano Recommender */}
      <KeyboardRecommender publishedSlugs={publishedSlugs} />

      {/* 3.5 Live Amazon ES Flagship Showcase (Strict Hybrid Mode) */}
      <AmazonHomeShowcase />

      {/* 4. Mandatory Home Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="scroll-mt-20 bg-[#ece0d8] py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#ece0d8]">
                  Selección Editorial con Fotografía Real
                </span>
                <h2 className="mt-4 font-display text-[clamp(36px,5.2vw,72px)] text-[#100d0c]">
                  Rankings y análisis destacados en Amazon.
                </h2>
                <p className="mt-3 text-base text-[#4b3f3a]">
                  Comparativas técnicas y reseñas en profundidad de los pianos digitales, teclados portátiles, controladores MIDI, sintetizadores y accesorios más vendidos en Amazon España y USA/Latinoamérica.
                </p>
              </div>
              <Link href="/guias/" className="btn-sm self-start">
                Ver todas las guías ({published.length}) →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  className="mptm-card group flex flex-col overflow-hidden rounded-3xl border border-[#100d0c]/15 bg-[#f5ede7]"
                >
                  <div className="relative overflow-hidden bg-[#e0d4ce]">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {item.transactionalSubtype && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#100d0c]/90 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-[#ece0d8]">
                        {SUBTYPE_LABELS[item.transactionalSubtype]}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="text-base font-black leading-snug tracking-[-0.025em] text-[#100d0c] group-hover:text-[#c8101a] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#4b3f3a] line-clamp-2">
                        {item.metaDescription}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#100d0c]/10 pt-3 text-[11px] font-black text-[#100d0c]">
                      <span>{item.readTime}</span>
                      <span className="text-[#c8101a] group-hover:translate-x-0.5 transition-transform">
                        Ver análisis →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. 7 Thematic Clusters / Silos Navigation */}
      <section className="border-y border-[#100d0c]/15 bg-[#f5ede7] py-16 sm:py-24">
        <div className="wrap">
          <div className="reveal max-w-3xl">
            <span className="text-xs font-black uppercase tracking-widest text-[#c8101a]">
              Arquitectura Temática
            </span>
            <h2 className="mt-3 font-display text-[clamp(34px,5vw,68px)] text-[#100d0c]">
              Explora por categoría.
            </h2>
            <p className="mt-3 text-base text-[#4b3f3a]">
              Cada sección agrupa rankings maestros, análisis individuales de modelos reales de Amazon, comparativas cara a cara y guías prácticas de aprendizaje.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                className="mptm-card group flex flex-col justify-between rounded-3xl border border-[#100d0c]/15 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-2xl">{c.icon}</span>
                    <span className="rounded-full bg-[#ece0d8] px-3 py-1 text-[11px] font-black text-[#100d0c]">
                      {countByCluster.get(c.id) || 0} guías activas
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-black tracking-[-0.035em] text-[#100d0c] group-hover:text-[#c8101a] transition-colors">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-xs font-bold text-[#7a4a00]">{c.badge}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4b3f3a]">{c.description}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#100d0c]/10 text-xs font-black text-[#c8101a]">
                  Entrar a {c.shortName} →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Trending Informational Guides (Google Trends Spanish Piano & Keyboard Learning) */}
      {featuredInfos.length > 0 && (
        <section className="bg-[#ece0d8] py-16 sm:py-24">
          <div className="wrap">
            <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="text-xs font-black uppercase tracking-widest text-[#0a2a9c]">
                  Tendencias de Aprendizaje y Teoría Musical
                </span>
                <h2 className="mt-3 font-display text-[clamp(34px,5vw,66px)] text-[#100d0c]">
                  Aprende a tocar desde cero.
                </h2>
                <p className="mt-3 text-base text-[#4b3f3a]">
                  Guías directas y sin relleno sobre acordes esenciales, lectura de partituras, ergonomía, apps interactivas, conexión MIDI y mantenimiento real de tu teclado.
                </p>
              </div>
              <Link href="/categoria/aprendizaje-teoria-metodo/" className="more self-start">
                Ver todas las guías educativas
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  className="mptm-card group flex flex-col justify-between rounded-3xl border border-[#100d0c]/15 bg-[#f5ede7] p-5"
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#100d0c] px-2.5 py-0.5 text-[10px] font-black uppercase text-[#ece0d8]">
                      Guía Práctica
                    </span>
                    <h3 className="mt-3 text-lg font-black leading-snug tracking-[-0.025em] text-[#100d0c] group-hover:text-[#c8101a] transition-colors">
                      {art.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4b3f3a] line-clamp-3">
                      {art.metaDescription}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#100d0c]/10 pt-3 text-[11px] font-black">
                    <span className="text-[#4b3f3a]">{art.readTime}</span>
                    <span className="text-[#c8101a]">Leer guía →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Home FAQs + Editorial Trust Block */}
      <section className="border-t border-[#100d0c]/15 bg-[#f5ede7] py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-black uppercase tracking-widest text-[#c8101a]">
              Dudas Frecuentes
            </span>
            <h2 className="font-display text-[clamp(34px,4.8vw,62px)] text-[#100d0c]">
              Antes de comprar tu primer teclado.
            </h2>
            <p className="text-base text-[#4b3f3a]">
              Resolvemos las cuatro preguntas que evitan el 90% de las devoluciones al iniciarse en el piano digital o teclado portátil.
            </p>
            <div className="pt-2">
              <Link href="/sobre-nosotros/" className="more">
                Conoce nuestra metodología de evaluación
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {HOME_FAQS.map((f, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group rounded-2xl border border-[#100d0c]/15 bg-white p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-black text-[#100d0c]">
                  <span>{f.q}</span>
                  <span className="text-[#c8101a] text-xl leading-none transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#4b3f3a]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
