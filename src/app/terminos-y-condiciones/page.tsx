import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Términos y Condiciones — ${SITE_DOMAIN}`,
  description: `Condiciones de uso, propiedad intelectual y exención de responsabilidad de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2rem] border border-[#100d0c]/15 bg-[#e0d4ce] p-7 sm:p-10">
          <h1 className="font-display text-4xl sm:text-5xl text-[#100d0c]">
            Términos y Condiciones de Uso.
          </h1>
        </div>
        <div className="rounded-3xl border border-[#100d0c]/15 bg-white p-7 sm:p-9 space-y-4 text-[16px] leading-relaxed text-[#2a221f]">
          <p>
            El acceso y uso de <strong>{SITE_DOMAIN}</strong>, titularidad de <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address}, correo{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-black text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            ), implica la aceptación de estos términos de uso.
          </p>
          <h2 className="text-xl font-black text-[#100d0c] pt-2">1. Naturaleza informativa</h2>
          <p>
            Todas las reseñas, comparativas, guías de aprendizaje musical y resultados del Recomendador Interactivo tienen carácter orientativo y educativo. {SITE_DOMAIN} no vende instrumentos directamente ni gestiona pedidos, envíos o garantías; las compras realizadas a través de enlaces de afiliado se formalizan directamente con Amazon o los vendedores oficiales de su plataforma.
          </p>
          <h2 className="text-xl font-black text-[#100d0c] pt-2">2. Propiedad intelectual y marcas</h2>
          <p>
            Los textos, diseño, herramientas interactivas y estructura de {SITE_DOMAIN} pertenecen a {LEGAL_OWNER.name}. Las marcas comerciales mencionadas (Yamaha, Casio, Roland, Korg, Kawai, Alesis, Donner, Arturia, Akai, Novation, M-Audio, Amazon, entre otras) pertenecen a sus respectivos propietarios y se citan exclusivamente con fines descriptivos y comparativos.
          </p>
        </div>
      </div>
    </section>
  );
}
