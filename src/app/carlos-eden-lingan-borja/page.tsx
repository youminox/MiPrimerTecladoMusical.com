import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${LEGAL_OWNER.name} (${LEGAL_OWNER.shortName}) — Propietario de ${SITE_DOMAIN}`,
  description: `Conoce a ${LEGAL_OWNER.name} (${LEGAL_OWNER.shortName}), propietario legal, fundador y responsable editorial de ${SITE_DOMAIN}, nuestra misión musical y contacto directo.`,
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
};

export default function CarlosEdenLinganBorjaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    inLanguage: "es",
    mainEntity: {
      "@type": "Person",
      name: LEGAL_OWNER.name,
      alternateName: LEGAL_OWNER.shortName,
      jobTitle: "Fundador, Propietario Legal y Responsable Editorial",
      email: LEGAL_OWNER.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lima",
        addressCountry: "PE",
      },
      sameAs: ["https://charlielingan.com"],
      worksFor: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="py-12 sm:py-16">
        <div className="wrap max-w-4xl space-y-8">
          <div className="rounded-[2.25rem] border border-[#100d0c]/15 bg-[#e0d4ce] p-7 sm:p-11">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#ece0d8]">
              Transparencia Editorial · Propietario Legal
            </span>
            <h1 className="mt-4 font-display text-4xl sm:text-6xl text-[#100d0c]">
              {LEGAL_OWNER.name}.
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#2a221f]">
              Propietario legal, fundador y responsable editorial de <strong>{SITE_DOMAIN}</strong>, domiciliado en {LEGAL_OWNER.address}. Esta página acredita con total claridad la titularidad del proyecto cumpliendo las directrices de calidad E-E-A-T de Google, la revisión de Google AdSense y el Acuerdo Operativo de Amazon Afiliados.
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#100d0c]/15 bg-white p-7 sm:p-9 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-black tracking-[-0.04em] text-[#100d0c]">
              Por qué Charlie Lingan creó {SITE_DOMAIN}
            </h2>
            <p className="text-[16px] leading-relaxed text-[#2a221f]">
              Soy <strong>{LEGAL_OWNER.name}</strong> (conocido en el ámbito digital y empresarial como <strong>Charlie Lingan</strong>) y fundé <strong>{SITE_DOMAIN}</strong> con un objetivo muy concreto: ayudar a niños, padres, jóvenes, adultos principiantes y aficionados hispanohablantes a elegir bien su primer teclado musical o piano digital y a disfrutar aprendiendo desde casa sin frustración ni compras equivocadas.
            </p>
            <p className="text-[16px] leading-relaxed text-[#2a221f]">
              Cuando buscas tu primer instrumento es muy frecuente confundirse entre teclas sin sensibilidad, teclas semicontrapesadas y acción de martillo graduada de 88 teclas, o comprar un piano portátil sin saber qué soporte, banqueta o pedal de sustain con la polaridad adecuada necesitas. Por eso construimos nuestro recomendador interactivo y guías honestas sobre modelos reales de Yamaha, Casio, Roland, Korg, Alesis, Donner y Arturia disponibles en Amazon España y Amazon USA/Latinoamérica.
            </p>
            <p className="text-[16px] leading-relaxed text-[#2a221f]">
              Puedes conocer más sobre mi trabajo, visión emprendedora y trayectoria digital en mi web oficial{" "}
              <a
                href="https://charlielingan.com"
                className="font-black text-[#c8101a] underline decoration-[#c8101a]/60 underline-offset-4 hover:text-[#100d0c]"
              >
                charlielingan.com
              </a>
              .
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#100d0c]/15 bg-white p-7 sm:p-9 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-black tracking-[-0.04em] text-[#100d0c]">
              Trayectoria y Respaldo Empresarial
            </h2>
            <p className="text-[16px] leading-relaxed text-[#2a221f]">
              Además de desarrollar guías especializadas y herramientas útiles para lectores en español, cuento con respaldo empresarial y experiencia real en comercio electrónico, operación de marca y atención al cliente a través de mis proyectos:
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-[#100d0c]/12 bg-[#f5ede7] p-5">
                <p className="text-xl font-black text-[#100d0c]">You Minox</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4b3f3a]">
                  Proyecto empresarial especializado en comercio electrónico, posicionamiento de marca y operación directa orientada al cliente.
                </p>
              </div>
              <div className="rounded-3xl border border-[#100d0c]/12 bg-[#f5ede7] p-5">
                <p className="text-xl font-black text-[#100d0c]">Venzzio</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4b3f3a]">
                  Iniciativa comercial centrada en experiencia de compra digital, curaduría de catálogo y crecimiento sostenible.
                </p>
              </div>
              <div className="rounded-3xl border border-[#100d0c]/12 bg-[#f5ede7] p-5">
                <p className="text-xl font-black text-[#100d0c]">Proflimsa</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4b3f3a]">
                  Respaldo operativo y empresarial enfocado en estándares de calidad, abastecimiento y servicio en Perú.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-[#100d0c] p-7 sm:p-9 text-[#ece0d8] space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Contacto Directo con el Propietario
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#d4c4bb]">
              Si tienes alguna duda sobre qué teclado musical o piano digital encaja con tu caso, deseas sugerir una comparativa o necesitas comunicarte conmigo por cualquier asunto editorial o legal relacionado con <strong>{SITE_DOMAIN}</strong>, puedes escribirme directamente a mi correo electrónico:
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="btn-sm"
              >
                ✉ {LEGAL_OWNER.email}
              </a>
              <Link
                href="/sobre-nosotros/"
                className="rounded-full border border-white/25 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                Metodología Editorial
              </Link>
              <Link
                href="/aviso-afiliados-amazon/"
                className="rounded-full border border-white/25 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                Aviso de Afiliados Amazon
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
