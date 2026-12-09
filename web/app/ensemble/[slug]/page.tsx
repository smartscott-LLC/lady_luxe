import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import ProductGallery from "@/components/ProductGallery";
import AddToBag from "@/components/AddToBag";
import EnsembleAddToBag from "@/components/EnsembleAddToBag";
import styles from "../../product/[slug]/product.module.css";

export const metadata = {
  title: "Ensemble — Lady Luxe",
  description: "A numbered ensemble, composed by the house.",
};

type BundleMedia = {
  url?: string;
  alt?: string;
  type?: string;
  mp4?: string;
  webm?: string;
  poster?: string;
};

type Bundle = {
  sku: string;
  name: string;
  price: number;
  media: BundleMedia[] | null;
  story: string | null;
  pieces: number;
  piece_sizes: { sku: string; name: string; sizes: { sku: string; size: string }[] }[];
};

async function getBundle(sku: string): Promise<Bundle | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("bundles")
    .select(
      "sku, name, price, media, story, bundle_items(count), bundle_items(products(sku, name, sizes))",
    )
    .eq("sku", decodeURIComponent(sku))
    .eq("live", true)
    .maybeSingle();
  if (!data) return null;
  // the set's pieces with their real size variants — the bra sizes in
  // cup-and-band, the brief in Small/Medium; each choice maps to the
  // AlterEgo variant SKU the fulfilment sheet needs
  const raw = (data as any).bundle_items ?? [];
  const pieceList = raw
    .map((bi: any) => bi.products)
    .filter((p: any) => p && Array.isArray(p.sizes) && p.sizes.length > 0);
  return {
    sku: data.sku,
    name: data.name,
    price: Number(data.price),
    media: Array.isArray(data.media) ? data.media : [],
    story: data.story,
    pieces: (data as any).bundle_items?.[0]?.count ?? 0,
    piece_sizes: pieceList.map((p: any) => ({
      sku: p.sku,
      name: p.name,
      sizes: p.sizes,
    })),
  };
}

function EnsembleView({ bundle }: { bundle: Bundle }) {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <Link className={styles.back} href="/ensembles">
          ← The Ensembles
        </Link>
        <nav className={styles.crumbs}>
          <Link href="/ensembles">Ensembles</Link>
          <span aria-hidden>—</span>
          <span>{bundle.name}</span>
        </nav>

        <div className={styles.grid}>
            <div className={styles.stageColumn}>
              <ProductGallery media={bundle.media ?? []} name={bundle.name} />
            </div>
          <div className={styles.infoColumn}>
            <p className={styles.brand}>Composed by the house</p>
            <h1 className={styles.name}>{bundle.name}</h1>
            <p className={styles.tag}>
              {bundle.pieces}-piece ensemble · numbered on release
            </p>
            <p className={styles.price}>
              ${bundle.price.toFixed(2)}
              <span className={styles.currency}> USD</span>
            </p>
            {bundle.story && <p className={styles.story}>{bundle.story}</p>}
            <div className={styles.archiveNote}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/imagery/certificate-ensemble.webp"
                alt="Ensemble certificate — numbered and entered in the house record"
                loading="lazy"
              />
              <span>Entered in the house record · numbered on release</span>
            </div>
            <p className={styles.fine}>
              Ensembles are composed by the house and entered in the archive —
              the set ships as one order in official packaging.
            </p>
            <div className="mt-4">
              {bundle.piece_sizes.length > 0 ? (
                <EnsembleAddToBag
                  sku={bundle.sku}
                  name={bundle.name}
                  price={bundle.price}
                  image={
                    (bundle.media ?? []).find((m) => m.type === "image")?.url
                  }
                  pieces={bundle.piece_sizes}
                />
              ) : (
                <AddToBag
                  sku={bundle.sku}
                  name={bundle.name}
                  price={bundle.price}
                  image={
                    (bundle.media ?? []).find((m) => m.type === "image")?.url
                  }
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default async function EnsemblePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className={styles.page} />}>
      <EnsembleLoader params={params} />
    </Suspense>
  );
}

async function EnsembleLoader({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const bundle = await getBundle(slug);
  if (!bundle) notFound();
  return <EnsembleView bundle={bundle} />;
}
