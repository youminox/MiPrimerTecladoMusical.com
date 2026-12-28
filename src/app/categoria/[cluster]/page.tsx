import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ cluster: string }>;
  searchParams: Promise<{ page?: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId } = await params;
  const { page } = await searchParams;
  const cluster = getClusterById(clusterId);
  if (!cluster) return { title: "Categoría no encontrada", robots: { index: false, follow: false } };

  const pageNum = Math.max(1, Number(page) || 1);
  return {
    title: pageNum > 1 ? `${cluster.seoTitle} — Página ${pageNum}` : cluster.seoTitle,
    description: cluster.seoDescription,
    alternates: { canonical: `${SITE_URL}/categoria/${cluster.id}/` },
    robots: pageNum > 1 ? { index: false, follow: true } : { index: true, follow: true },
  };
}

export default async function ClusterPage({
  params,
  searchParams,
}: {
  params: Promise<{ cluster: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { cluster: clusterId } = await params;
  const { page } = await searchParams;
  const cluster = getClusterById(clusterId);
  if (!cluster) notFound();

  const items = getPublishedArticlesByCluster(cluster.id);
  const pageNum = Math.max(1, Number(page) || 1);

  return (
    <ClusterHubView
      basePath={`/categoria/${cluster.id}/`}
      title={cluster.name}
      badge={`${cluster.icon} ${cluster.badge}`}
      description={cluster.description}
      items={items}
      currentPage={pageNum}
    />
  );
}
