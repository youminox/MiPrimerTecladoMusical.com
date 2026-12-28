import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial — ${SITE_DOMAIN}`,
  description: `Cómo investigamos, comparamos y evaluamos pianos digitales, teclados portátiles, sintetizadores y accesorios en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-8">
        <div className="rounded-[2rem] border border-[#100d0c]/15 bg-[#e0d4ce] p-7 sm:p-10">
          <h1 className="font-display text-4xl sm:text-5xl text-[#100d0c]">
            Sobre Nosotros y Cómo Evaluamos los Instrumentos.
          </h1>
          <p className="mt-3 text-base text-[#2a221f]">
            {SITE_DOMAIN} es una publicación independiente en español propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-black underline decoration-[#c8101a]">
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}), dedicada a orientar a estudiantes, familias y aficionados en la elección y aprendizaje del piano y teclado musical.
          </p>
        </div>

        <div className="rounded-3xl border border-[#100d0c]/15 bg-white p-7 sm:p-9 space-y-5 text-[16px] leading-relaxed text-[#2a221f]">
          <h2 className="text-2xl font-black text-[#100d0c]">Nuestra Metodología de Análisis</h2>
          <p>
            No publicamos fichas copiadas ni recomendaciones basadas en margen comercial. Cada comparativa y análisis individual de un teclado o piano digital disponible en Amazon España y Amazon USA/Latinoamérica se apoya en cinco criterios verificables:
          </p>
          <ul className="space-y-2.5 pl-5 list-disc">
            <li><strong>Acción mecánica real del teclado:</strong> diferenciamos claramente entre teclas ligeras sin sensibilidad, teclas sensibles a la velocidad (touch response), semicontrapesadas y mecanismos de acción de martillo graduada (PHA-4, GHC, GHS, NH, RHC II).</li>
            <li><strong>Polifonía y motor de sonido:</strong> revisamos cuántas voces reales soporta el instrumento (32, 48, 64, 128 o 256 notas) para evitar cortes de sonido al tocar con pedal de sustain.</li>
            <li><strong>Conectividad moderna de estudio:</strong> comprobamos USB-MIDI, USB Audio, Bluetooth MIDI/Audio, doble salida de auriculares y compatibilidad con apps educativas (Simply Piano, Flowkey, Skoove, Smart Pianist, Casio Music Space).</li>
            <li><strong>Coste total real con accesorios:</strong> advertimos con honestidad qué modelos se venden sin soporte, sin banqueta o con pedal básico de plástico, calculando el presupuesto real final.</li>
            <li><strong>Relación durabilidad-precio y experiencia de compradores:</strong> contrastamos especificaciones oficiales de fabricantes (Yamaha, Roland, Casio, Korg, Kawai, Alesis, Donner, Arturia, Akai) con feedback real de estudiantes y profesores.</li>
          </ul>
          <p>
            Si detectas cualquier especificación que debamos actualizar o quieres proponer un modelo para analizar, escríbenos directamente a{" "}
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
