import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio — ${SITE_DOMAIN}`,
  description: `Índice HTML completo de páginas principales, categorías y guías activas publicadas en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
  robots: { index: true, follow: true },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();

  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-5xl space-y-10">
        <div className="rounded-[2rem] border border-[#100d0c]/15 bg-[#e0d4ce] p-7 sm:p-10">
          <h1 className="font-display text-4xl sm:text-5xl text-[#100d0c]">
            Mapa del Sitio de {SITE_DOMAIN}.
          </h1>
          <p className="mt-3 text-base text-[#2a221f]">
            Acceso HTML directo a las páginas clave, las 7 categorías temáticas y los{" "}
            <strong>{published.length}</strong> artículos actualmente publicados e indexables.
          </p>
        </div>

        <div className="rounded-3xl border border-[#100d0c]/15 bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-black text-[#100d0c]">Páginas Principales y Legales</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-sm font-bold text-[#2a221f]">
            <li><Link href="/" className="hover:text-[#c8101a]">Inicio — {SITE_DOMAIN}</Link></li>
            <li><Link href="/recomendador/" className="hover:text-[#c8101a]">Recomendador Interactivo de Teclado y Piano</Link></li>
            <li><Link href="/guias/" className="hover:text-[#c8101a]">Todas las Guías y Comparativas</Link></li>
            <li><Link href="/sobre-nosotros/" className="hover:text-[#c8101a]">Sobre Nosotros y Metodología Editorial</Link></li>
            <li><Link href="/carlos-eden-lingan-borja/" className="hover:text-[#c8101a]">Propietario Legal — CARLOS EDEN LINGAN BORJA</Link></li>
            <li><Link href="/aviso-afiliados-amazon/" className="hover:text-[#c8101a]">Aviso de Afiliados de Amazon</Link></li>
            <li><Link href="/politica-de-privacidad/" className="hover:text-[#c8101a]">Política de Privacidad</Link></li>
            <li><Link href="/terminos-y-condiciones/" className="hover:text-[#c8101a]">Términos y Condiciones</Link></li>
            <li><Link href="/aviso-legal/" className="hover:text-[#c8101a]">Aviso Legal y Contacto</Link></li>
          </ul>
        </div>

        {CLUSTERS.map((cluster) => {
          const articles = published.filter((a) => a.cluster === cluster.id);
          return (
            <div
              key={cluster.id}
              className="rounded-3xl border border-[#100d0c]/15 bg-white p-6 sm:p-8 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#100d0c]/10 pb-3">
                <h2 className="text-xl sm:text-2xl font-black text-[#100d0c]">
                  <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#c8101a]">
                    {cluster.icon} {cluster.name}
                  </Link>
                </h2>
                <span className="text-xs font-black text-[#4b3f3a]">
                  {articles.length} artículos activos
                </span>
              </div>
              <ul className="grid gap-2 sm:grid-cols-2 text-sm text-[#2a221f]">
                {articles.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/${a.slug}/`} className="hover:text-[#c8101a] transition-colors">
                      {a.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
