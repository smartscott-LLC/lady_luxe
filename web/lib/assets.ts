/**
 * The site asset manifest reader — the single source of the URLs the
 * house renders from. The manifest lives in the database
 * (public.site_assets); the assets live in the storage bucket.
 *
 * Change the URL in the manifest, the site serves it — no deploy.
 *
 * The read is cached at module level for 5 minutes: one query per
 * window instead of one per render.
 */

import { createClient } from "@/utils/supabase/server";

export type SiteAssets = Record<string, string>;

let memo: { at: number; map: SiteAssets } | null = null;
const TTL = 5 * 60 * 1000;

export async function getSiteAssets(): Promise<SiteAssets> {
  if (memo && Date.now() - memo.at < TTL) return memo.map;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("site_assets")
      .select("key, url");
    if (error || !data) return memo?.map ?? {};
    const map: SiteAssets = {};
    for (const row of data) map[row.key] = row.url;
    memo = { at: Date.now(), map };
    return map;
  } catch {
    return memo?.map ?? {};
  }
}

/** The URL or a graceful fallback (the app's own copy, if it still exists). */
export function assetOr(assets: SiteAssets, key: string, fallback: string): string {
  return assets[key] ?? fallback;
}
