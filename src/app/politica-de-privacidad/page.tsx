import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Política de Privacidad — ${SITE_DOMAIN}`,
  description: `Política de privacidad y protección de datos personales de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PrivacidadPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2rem] border border-[#100d0c]/15 bg-[#e0d4ce] p-7 sm:p-10">
          <h1 className="font-display text-4xl sm:text-5xl text-[#100d0c]">
            Política de Privacidad.
          </h1>
        </div>
        <div className="rounded-3xl border border-[#100d0c]/15 bg-white p-7 sm:p-9 space-y-4 text-[16px] leading-relaxed text-[#2a221f]">
          <p>
            El presente sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.address}, con correo electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-black text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
          <h2 className="text-xl font-black text-[#100d0c] pt-2">1. Datos que recopilamos</h2>
          <p>
            Navegar por las guías, comparativas y el Recomendador Interactivo de {SITE_DOMAIN} no requiere registro ni entrega de datos personales. Únicamente si decides utilizar nuestro chat de orientación musical o enviarnos un correo electrónico, conservaremos los mensajes enviados para poder responder tus consultas y mejorar la precisión de nuestras guías.
          </p>
          <h2 className="text-xl font-black text-[#100d0c] pt-2">2. Publicidad (Google AdSense) y Afiliados (Amazon)</h2>
          <p>
            Este sitio puede mostrar anuncios mediante Google AdSense y enlaces hacia Amazon España y Amazon USA/Latinoamérica. Google y sus socios pueden utilizar cookies para publicar anuncios basados en visitas anteriores del usuario. Asimismo, guardamos en el almacenamiento local de tu navegador (`localStorage`) tu preferencia de tienda Amazon (`ES` o `US`) para mostrarte los enlaces correspondientes a tu país.
          </p>
          <h2 className="text-xl font-black text-[#100d0c] pt-2">3. Derechos del usuario</h2>
          <p>
            Puedes solicitar el acceso, rectificación o eliminación de cualquier consulta que nos hayas enviado escribiendo a{" "}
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
