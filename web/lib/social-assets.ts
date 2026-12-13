/**
 * The social studio's asset library — every piece the house has,
 * shaped into one list the composer (and any future tool) can pick
 * from. Reads the live catalog client-side: products and ensembles
 * with their films, posters and stills, straight from the media JSON.
 */

export interface StudioAsset {
  kind: "product" | "ensemble";
  sku: string;
  name: string;
  price: number | null;
  /** The storefront page the post should send people to. */
  pageUrl: string;
  /** The 360 film + its frame-0 poster, when the piece has one. */
  film: { mp4: string; poster: string; durationS?: number } | null;
  /** The still images. */
  stills: string[];
}

interface MediaEntry {
  type?: string;
  url?: string;
  mp4?: string;
  poster?: string;
  duration_s?: number;
  alt?: string;
}

interface CatalogItem {
  sku: string;
  name: string;
  media?: MediaEntry[] | null;
  retail_price?: number;
  price?: number;
}

function shape(kind: StudioAsset["kind"], it: CatalogItem): StudioAsset {
  const media = it.media ?? [];
  const tt = media.find((m) => m.type === "turntable" && m.mp4);
  const base = kind === "product" ? "/product/" : "/ensemble/";
  return {
    kind,
    sku: it.sku,
    name: it.name,
    price: kind === "product" ? (it.retail_price ?? null) : (it.price ?? null),
    pageUrl: `https://www.ladyluxeclub.com${base}${it.sku}`,
    film: tt
      ? {
          mp4: tt.mp4!,
          poster: tt.poster ?? "",
          durationS: tt.duration_s,
        }
      : null,
    stills: media.filter((m) => m.type === "image" && m.url).map((m) => m.url!),
  };
}

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";

export async function fetchStudioAssets(): Promise<{
  products: StudioAsset[];
  ensembles: StudioAsset[];
}> {
  const H = { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "" };
  const [pRes, bRes] = await Promise.all([
    fetch(
      `${SUPABASE_URL}/rest/v1/products?select=sku,name,retail_price,media&status=eq.live&order=name`,
      { headers: H },
    ),
    fetch(`${SUPABASE_URL}/rest/v1/bundles?select=sku,name,price,media&live=eq.true&order=name`, {
      headers: H,
    }),
  ]);
  const products =
    ((await pRes.json()) as CatalogItem[] | null)?.map((p) => shape("product", p)) ?? [];
  const ensembles =
    ((await bRes.json()) as CatalogItem[] | null)?.map((b) => shape("ensemble", b)) ?? [];
  return { products, ensembles };
}

/** The card image: the film poster when there is one, else the first still. */
export function cardImage(a: StudioAsset): string {
  return a.film?.poster || a.stills[0] || "";
}
