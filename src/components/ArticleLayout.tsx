import Link from "next/link";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonLiveComparisonBlock from "@/components/AmazonLiveComparisonBlock";
import { getClusterById, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO, type ArticleData, type ArticleTable } from "@/lib/types";

function stripStaticPriceColumns(table: ArticleTable): ArticleTable {
  const keepIndices = table.headers
    .map((h, i) => (/precio/i.test(h) ? -1 : i))
    .filter((i) => i >= 0);
  if (keepIndices.length === table.headers.length || keepIndices.length === 0) {
    return table;
  }
  return {
    ...table,
    headers: keepIndices.map((i) => table.headers[i]),
    rows: table.rows.map((row) => keepIndices.map((i) => row[i] ?? "")),
  };
}

function slugifyId(text: string, idx: number): string {
  const base = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return base || `seccion-${idx + 1}`;
}

export default function ArticleLayout({
  article,
  related,
  isPublished,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
  isPublished: boolean;
}) {
  const cluster = getClusterById(article.cluster);
  const showImage = Boolean(
    article.type === "transactional" && article.requiresImage && article.image
  );

  const tocItems: { id: string; label: string }[] = [];
  if (article.comparisonTable?.rows?.length) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.type === "transactional"
          ? article.transactionalSubtype === "single-product"
            ? "Análisis del modelo y alternativas"
            : article.transactionalSubtype === "vs-comparison"
              ? "Modelos enfrentados en Amazon"
              : "Modelos recomendados en Amazon"
          : "Instrumento recomendado en Amazon",
    });
  }
  article.sections.forEach((sec, idx) => {
    tocItems.push({ id: sec.id || slugifyId(sec.heading, idx), label: sec.heading });
  });
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const schemaGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        ...(cluster
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: cluster.shortName,
                item: `${SITE_URL}/categoria/${cluster.id}/`,
              },
              { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
            ]
          : [{ "@type": "ListItem", position: 2, name: article.title, item: canonicalUrl }]),
      ],
    },
    {
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      inLanguage: "es",
      datePublished: article.publishedAt || article.releaseAt,
      dateModified: article.updatedAt || article.releaseAt,
      mainEntityOfPage: canonicalUrl,
      ...(showImage && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
      author: {
        "@type": "Person",
        name: LEGAL_OWNER.name,
        alternateName: LEGAL_OWNER.shortName,
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  ];

  if (
    article.type === "transactional" &&
    article.products &&
    article.products.length > 1 &&
    (article.transactionalSubtype === "top-ranking" ||
      article.transactionalSubtype === "product-type" ||
      article.transactionalSubtype === "brand" ||
      article.transactionalSubtype === "vs-comparison")
  ) {
    schemaGraph.push({
      "@type": "ItemList",
      name: article.title,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": schemaGraph }),
        }}
      />

      <article className="pb-20">
        {/* Dual Editorial Header: With Photo (Top 20 Day-1) vs Crisp Typographic Header (0-image) */}
        <header className="border-b border-[#100d0c]/15 bg-[#e0d4ce] pt-8 pb-10 sm:pt-12 sm:pb-14">
          <div className="wrap">
            <nav
              aria-label="Migas de pan"
              className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#4b3f3a]"
            >
              <Link href="/" className="hover:text-[#c8101a]">
                Inicio
              </Link>
              <span>/</span>
              {cluster && (
                <>
                  <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#c8101a]">
                    {cluster.shortName}
                  </Link>
                  <span>/</span>
                </>
              )}
              <span className="text-[#100d0c] line-clamp-1">{article.title}</span>
            </nav>

            {!isPublished && (
              <div className="mt-4 rounded-2xl border border-[#7a4a00]/30 bg-[#f5ede7] px-4 py-2.5 text-xs font-bold text-[#7a4a00]">
                Artículo programado en bóveda ISR · Fecha prevista de publicación: {article.releaseAt}.
              </div>
            )}

            <div
              className={`mt-6 grid gap-8 ${
                showImage ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"
              }`}
            >
              <div className={showImage ? "min-w-0 lg:col-span-7" : ""}>
                <div className="flex flex-wrap items-center gap-2">
                  {cluster && (
                    <Link
                      href={`/categoria/${cluster.id}/`}
                      className="rounded-full bg-[#100d0c] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#ece0d8]"
                    >
                      {cluster.icon} {cluster.shortName}
                    </Link>
                  )}
                  {article.type === "transactional" && article.transactionalSubtype ? (
                    <span className="rounded-full bg-[#c8101a] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-white">
                      {SUBTYPE_LABELS[article.transactionalSubtype]}
                    </span>
                  ) : (
                    <span className="rounded-full border border-[#100d0c]/20 bg-[#f5ede7] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#0a2a9c]">
                      Guía Práctica
                    </span>
                  )}
                </div>

                <h1 className="mt-4 font-display text-[clamp(32px,4.5vw,58px)] text-[#100d0c]">
                  {article.title}
                </h1>

                <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#2a221f]">
                  {article.metaDescription}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-[#4b3f3a]">
                  <span>
                    Por{" "}
                    <Link
                      href="/carlos-eden-lingan-borja/"
                      className="text-[#100d0c] underline decoration-[#c8101a] underline-offset-4 hover:text-[#c8101a]"
                    >
                      Equipo {SITE_DOMAIN} ({LEGAL_OWNER.shortName})
                    </Link>
                  </span>
                  <span>·</span>
                  <time dateTime={article.publishedAt || article.releaseAt}>
                    Actualizado: {article.updatedAt || article.releaseAt}
                  </time>
                  <span>·</span>
                  <span>{article.readTime}</span>
                </div>

                {article.keyboardSpecBadge && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {article.keyboardSpecBadge.keys && (
                      <span className="rounded-xl bg-[#f5ede7] px-3 py-1.5 text-xs font-black text-[#100d0c]">
                        🎹 {article.keyboardSpecBadge.keys}
                      </span>
                    )}
                    {article.keyboardSpecBadge.action && (
                      <span className="rounded-xl bg-[#f5ede7] px-3 py-1.5 text-xs font-black text-[#7a4a00]">
                        ⚖️ {article.keyboardSpecBadge.action}
                      </span>
                    )}
                    {article.keyboardSpecBadge.polyphony && (
                      <span className="rounded-xl bg-[#f5ede7] px-3 py-1.5 text-xs font-black text-[#0a2a9c]">
                        🔊 {article.keyboardSpecBadge.polyphony}
                      </span>
                    )}
                    {article.keyboardSpecBadge.idealFor && (
                      <span className="rounded-xl bg-[#f5ede7] px-3 py-1.5 text-xs font-black text-[#100d0c]">
                        🎯 {article.keyboardSpecBadge.idealFor}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {showImage && article.image && (
                <div className="min-w-0 lg:col-span-5">
                  <div className="overflow-hidden rounded-3xl border border-[#100d0c]/15 bg-[#f5ede7] shadow-xl">
                    <img
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      width={article.imageWidth || 840}
                      height={article.imageHeight || 560}
                      fetchPriority="high"
                      className="aspect-[3/2] w-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="wrap mt-10 grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8 space-y-10">
            {/* Transparent Affiliate Disclosure */}
            <div className="rounded-2xl border border-[#100d0c]/12 bg-[#f5ede7] px-4 py-3 text-xs leading-relaxed text-[#4b3f3a]">
              <strong className="text-[#100d0c]">Transparencia editorial:</strong> {SITE_DOMAIN}{" "}
              participa en el Programa de Afiliados de Amazon España y Amazon USA/Latinoamérica. Si
              compras a través de nuestros enlaces podemos recibir una pequeña comisión sin coste
              adicional para ti.{" "}
              <Link
                href="/aviso-afiliados-amazon/"
                className="font-bold text-[#c8101a] underline underline-offset-2"
              >
                Más información
              </Link>
              .
            </div>

            {/* Direct Answer / Quick Verdict Box (Featured Snippet & Retention) */}
            <section
              aria-label="Veredicto rápido"
              className="rounded-3xl border-l-4 border-[#c8101a] bg-white p-6 sm:p-7 shadow-sm"
            >
              <p className="text-xs font-black uppercase tracking-widest text-[#c8101a]">
                {article.type === "transactional"
                  ? "Veredicto Rápido y Puntos Clave"
                  : "Respuesta Directa"}
              </p>
              <p className="mt-2.5 text-[17px] leading-relaxed font-semibold text-[#100d0c]">
                {article.directAnswer}
              </p>
            </section>

            {/* Mobile TOC */}
            {tocItems.length > 0 && (
              <nav
                aria-label="Tabla de contenidos"
                className="rounded-3xl border border-[#100d0c]/15 bg-[#f5ede7] p-5 lg:hidden"
              >
                <p className="text-xs font-black uppercase tracking-wider text-[#100d0c]">
                  Índice de contenidos
                </p>
                <ol className="mt-3 space-y-2 text-sm font-bold text-[#4b3f3a]">
                  {tocItems.map((item, idx) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="hover:text-[#c8101a]">
                        {idx + 1}. {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {/* Comparison Table Above the Fold (static price columns stripped for strict Amazon compliance) */}
            {article.comparisonTable && article.comparisonTable.rows.length > 0 && (() => {
              const cleanTable = stripStaticPriceColumns(article.comparisonTable);
              return (
                <section id="tabla-comparativa" className="scroll-mt-24 space-y-4">
                  <h2 className="text-2xl sm:text-3xl font-black tracking-[-0.04em] text-[#100d0c]">
                    {cleanTable.caption || "Tabla comparativa rápida"}
                  </h2>
                  <div className="overflow-x-auto rounded-3xl border border-[#100d0c]/15 bg-white shadow-sm">
                    <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="bg-[#100d0c] text-[#ece0d8]">
                          {cleanTable.headers.map((h, i) => (
                            <th key={i} className="px-4 py-3.5 font-black text-xs uppercase tracking-wider">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {cleanTable.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="border-t border-[#100d0c]/10 odd:bg-white even:bg-[#f5ede7]/55"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 ${
                                  cIdx === 0 ? "font-black text-[#100d0c]" : "text-[#2a221f]"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              );
            })()}

            {/* Products Analyzed on Amazon (Live ES Creators API + Tarjetas / Tabla Comparativa toggle) */}
            {article.products && article.products.length > 0 && (
              <AmazonLiveComparisonBlock
                products={article.products}
                heading={
                  article.type === "transactional"
                    ? article.transactionalSubtype === "single-product"
                      ? "Ficha del modelo protagonista y alternativas en Amazon"
                      : article.transactionalSubtype === "vs-comparison"
                        ? "Comparativa cara a cara en Amazon"
                        : "Análisis de los mejores modelos en Amazon"
                    : "Instrumento y equipo recomendado en Amazon"
                }
              />
            )}

            {/* Deep Editorial Sections */}
            {article.sections.map((sec, idx) => {
              const secId = sec.id || slugifyId(sec.heading, idx);
              return (
                <section key={secId} id={secId} className="scroll-mt-24 space-y-4">
                  {sec.level === 3 ? (
                    <h3 className="text-xl sm:text-2xl font-black tracking-[-0.035em] text-[#100d0c]">
                      {sec.heading}
                    </h3>
                  ) : (
                    <h2 className="text-2xl sm:text-3xl font-black tracking-[-0.04em] text-[#100d0c]">
                      {sec.heading}
                    </h2>
                  )}

                  {sec.paragraphs?.map((para, pIdx) => (
                    <p key={pIdx} className="text-[17px] leading-[1.68] text-[#2a221f]">
                      {para}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2.5 rounded-2xl border border-[#100d0c]/12 bg-[#f5ede7] p-5 text-[16px] text-[#100d0c]">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex gap-2.5">
                          <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#c8101a]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <div className="rounded-2xl border border-[#0a2a9c]/25 bg-white p-5">
                      <p className="text-xs font-black uppercase tracking-wider text-[#0a2a9c]">
                        💡 {sec.callout.label}
                      </p>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-[#100d0c]">
                        {sec.callout.text}
                      </p>
                    </div>
                  )}

                  {sec.table && sec.table.rows.length > 0 && (() => {
                    const cleanSecTable = stripStaticPriceColumns(sec.table);
                    return (
                      <div className="overflow-x-auto rounded-3xl border border-[#100d0c]/15 bg-white shadow-sm">
                        <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                          {cleanSecTable.caption && (
                            <caption className="px-4 py-2.5 text-left text-xs font-black uppercase tracking-wider text-[#4b3f3a]">
                              {cleanSecTable.caption}
                            </caption>
                          )}
                          <thead>
                            <tr className="bg-[#100d0c] text-[#ece0d8]">
                              {cleanSecTable.headers.map((h, hi) => (
                                <th key={hi} className="px-4 py-3 text-xs font-black uppercase">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {cleanSecTable.rows.map((r, ri) => (
                              <tr
                                key={ri}
                                className="border-t border-[#100d0c]/10 odd:bg-white even:bg-[#f5ede7]/55"
                              >
                                {r.map((c, ci) => (
                                  <td
                                    key={ci}
                                    className={`px-4 py-3 ${
                                      ci === 0 ? "font-black text-[#100d0c]" : "text-[#2a221f]"
                                    }`}
                                  >
                                    {c}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  })()}
                </section>
              );
            })}

            {/* Buyers Guide */}
            {article.buyersGuide && (
              <section
                id="guia-de-compra"
                className="scroll-mt-24 rounded-3xl border border-[#100d0c]/15 bg-white p-6 sm:p-8 space-y-4"
              >
                <span className="text-xs font-black uppercase tracking-wider text-[#7a4a00]">
                  Criterios de Compra
                </span>
                <h2 className="text-2xl sm:text-3xl font-black tracking-[-0.04em] text-[#100d0c]">
                  {article.buyersGuide.heading}
                </h2>
                {article.buyersGuide.paragraphs.map((p, i) => (
                  <p key={i} className="text-[16px] leading-[1.68] text-[#2a221f]">
                    {p}
                  </p>
                ))}
              </section>
            )}

            {/* FAQs Accordion */}
            {article.faqs && article.faqs.length > 0 && (
              <section id="preguntas-frecuentes" className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl sm:text-3xl font-black tracking-[-0.04em] text-[#100d0c]">
                  Preguntas frecuentes
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((faq, idx) => (
                    <details
                      key={idx}
                      open={idx === 0}
                      className="group rounded-2xl border border-[#100d0c]/15 bg-white p-5"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-black text-[#100d0c]">
                        <span>{faq.question}</span>
                        <span className="text-[#c8101a] transition-transform group-open:rotate-45 text-xl leading-none">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-[15px] leading-relaxed text-[#4b3f3a]">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* E-E-A-T Editorial Box */}
            <aside className="rounded-3xl border border-[#100d0c]/15 bg-[#100d0c] p-6 sm:p-7 text-[#ece0d8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-[#c8101a]">
                  Metodología y Autoría Editorial
                </p>
                <p className="mt-1 text-base font-black">
                  {LEGAL_OWNER.name} ({LEGAL_OWNER.shortName}) · {SITE_DOMAIN}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#d4c4bb] max-w-xl">
                  Evaluamos fichas técnicas oficiales, acción de teclas, polifonía real y compatibilidad de accesorios en Amazon España y USA/Latam para ayudarte a comprar con criterio.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <Link
                  href="/sobre-nosotros/"
                  className="rounded-full border border-white/25 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
                >
                  Cómo evaluamos
                </Link>
                <Link href="/recomendador/" className="btn-sm">
                  Usar recomendador
                </Link>
              </div>
            </aside>
          </div>

          {/* Sticky Sidebar (Desktop TOC + Recommender CTA + Related Published Articles) */}
          <aside className="min-w-0 lg:col-span-4 space-y-6">
            <div className="lg:sticky lg:top-24 space-y-6">
              {tocItems.length > 0 && (
                <nav
                  aria-label="Tabla de contenidos escritorio"
                  className="hidden lg:block rounded-3xl border border-[#100d0c]/15 bg-[#f5ede7] p-6"
                >
                  <p className="text-xs font-black uppercase tracking-wider text-[#c8101a]">
                    En esta guía
                  </p>
                  <ol className="mt-3 space-y-2 text-sm font-bold text-[#2a221f]">
                    {tocItems.map((item, idx) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="hover:text-[#c8101a] transition-colors block py-0.5"
                        >
                          {idx + 1}. {item.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              <div className="rounded-3xl bg-[#100d0c] p-6 text-[#ece0d8] space-y-3">
                <span className="inline-block rounded-full bg-[#c8101a] px-3 py-0.5 text-[11px] font-black uppercase text-white">
                  Herramienta Gratis
                </span>
                <p className="text-2xl font-black tracking-tight leading-tight">
                  ¿Aún dudas qué teclado comprar?
                </p>
                <p className="text-xs leading-relaxed text-[#d4c4bb]">
                  Indica tu edad, presupuesto, teclas y espacio en nuestro Recomendador Interactivo y obtén tu modelo exacto en 30 segundos.
                </p>
                <Link href="/recomendador/" className="btn-sm w-full">
                  Abrir Recomendador →
                </Link>
              </div>

              {related.length > 0 && (
                <div className="rounded-3xl border border-[#100d0c]/15 bg-white p-6 space-y-4">
                  <p className="text-xs font-black uppercase tracking-wider text-[#100d0c]">
                    Guías y Comparativas Relacionadas
                  </p>
                  <ul className="space-y-3">
                    {related.map((r) => (
                      <li key={r.slug} className="border-b border-[#100d0c]/10 pb-3 last:border-0 last:pb-0">
                        <Link
                          href={`/${r.slug}/`}
                          className="group block space-y-1"
                        >
                          <span className="text-[11px] font-black uppercase text-[#c8101a]">
                            {r.type === "transactional" && r.transactionalSubtype
                              ? SUBTYPE_LABELS[r.transactionalSubtype]
                              : "Guía Práctica"}
                          </span>
                          <p className="text-sm font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a] transition-colors">
                            {r.title}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
