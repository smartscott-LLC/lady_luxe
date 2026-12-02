"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { brandFromSupplierSku } from "@/lib/brand";
import styles from "../app/products/products.module.css";

interface Item {
  sku: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  created: string;
}

type Sort = "newest" | "price-asc" | "price-desc" | "name";

/**
 * The Collection browser — the full catalog with the search, the brand
 * chips and the sort. The fetch is the compact policy-safe payload; the
 * filtering happens in the browser, instantly.
 */
export default function CollectionBrowser() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("newest");

  useEffect(() => {
    (async () => {
      try {
        const resp = await fetch("/api/products", { cache: "no-store" });
        if (resp.ok) {
          const body = (await resp.json()) as { items: Item[] };
          setItems(body.items);
        }
      } catch {
        // the empty state stands until the next visit
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const brands = useMemo(() => {
    const counts = new Map<string, number>();
    for (const it of items) counts.set(it.brand, (counts.get(it.brand) ?? 0) + 1);
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count }));
  }, [items]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = items;
    if (brand) list = list.filter((it) => it.brand === brand);
    if (q) {
      const terms = q.split(/\s+/);
      list = list.filter((it) => {
        const hay = `${it.name} ${it.brand} ${it.sku}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      });
    }
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    else sorted.sort((a, b) => b.created.localeCompare(a.created) || a.name.localeCompare(b.name));
    return sorted;
  }, [items, query, brand, sort]);

  return (
    <>
      <div className={styles.controls}>
        <input
          className={styles.search}
          type="search"
          placeholder="Search the collection — a name, a colour, a feel…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search the collection"
        />
        <select
          className={styles.sort}
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          aria-label="Sort the collection"
        >
          <option value="newest">Newest first</option>
          <option value="price-asc">Price · low to high</option>
          <option value="price-desc">Price · high to low</option>
          <option value="name">Name · A to Z</option>
        </select>
      </div>

      {brands.length > 1 && (
        <div className={styles.chips}>
          <button
            className={`${styles.chip} ${brand === null ? styles.chipOn : ""}`}
            onClick={() => setBrand(null)}
          >
            All houses
          </button>
          {brands.map((b) => (
            <button
              key={b.name}
              className={`${styles.chip} ${brand === b.name ? styles.chipOn : ""}`}
              onClick={() => setBrand(brand === b.name ? null : b.name)}
            >
              {b.name} <span className={styles.chipCount}>{b.count}</span>
            </button>
          ))}
        </div>
      )}

      <p className={styles.count}>
        {shown.length} piece{shown.length === 1 ? "" : "s"}
        {brand ? ` · ${brand}` : ""}
        {query ? ` · “${query}”` : ""}
      </p>

      {loading ? (
        <p className={styles.empty}>Opening the collection…</p>
      ) : shown.length === 0 ? (
        <p className={styles.empty}>
          Nothing matches — loosen the search, or clear the house filter.
        </p>
      ) : (
        <div className={styles.grid}>
          {shown.map((it) => (
            <Link key={it.sku} href={`/product/${it.sku}`} className={styles.card}>
              <div className={styles.media}>
                {it.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={it.image} alt={it.name} loading="lazy" />
                ) : (
                  <div className={styles.mediaEmpty} />
                )}
              </div>
              <span className={styles.body}>
                <span className={styles.brand}>{it.brand}</span>
                <span className={styles.name}>{it.name}</span>
                <span className={styles.price}>
                  ${it.price.toFixed(2)} <span className={styles.usd}>USD</span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
