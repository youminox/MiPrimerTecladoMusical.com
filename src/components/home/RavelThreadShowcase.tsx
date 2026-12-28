"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

interface ShowcasePhoto {
  slug: string;
  image: string | null;
  alt: string;
}

export default function RavelThreadShowcase({
  pianoPhoto,
  keyboardPhoto,
}: {
  pianoPhoto: ShowcasePhoto;
  keyboardPhoto: ShowcasePhoto;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const media1Ref = useRef<HTMLDivElement | null>(null);
  const media2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sec = sectionRef.current;
    const svg = svgRef.current;
    const path = pathRef.current;
    if (!sec || !svg || !path) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let totalLen = 0;
    let secTop = 0;
    let secHeight = 1;
    let rafId = 0;

    const buildThread = () => {
      const rect = sec.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      secTop = rect.top + window.scrollY;
      secHeight = Math.max(1, H);

      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.setAttribute("width", String(W));
      svg.setAttribute("height", String(H));

      const isMobile = W <= 760;
      const startX = isMobile ? W - 9 : W - 26;
      const pts: [number, number][] = [[startX, 0]];

      const pushCenter = (el: HTMLDivElement | null) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const cx = r.left - rect.left + r.width / 2;
        const cy = r.top - rect.top + r.height / 2;
        if (isMobile) {
          pts.push([W - 9, Math.max(20, cy - r.height * 0.45)]);
          pts.push([cx, cy]);
          pts.push([W - 9, cy + r.height * 0.48]);
        } else {
          pts.push([cx, cy]);
        }
      };

      pushCenter(media1Ref.current);
      pushCenter(media2Ref.current);
      pts.push([isMobile ? W - 9 : W * 0.5, H]);

      let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const [x0, y0] = pts[i];
        const [x1, y1] = pts[i + 1];
        const m = (y1 - y0) * 0.55;
        d += ` C ${x0.toFixed(1)} ${(y0 + m).toFixed(1)}, ${x1.toFixed(1)} ${(y1 - m).toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)}`;
      }

      path.setAttribute("d", d);
      path.setAttribute("stroke-width", String(Math.max(5, W * 0.0065)));
      totalLen = path.getTotalLength();
      path.style.strokeDasharray = `${totalLen}`;

      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
      } else {
        updateProgress();
      }
    };

    const updateProgress = () => {
      if (reducedMotion || totalLen <= 0) return;
      const progress = Math.max(
        0,
        Math.min(1, (window.scrollY + window.innerHeight * 0.72 - secTop) / secHeight)
      );
      path.style.strokeDashoffset = String((totalLen * (1 - progress)).toFixed(1));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateProgress();
      });
    };

    buildThread();
    window.addEventListener("resize", buildThread, { passive: true });
    window.addEventListener("load", buildThread);
    window.addEventListener("scroll", onScroll, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(buildThread);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", buildThread);
      window.removeEventListener("load", buildThread);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="instrumentos"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#ece0d8] py-[clamp(96px,11vw,180px)] px-[var(--pad)]"
    >
      {/* Self-drawing Ravel red sound-thread behind rows */}
      <svg
        id="yarn"
        ref={svgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      >
        <path
          ref={pathRef}
          fill="none"
          stroke="#c8101a"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px]">
        <h2 className="font-display text-[clamp(44px,8.2vw,148px)] text-[#100d0c]">
          Dos mundos.
          <br />
          Un mismo inicio.
        </h2>

        {/* Row 1: 88 Weighted Digital Pianos (Photo Left, Text Right) */}
        <article
          id="pianos-88"
          className="ravel-row mt-[clamp(56px,7vw,120px)] grid items-center gap-[clamp(24px,5vw,90px)] md:grid-cols-2"
        >
          <div
            ref={media1Ref}
            className="overflow-hidden rounded-[2rem] border border-[#100d0c]/15 bg-[#f5ede7] shadow-xl"
          >
            {pianoPhoto.image ? (
              <img
                src={pianoPhoto.image}
                alt={pianoPhoto.alt}
                width={840}
                height={560}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
            ) : (
              <div className="aspect-[3/2] w-full bg-gradient-to-br from-[#231914] to-[#7a4a00] p-8 flex flex-col justify-end text-[#ece0d8]">
                <span className="text-xs font-black uppercase tracking-widest text-[#e6c5a3]">
                  Acción Martillo Graduada
                </span>
                <p className="mt-2 text-3xl font-black tracking-tight">88 teclas contrapesadas.</p>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-[clamp(40px,6vw,108px)] text-[#100d0c]">
              88 teclas contrapesadas.
            </h3>
            <p className="mt-[1em] max-w-[24em] text-[clamp(18px,1.55vw,24px)] leading-snug text-[#2a221f]">
              Peso real de graves a agudos, sensibilidad expresiva y polifonía amplia. La elección obligada si quieres estudiar piano en serio con modelos como Roland FP-10, Yamaha P-145 o Korg B2.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <Link href={`/${pianoPhoto.slug}/`} className="btn">
                Ver ranking 88 teclas
              </Link>
              <Link href="/categoria/pianos-digitales-portatiles/" className="more">
                Explorar todos los pianos
              </Link>
            </div>
          </div>
        </article>

        {/* Row 2: 61 Touch-Sensitive Portable Keyboards (Text Left, Photo Right on Desktop) */}
        <article
          id="teclados-61"
          className="ravel-row mt-[clamp(64px,8vw,136px)] grid items-center gap-[clamp(24px,5vw,90px)] md:grid-cols-2"
        >
          <div
            ref={media2Ref}
            className="overflow-hidden rounded-[2rem] border border-[#100d0c]/15 bg-[#f5ede7] shadow-xl md:order-2"
          >
            {keyboardPhoto.image ? (
              <img
                src={keyboardPhoto.image}
                alt={keyboardPhoto.alt}
                width={840}
                height={560}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
            ) : (
              <div className="aspect-[3/2] w-full bg-gradient-to-br from-[#0a2a9c] to-[#100d0c] p-8 flex flex-col justify-end text-[#ece0d8]">
                <span className="text-xs font-black uppercase tracking-widest text-[#b6c8ff]">
                  Ligero y Expresivo
                </span>
                <p className="mt-2 text-3xl font-black tracking-tight">61 teclas sensibles.</p>
              </div>
            )}
          </div>

          <div className="space-y-4 md:pl-[clamp(0px,4vw,72px)]">
            <h3 className="font-display text-[clamp(40px,6vw,108px)] text-[#100d0c]">
              61 teclas sensibles.
            </h3>
            <p className="mt-[1em] max-w-[24em] text-[clamp(18px,1.55vw,24px)] leading-snug text-[#2a221f]">
              Ligeros, portátiles y llenos de ritmos y sonidos para niños, adultos autodidactas o espacios compactos. Destacan Yamaha PSR-E383, Casio Casiotone CT-S300 y Roland GO:KEYS 3.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <Link href={`/${keyboardPhoto.slug}/`} className="btn">
                Ver ranking principiantes
              </Link>
              <Link href="/categoria/teclados-portatiles-principiantes/" className="more">
                Ver todos los teclados
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
