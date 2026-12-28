import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto — ${SITE_DOMAIN}`,
  description: `Datos identificativos del titular legal de ${SITE_DOMAIN} y canales oficiales de contacto.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2rem] border border-[#100d0c]/15 bg-[#e0d4ce] p-7 sm:p-10">
          <h1 className="font-display text-4xl sm:text-5xl text-[#100d0c]">
            Aviso Legal y Contacto.
          </h1>
        </div>
        <div className="rounded-3xl border border-[#100d0c]/15 bg-white p-7 sm:p-9 space-y-4 text-[16px] leading-relaxed text-[#2a221f]">
          <p>
            En cumplimiento del principio de transparencia informativa, se comunica que el sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de:
          </p>
          <ul className="space-y-2 rounded-2xl bg-[#f5ede7] p-5 text-sm font-bold text-[#100d0c]">
            <li>Titular legal: <Link href="/carlos-eden-lingan-borja/" className="underline decoration-[#c8101a]">{LEGAL_OWNER.name}</Link></li>
            <li>Domicilio: {LEGAL_OWNER.address}</li>
            <li>Correo electrónico de contacto: <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#c8101a] underline">{LEGAL_OWNER.email}</a></li>
            <li>Dominio web: {SITE_DOMAIN}</li>
          </ul>
          <p>
            Para consultas editoriales, correcciones técnicas, derechos de propiedad intelectual o asuntos legales, escríbenos directamente a{" "}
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
