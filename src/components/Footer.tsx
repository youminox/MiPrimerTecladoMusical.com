import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-[#100d0c]/15 bg-[#100d0c] text-[#ece0d8]">
      <div className="wrap py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center text-2xl sm:text-3xl font-black tracking-[-0.055em] text-[#ece0d8]">
              <span>MiPrimerTeclado</span>
              <span className="text-[#c8101a]">.</span>
            </Link>
            <p className="text-sm leading-relaxed text-[#d4c4bb] max-w-md">
              Guía independiente en español para niños, adultos, estudiantes y autodidactas que buscan elegir su primer teclado musical, piano digital, sintetizador o controlador MIDI en Amazon sin gastar de más.
            </p>
            <div className="pt-1">
              <Link href="/recomendador/" className="btn-sm">
                Abrir Recomendador Interactivo →
              </Link>
            </div>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-black uppercase tracking-widest text-[#c8101a]">
              Categorías Principales
            </p>
            <ul className="grid gap-2 text-sm text-[#d4c4bb]">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/categoria/${c.id}/`}
                    className="hover:text-white transition-colors"
                  >
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-black uppercase tracking-widest text-[#c8101a]">
              Confianza y Legal
            </p>
            <ul className="grid gap-2 text-sm text-[#d4c4bb]">
              <li>
                <Link href="/guias/" className="hover:text-white transition-colors">
                  Todas las Guías Activas
                </Link>
              </li>
              <li>
                <Link href="/mapa-del-sitio/" className="hover:text-white transition-colors">
                  Mapa del Sitio
                </Link>
              </li>
              <li>
                <Link href="/sobre-nosotros/" className="hover:text-white transition-colors">
                  Sobre Nosotros y Metodología
                </Link>
              </li>
              <li>
                <Link href="/aviso-afiliados-amazon/" className="hover:text-white transition-colors">
                  Aviso de Afiliados Amazon
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="hover:text-white transition-colors">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="hover:text-white transition-colors">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="hover:text-white transition-colors">
                  Aviso Legal y Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#cbb8ad]">
          <p>
            Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-black text-[#ece0d8] underline decoration-[#c8101a] decoration-2 underline-offset-4 hover:text-white"
            >
              {LEGAL_OWNER.name}
            </Link>
            .
          </p>
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN} · Participamos en el Programa de Afiliados de Amazon ES y Amazon US.
          </p>
        </div>
      </div>
    </footer>
  );
}
