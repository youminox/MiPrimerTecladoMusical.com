import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}): Promise<Metadata> {
  const { page } = await searchParams;
  const pageNum = Math.max(1, Number(page) || 1);
  return {
    title:
      pageNum > 1
        ? `Guías, Rankings y Análisis de Teclados Musicales — Página ${pageNum}`
        : `Todas las Guías y Comparativas de Teclados Musicales y Pianos Digitales`,
    description: `Explora todas las comparativas reales de Amazon, análisis de pianos digitales, teclados portátiles, MIDI y guías para aprender a tocar en ${SITE_DOMAIN}.`,
    alternates: { canonical: `${SITE_URL}/guias/` },
    robots: pageNum > 1 ? { index: false, follow: true } : { index: true, follow: true },
  };
}

export default async function GuiasPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const pageNum = Math.max(1, Number(page) || 1);
  const items = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if (a.type !== b.type) return a.type === "transactional" ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      basePath="/guias/"
      title="Guías, rankings y análisis de teclados."
      badge="Biblioteca Editorial Activa"
      description="Todas las reseñas de modelos reales de Amazon, comparativas cara a cara y tutoriales de aprendizaje actualmente publicados e indexables."
      items={items}
      currentPage={pageNum}
    />
  );
}
