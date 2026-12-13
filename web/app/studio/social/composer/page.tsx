"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { PLATFORM_IDS, PLATFORM_META } from "@/lib/platforms";
import { containsFlagged, sanitizeCopy } from "@/lib/policy-safe";
import { cardImage, fetchStudioAssets, type StudioAsset } from "@/lib/social-assets";
import { isStaff } from "@/lib/staff";
import { createClient } from "@/utils/supabase/client";
import styles from "../social.module.css";

type Picked = {
  asset: StudioAsset;
  media: { type: string; url: string; poster?: string; alt?: string }[];
};

/**
 * The Composer — pick the pieces, write the copy once through the
 * policy-safe voice, choose the platforms, set the moment. Saved as
 * one queue row per platform; the approval gate lives in the queue.
 */
export default function ComposerPage() {
  const [email, setEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [assets, setAssets] = useState<StudioAsset[]>([]);
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | "product" | "ensemble">("all");
  const [picks, setPicks] = useState<Picked[]>([]);
  const [copy, setCopy] = useState("");
  const [platforms, setPlatforms] = useState<Set<string>>(new Set());
  const [destination, setDestination] = useState("");
  const [when, setWhen] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const supabase = createClient();
  const allowed = email !== null && isStaff(email);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setEmail(data.session?.user?.email ?? "");
      setLoading(false);
    });
  }, [supabase]);

  useEffect(() => {
    if (!allowed) return;
    fetchStudioAssets().then(({ products, ensembles }) => {
      setAssets([...ensembles, ...products]);
    });
  }, [allowed]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return assets.filter(
      (a) =>
        (kind === "all" || a.kind === kind) &&
        (!q || a.name.toLowerCase().includes(q) || a.sku.toLowerCase().includes(q)),
    );
  }, [assets, query, kind]);

  // the policy-safe voice runs live — what you see below the line is what posts
  const clean = useMemo(() => sanitizeCopy(copy), [copy]);
  const flagged = containsFlagged(copy);

  const tightest = useMemo(() => {
    const limits = [...platforms].map(
      (p) => PLATFORM_META[p as keyof typeof PLATFORM_META]?.limit ?? 500,
    );
    return limits.length ? Math.min(...limits) : 500;
  }, [platforms]);

  const toggleAsset = (a: StudioAsset) => {
    setPicks((cur) => {
      const has = cur.find((p) => p.asset.sku === a.sku);
      if (has) return cur.filter((p) => p.asset.sku !== a.sku);
      const media: Picked["media"] = [];
      if (a.film) media.push({ type: "film", url: a.film.mp4, poster: a.film.poster, alt: a.name });
      for (const s of a.stills.slice(0, 4)) media.push({ type: "image", url: s, alt: a.name });
      return [...cur, { asset: a, media }];
    });
    if (!destination) setDestination(a.pageUrl);
  };

  const togglePlatform = (id: string) => {
    setPlatforms((cur) => {
      const n = new Set(cur);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  };

  const save = useCallback(async () => {
    if (!picks.length || !copy.trim() || !platforms.size) return;
    setBusy(true);
    setMsg(null);
    try {
      const { data: sess } = await supabase.auth.getSession();
      const uid = sess.session?.user?.id ?? null;
      const assetUrls = picks.flatMap((p) => p.media);
      const rows = [...platforms].map((platform) => ({
        platform,
        status: when ? "scheduled" : "draft",
        content: clean,
        asset_urls: assetUrls,
        destination_url: destination || null,
        scheduled_for: when ? new Date(when).toISOString() : null,
        created_by: uid,
      }));
      const { error } = await supabase.from("social_posts").insert(rows);
      if (error) throw new Error(error.message);
      setMsg(
        `${rows.length} post${rows.length === 1 ? "" : "s"} saved as ${when ? "scheduled" : "draft"} — the queue holds them for approval.`,
      );
      setPicks([]);
      setCopy("");
      setPlatforms(new Set());
      setDestination("");
      setWhen("");
    } catch (e) {
      setMsg(`Save failed: ${String(e).slice(0, 140)}`);
    }
    setBusy(false);
  }, [picks, copy, platforms, clean, destination, when, supabase]);

  if (loading) {
    return (
      <main className={styles.page}>
        <div className={styles.inner}>
          <p className={styles.dim}>Opening the composer…</p>
        </div>
      </main>
    );
  }

  if (!allowed) {
    return (
      <main className={styles.page}>
        <div className={styles.inner}>
          <p className={styles.dim}>The composer is locked.</p>
        </div>
      </main>
    );
  }

  const ready = picks.length > 0 && copy.trim().length > 0 && platforms.size > 0 && !busy;

  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <Link href="/studio/social" className={styles.back}>
          ← The Social Studio
        </Link>
        <p className={styles.eyebrow}>The Studio</p>
        <h1 className={styles.title}>The Composer</h1>
        <p className={styles.sub}>
          Pick the pieces, write the voice once — the policy-safe lint runs as you type.
        </p>

        <label className={styles.label}>The pieces</label>
        <div className={styles.searchRow}>
          <input
            className={styles.input}
            placeholder="Search the catalog…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {(["all", "product", "ensemble"] as const).map((k) => (
            <button
              key={k}
              className={`${styles.platChip} ${kind === k ? styles.platChipOn : ""}`}
              onClick={() => setKind(k)}
            >
              {k === "all" ? "Everything" : k === "product" ? "Products" : "Ensembles"}
            </button>
          ))}
        </div>

        {picks.length > 0 && (
          <div className={styles.chosen}>
            {picks.map((p) => (
              <div
                key={p.asset.sku}
                className={styles.chosenChip}
                onClick={() => toggleAsset(p.asset)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cardImage(p.asset)} alt={p.asset.name} />
                {p.asset.sku}
              </div>
            ))}
          </div>
        )}

        <div className={styles.picker}>
          {filtered.map((a) => {
            const on = picks.some((p) => p.asset.sku === a.sku);
            return (
              <button
                key={a.sku}
                className={`${styles.pickCard} ${on ? styles.pickOn : ""}`}
                onClick={() => toggleAsset(a)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.pickImg} src={cardImage(a)} alt={a.name} loading="lazy" />
                <div className={styles.pickBody}>
                  <p className={styles.pickName}>{a.name}</p>
                  <p className={styles.pickMeta}>
                    {a.kind === "ensemble" ? "Ensemble" : "Product"} · {a.sku}
                    {a.film ? " · film" : ""}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <label className={styles.label}>The voice</label>
        <textarea
          className={styles.textarea}
          placeholder='Write it like you say it — "You deserve to be seen."'
          value={copy}
          onChange={(e) => setCopy(e.target.value)}
        />
        <p className={`${styles.counter} ${copy.length > tightest ? styles.counterHot : ""}`}>
          {copy.length} / {tightest} {platforms.size > 1 && "(the tightest canvas selected)"}
        </p>

        <div className={`${styles.lint} ${flagged ? styles.lintBad : ""}`}>
          <p className={styles.lintTitle}>The policy-safe pass</p>
          {flagged ? (
            <p className={styles.err}>
              Flagged terms detected — the sanitized version below is what posts.
            </p>
          ) : (
            <p>Copy is clean — the sanitizer has nothing to touch.</p>
          )}
          {clean !== copy && clean.trim().length > 0 && (
            <p style={{ marginTop: "0.4rem" }}>{clean}</p>
          )}
        </div>

        <label className={styles.label}>The surfaces</label>
        <div className={styles.platRow}>
          {PLATFORM_IDS.map((id) => (
            <button
              key={id}
              className={`${styles.platChip} ${platforms.has(id) ? styles.platChipOn : ""}`}
              onClick={() => togglePlatform(id)}
            >
              {PLATFORM_META[id].label}
            </button>
          ))}
        </div>

        <label className={styles.label}>Where it lands</label>
        <input
          className={styles.input}
          placeholder="https://www.ladyluxeclub.com/product/…"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />

        <label className={styles.label}>The moment (blank keeps it a draft)</label>
        <input
          className={styles.input}
          type="datetime-local"
          value={when}
          onChange={(e) => setWhen(e.target.value)}
          style={{ maxWidth: "18rem" }}
        />

        <button className={styles.cta} onClick={save} disabled={!ready}>
          {busy ? "Saving…" : when ? "Save to the Queue — Scheduled" : "Save to the Queue — Draft"}
        </button>
        {msg && <p className={styles.msg}>{msg}</p>}
      </div>
    </main>
  );
}
