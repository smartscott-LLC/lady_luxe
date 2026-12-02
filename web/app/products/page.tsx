import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import CollectionBrowser from "@/components/CollectionBrowser";
import styles from "./products.module.css";

export const metadata: Metadata = {
  title: "The Collection — Lady Luxe",
  description:
    "The full Lady Luxe collection: luxury eveningwear, bridal trousseau, corsetry and silk loungewear — search it, filter it by house, and have it dispatched plain and discreet from the UK.",
};

/**
 * The Collection — the full catalog behind a live search and the house
 * filters. The shell renders instantly; the browser streams the catalog
 * and filters it in the visitor's hands.
 */
export default function ProductsPage() {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>The Maison</p>
        <h1 className={styles.title}>The Collection</h1>
        <p className={styles.sub}>
          Every live piece of the house on one page — search it, filter it by
          house, order it as it suits you. Each piece dispatches within 24
          hours in plain, discreet packaging.
        </p>
        <Suspense fallback={<p className={styles.empty}>Opening the collection…</p>}>
          <CollectionBrowser />
        </Suspense>
        <Link href="/" className={styles.back}>
          ← Back to the maison
        </Link>
      </div>
    </main>
  );
}
