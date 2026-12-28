import Link from "next/link";
import { ITEMS_PER_HUB_PAGE } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export default function ClusterHubView({
  basePath,
  title,
  badge,
  description,
  items,
  currentPage,
}: {
  basePath: string;
  title: string;
  badge?: string;
  description: string;
  items: ArticleCardDTO[];
  currentPage: number;
}) {
  const totalPages = Math.max(1, Math.ceil(items.length / ITEMS_PER_HUB_PAGE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const start = (safePage - 1) * ITEMS_PER_HUB_PAGE;
  const pageItems = items.slice(start, start + ITEMS_PER_HUB_PAGE);

  return (
    <section className="py-12 sm:py-16">
      <div className="wrap space-y-10">
        <div className="rounded-[2rem] border border-[#100d0c]/15 bg-[#e0d4ce] p-7 sm:p-11">
          {badge && (
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#ece0d8]">
              {badge}
            </span>
          )}
          <h1 className="mt-4 font-display text-[clamp(34px,5vw,66px)] text-[#100d0c]">
            {title}
          </h1>
          <p className="mt-3 max-w-3xl text-base sm:text-lg leading-relaxed text-[#2a221f]">
            {description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-bold text-[#4b3f3a]">
            <span>{items.length} guías activas publicadas</span>
            <span>·</span>
            <Link href="/recomendador/" className="text-[#c8101a] underline underline-offset-4">
              Usar el Recomendador Interactivo →
            </Link>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              className="mptm-card group flex flex-col overflow-hidden rounded-3xl border border-[#100d0c]/15 bg-[#f5ede7]"
            >
              {item.type === "transactional" && item.requiresImage && item.image && (
                <div className="relative overflow-hidden bg-[#e0d4ce]">
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    width={item.imageWidth || 840}
                    height={item.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-black uppercase ${
                        item.type === "transactional"
                          ? "bg-[#c8101a] text-white"
                          : "bg-[#100d0c] text-[#ece0d8]"
                      }`}
                    >
                      {item.type === "transactional" && item.transactionalSubtype
                        ? SUBTYPE_LABELS[item.transactionalSubtype]
                        : "Guía Práctica"}
                    </span>
                    <span className="text-[11px] font-bold text-[#4b3f3a]">{item.readTime}</span>
                  </div>
                  <h2 className="mt-3 text-xl font-black leading-snug tracking-[-0.03em] text-[#100d0c] group-hover:text-[#c8101a] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b3f3a] line-clamp-3">
                    {item.metaDescription}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#100d0c]/10 pt-3 text-xs font-black text-[#100d0c]">
                  <span>{item.releaseAt}</span>
                  <span className="text-[#c8101a] group-hover:translate-x-0.5 transition-transform">
                    Leer guía →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Paginación de artículos"
            className="flex flex-wrap items-center justify-center gap-2 pt-4"
          >
            {safePage > 1 && (
              <Link
                href={safePage === 2 ? basePath : `${basePath}?page=${safePage - 1}`}
                className="rounded-full border border-[#100d0c]/20 bg-white px-4 py-2 text-xs font-black text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
              >
                ← Anterior
              </Link>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={p === 1 ? basePath : `${basePath}?page=${p}`}
                aria-current={p === safePage ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-xs font-black ${
                  p === safePage
                    ? "bg-[#100d0c] text-[#ece0d8]"
                    : "border border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a]"
                }`}
              >
                {p}
              </Link>
            ))}
            {safePage < totalPages && (
              <Link
                href={`${basePath}?page=${safePage + 1}`}
                className="rounded-full border border-[#100d0c]/20 bg-white px-4 py-2 text-xs font-black text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
              >
                Siguiente →
              </Link>
            )}
          </nav>
        )}
      </div>
    </section>
  );
}
