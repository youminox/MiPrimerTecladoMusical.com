"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";
  const [solid, setSolid] = useState(!isHome);
  const [menuOpen, setMenuOpen] = useState(false);
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const ev = e as CustomEvent<AmazonStoreRegion>;
      if (ev.detail === "ES" || ev.detail === "US") setRegion(ev.detail);
    };
    window.addEventListener("mptm-region-change", onRegion);
    return () => window.removeEventListener("mptm-region-change", onRegion);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setSolid(true);
      return;
    }
    const update = () => {
      const stageHeight = Math.max(window.innerHeight, 1);
      const s = window.scrollY / stageHeight;
      setSolid(s > 6.5);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome]);

  const toggleRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    setUserAmazonRegion(next);
  };

  const navLinks = [
    { href: isHome ? "#recomendador" : "/recomendador/", label: "Recomendador" },
    { href: isHome ? "#pianos-88" : "/categoria/pianos-digitales-portatiles/", label: "Pianos 88" },
    { href: isHome ? "#teclados-61" : "/categoria/teclados-portatiles-principiantes/", label: "Teclados 61" },
    { href: "/categoria/aprendizaje-teoria-metodo/", label: "Aprender" },
    { href: "/guias/", label: "Guías" },
  ];

  return (
    <>
      <header className={`ravel-nav ${solid || menuOpen ? "solid" : ""}`}>
        <Link href={isHome ? "#top" : "/"} className="ravel-logo flex items-center gap-1.5">
          <span>MiPrimerTeclado</span>
          <span className="text-[#c8101a]">.</span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-[clamp(16px,2.1vw,34px)] text-[16px] lg:text-[17px] font-semibold"
        >
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[#100d0c] hover:text-[#c8101a] transition-colors"
            >
              {item.label}
            </Link>
          ))}

          <div
            role="group"
            aria-label="Tienda Amazon"
            className="inline-flex items-center rounded-full border border-[#100d0c]/20 bg-[#f5ede7]/85 p-0.5 text-[12px] font-bold"
          >
            <button
              type="button"
              onClick={() => toggleRegion("ES")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "ES" ? "bg-[#100d0c] text-[#ece0d8]" : "text-[#100d0c] hover:text-[#c8101a]"
              }`}
              title="Amazon España (charlielingan-21)"
            >
              🇪🇸 ES
            </button>
            <button
              type="button"
              onClick={() => toggleRegion("US")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "US" ? "bg-[#100d0c] text-[#ece0d8]" : "text-[#100d0c] hover:text-[#c8101a]"
              }`}
              title="Amazon USA y Latinoamérica (charlielingan-20)"
            >
              🌎 US
            </button>
          </div>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => toggleRegion(region === "ES" ? "US" : "ES")}
            className="rounded-full border border-[#100d0c]/25 bg-[#f5ede7]/90 px-2.5 py-1 text-xs font-bold text-[#100d0c]"
            aria-label="Cambiar tienda Amazon"
          >
            {region === "ES" ? "🇪🇸 ES" : "🌎 US"}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="rounded-full border border-[#100d0c]/25 bg-[#f5ede7]/90 px-3 py-1.5 text-xs font-bold text-[#100d0c]"
          >
            {menuOpen ? "✕" : "Menú"}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-x-0 top-[62px] z-35 border-b border-[#100d0c]/15 bg-[#ece0d8] px-6 py-5 shadow-xl md:hidden">
          <div className="flex flex-col gap-3 text-base font-bold">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 text-[#100d0c] hover:text-[#c8101a]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {!isHome && <div className="h-[68px]" aria-hidden="true" />}
    </>
  );
}
