import { createClient, type QueryParams } from "next-sanity";
import { apiVersion, dataset, isSanityConfigured, projectId } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
});

/**
 * Fetches data from Sanity with Next.js cache tags for on-demand revalidation.
 * Returns null if Sanity is not yet configured with a real project ID.
 */
export async function sanityFetch<QueryResponse>({
  query,
  params = {},
  tags = ["sanity"],
}: {
  query: string;
  params?: QueryParams;
  tags?: string[];
}): Promise<QueryResponse | null> {
  if (!isSanityConfigured) {
    return null;
  }

  return client.fetch<QueryResponse>(query, params, {
    next: {
      // Bypass ISR cache in local dev so Studio edits appear immediately on refresh
      revalidate: process.env.NODE_ENV === "development" ? 0 : 3600,
      tags,
    },
  });
}
