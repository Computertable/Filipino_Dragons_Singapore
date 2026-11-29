import IBMContent, { type IBMSettings } from "@/components/IBMContent";
import type { NavLinkItem } from "@/components/Navbar";
import { sanityFetch } from "@/sanity/lib/client";
import { NAV_PAGES_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";

export default async function IBMPage() {
  const [settings, navLinks] = await Promise.all([
    sanityFetch<IBMSettings>({ query: SITE_SETTINGS_QUERY }),
    sanityFetch<NavLinkItem[]>({ query: NAV_PAGES_QUERY }),
  ]);

  return <IBMContent settings={settings} navLinks={navLinks || undefined} />;
}
