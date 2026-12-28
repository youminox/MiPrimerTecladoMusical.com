import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-20">
      <div className="wrap max-w-2xl text-center space-y-5">
        <p className="text-xs font-black uppercase tracking-widest text-[#c8101a]">Error 404</p>
        <h1 className="font-display text-5xl sm:text-7xl text-[#100d0c]">
          Nota fuera de escala.
        </h1>
        <p className="text-base text-[#4b3f3a]">
          La página que buscas no existe o fue movida. Puedes volver al inicio o usar nuestro Recomendador Interactivo para encontrar tu teclado ideal.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link href="/" className="btn-sm">
            Ir al inicio
          </Link>
          <Link href="/recomendador/" className="more">
            Abrir recomendador
          </Link>
        </div>
      </div>
    </section>
  );
}
