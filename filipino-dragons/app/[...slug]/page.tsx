import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PageBuilder, { type CustomPageData } from "@/components/PageBuilder";
import type { NavLinkItem } from "@/components/Navbar";
import { sanityFetch } from "@/sanity/lib/client";
import { NAV_PAGES_QUERY, PAGE_BY_SLUG_QUERY } from "@/sanity/lib/queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const slugPath = slug.join("/");
  const page = await sanityFetch<CustomPageData>({
    query: PAGE_BY_SLUG_QUERY,
    params: { slug: slugPath },
  });

  if (!page) {
    return { title: "Filipino Dragons (Singapore)" };
  }

  return {
    title: `${page.title} | Filipino Dragons (Singapore)`,
    description: page.heroSubtitle || "Power. Unity. Excellence on the Water.",
  };
}

export default async function DynamicCustomPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const slugPath = slug.join("/");

  const [page, navLinks] = await Promise.all([
    sanityFetch<CustomPageData>({
      query: PAGE_BY_SLUG_QUERY,
      params: { slug: slugPath },
    }),
    sanityFetch<NavLinkItem[]>({ query: NAV_PAGES_QUERY }),
  ]);

  if (!page) {
    notFound();
  }

  return <PageBuilder page={page} navLinks={navLinks || undefined} />;
}
