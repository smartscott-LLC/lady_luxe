/**
 * The site asset manifest reader — the single source of the URLs the
 * house renders from. The manifest lives in the database
 * (public.site_assets); the assets live in the storage bucket.
 *
 * Change the URL in the manifest, the site serves it — no deploy.
 *
 * "use cache" makes the read prerender-safe: the layout, the metadata
 * and every page can await it without tripping the Cache Components
 * wall. The result is cached and tagged — revalidateTag("site-assets")
 * after a manifest edit.
 */

export async function getSiteAssets(): Promise<Record<string, string>> {
  "use cache";
  const base = (
    process.env.SUPABASE_URL ??
    process.env.NEXT_PUBLIC_SUPABASE_URL ??
    ""
  ).replace(/\/$/, "");
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.SUPABASE_PUBLISHABLE_KEY ??
    "";
  try {
    const resp = await fetch(`${base}/rest/v1/site_assets?select=key,url`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    if (!resp.ok) return {};
    const rows = (await resp.json()) as { key: string; url: string }[];
    const map: Record<string, string> = {};
    for (const row of rows) map[row.key] = row.url;
    return map;
  } catch {
    return {};
  }
}

/** The URL or a graceful fallback (the app's own copy, if it still exists). */
export function assetOr(
  assets: Record<string, string>,
  key: string,
  fallback: string,
): string {
  return assets[key] ?? fallback;
}
