import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { brandFromSupplierSku } from "@/lib/brand";
import { containsFlagged, sanitizeCopy } from "@/lib/policy-safe";

/**
 * The compact catalog for the Collection browser — the live pieces with
 * their first image, ordered newest first. Policy-safe: hard-flagged
 * houses never appear, gift tiles stay out (they live in the footer).
 */
export async function GET() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("sku, name, supplier_sku, retail_price, media, created_at")
    .eq("status", "live")
    .not("sku", "like", "LL-GIFT-%")
    .order("created_at", { ascending: false });

  const items = (data ?? [])
    .map((p: any) => {
      const media = Array.isArray(p.media) ? p.media : [];
      const image = media.find((m: any) => m.type === "image" && m.url)?.url ?? "";
      if (!image) return null;
      if (containsFlagged(p.name, brandFromSupplierSku(p.supplier_sku ?? ""))) return null;
      return {
        sku: p.sku,
        name: sanitizeCopy(p.name),
        brand: brandFromSupplierSku(p.supplier_sku ?? ""),
        price: Number(p.retail_price) || 0,
        image,
        created: (p.created_at ?? "").slice(0, 10),
      };
    })
    .filter(Boolean);

  return NextResponse.json(
    { items, count: items.length },
    { headers: { "Cache-Control": "public, max-age=0, must-revalidate" } },
  );
}
