import IBMContent, { type IBMSettings } from "@/components/IBMContent";
import { sanityFetch } from "@/sanity/lib/client";
import { SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";

export default async function IBMPage() {
  const settings = await sanityFetch<IBMSettings>({
    query: SITE_SETTINGS_QUERY,
  });

  return <IBMContent settings={settings} />;
}
