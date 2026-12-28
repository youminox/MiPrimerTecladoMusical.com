import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon — ${SITE_DOMAIN}`,
  description: `Divulgación oficial de participación de ${SITE_DOMAIN} en el Programa de Afiliados de Amazon España y Amazon Estados Unidos.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2rem] border border-[#100d0c]/15 bg-[#e0d4ce] p-7 sm:p-10">
          <h1 className="font-display text-4xl sm:text-5xl text-[#100d0c]">
            Aviso de Afiliados de Amazon.
          </h1>
        </div>
        <div className="rounded-3xl border border-[#100d0c]/15 bg-white p-7 sm:p-9 space-y-4 text-[16px] leading-relaxed text-[#2a221f]">
          <p>
            En calidad de Afiliado de Amazon, <strong>{SITE_DOMAIN}</strong> (propiedad de <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.address}) obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.
          </p>
          <p>
            <strong>{SITE_DOMAIN}</strong> participa en el Programa de Afiliados de Amazon EU (<strong>amazon.es</strong>, identificador de rastreo <code>charlielingan-21</code>) y en el Programa de Afiliados de Amazon Services LLC (<strong>amazon.com</strong>, identificador de rastreo <code>charlielingan-20</code>), programas de publicidad diseñados para ofrecer a los sitios web un medio para obtener comisiones mediante la publicidad y la inclusión de enlaces a Amazon.es y Amazon.com.
          </p>
          <p>
            Todos los enlaces comerciales hacia Amazon están marcados con los atributos <code>rel=&quot;nofollow sponsored&quot;</code> conforme a las directrices de Google y Amazon. El precio que pagas en Amazon es exactamente el mismo que si accedieras de forma directa; los precios y la disponibilidad mostrados en nuestras guías son orientativos y pueden cambiar en cualquier momento dentro de la tienda oficial de Amazon.
          </p>
          <p>
            Para cualquier consulta relacionada con esta divulgación puedes escribir a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-black text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
