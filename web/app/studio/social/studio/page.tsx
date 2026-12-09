"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { containsFlagged, sanitizeCopy } from "@/lib/policy-safe";
import {
  ANGLES,
  LANGS,
  localize,
  renderAdVisual,
  type Angle,
  type Ratio,
} from "@/lib/ad-forge";
import { cardImage, fetchStudioAssets, type StudioAsset } from "@/lib/social-assets";
import { PLATFORM_IDS, PLATFORM_META, type PlatformId } from "@/lib/platforms";
import styles from "../social.module.css";

const FORMATS = [
  { id: "all", label: "All formats — 9:16, 1:1, 4:5" },
  { id: "reels", label: "Reels / TikTok — 9:16" },
  { id: "feed", label: "Feed Square — 1:1" },
  { id: "story", label: "Feed Portrait — 4:5" },
];

const RATIOS_BY_FORMAT: Record<string, Ratio[]> = {
  all: ["9:16", "1:1", "4:5"],
  reels: ["9:16"],
  feed: ["1:1"],
  story: ["4:5"],
};

interface AngleOption {
  angle: string;
  headline: string;
  primaryText: string;
  cta: string;
  targetUrl: string;
}

/**
 * The Creative Studio — the house's ad generator. Everything it
 * produces lands in the queue as a draft; nothing publishes from
 * this surface without the owner's approval.
 */
export default function CreativeStudioPage() {
  const [loading, setLoading] = useState(true);
  const [assets, setAssets] = useState<StudioAsset[]>([]);
  const [query, setQuery] = useState("");
  const [chosenSku, setChosenSku] = useState("");
  const [angle, setAngle] = useState<Angle>("Luxury Editorial");
  const [customHook, setCustomHook] = useState("");
  const [refine, setRefine] = useState("As written");
  const [format, setFormat] = useState("all");
  const [lang, setLang] = useState("English");
  const [platforms, setPlatforms] = useState<Set<string>>(new Set(["meta_fb"]));
  const [visuals, setVisuals] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [variantIdx, setVariantIdx] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return assets.filter(
      (a) =>
        !q || a.name.toLowerCase().includes(q) || a.sku.toLowerCase().includes(q),
    );
  }, [assets, query]);

  const asset = useMemo(
    () => assets.find((a) => a.sku === chosenSku) ?? null,
    [assets, chosenSku],
  );

  // load the catalog once signed in
  useEffect(() => {
    fetchStudioAssets().then(({ products, ensembles }) => {
      setAssets([...ensembles, ...products]);
      setLoading(false);
    });
  }, []);

  const angleHooks: Record<Angle, string> = {
    "Luxury Editorial": "Composed as one gesture, never assembled from a catalog.",
    "UGC Testimonial":
      "POV: You finally found evening wear that feels like a private maison — not fast fashion.",
    "Unboxing & Reveal": "Wait until you see the lace and the silhouette when the box opens.",
    "Problem / Solution":
      "Tired of piecing together intimates that never quite match in tone or silhouette?",
    "Numbered Release": "Numbered on release, and entered in the house archive.",
  };

  const copy = useMemo(() => {
    if (!asset) return null;
    let hook = customHook.trim() || angleHooks[angle];
    const priceText = asset.price != null ? ` ($${asset.price.toFixed(2)})` : "";
    let primary = `${hook}\n\nA maison de couture for the midnight hours — ${asset.name}${priceText}, composed by the house and entered in the archive.\n🔗 ${asset.pageUrl}`;
    let cta = "Shop Ensemble";

    if (refine === "Shorter & punchier") {
      primary = `${hook}\n\n${asset.name}${priceText} — composed by the house.\n🔗 ${asset.pageUrl}`;
      cta = "Shop Now";
    } else if (refine === "More urgent") {
      primary = `${hook}\n\n${asset.name}${priceText} is composed in small numbered runs. Claim yours before the archive closes.\n🔗 ${asset.pageUrl}`;
      cta = "Claim Yours Now";
    } else if (refine === "The Circle VIP") {
      primary = `${hook}\n\nMembers of the Circle take 10% off every order — join the Private List free at ${asset.pageUrl.replace("https://www.", "https://www.")}\n🔗 ${asset.pageUrl}`;
      cta = "Unlock VIP Access";
    }

    const localized = localize(primary, lang);
    return { hook, primary: localized, cta };
  }, [asset, angle, refine, lang, customHook]);

  const flagged = useMemo(() => (copy ? containsFlagged(copy.primary) : false), [copy]);
  const shownCopy = copy ? (flagged ? sanitizeCopy(copy.primary) : copy.primary) : "";

  const render = useCallback(async () => {
    if (!asset) return;
    setBusy(true);
    setMsg("The forge is rendering…");
    const ratios = RATIOS_BY_FORMAT[format] ?? RATIOS_BY_FORMAT.all;
    const next: Record<string, string> = {};
    for (const r of ratios) {
      next[r] = await renderAdVisual({
        imageUrl: cardImage(asset),
        headline: asset.name,
        cta: copy?.cta ?? "Shop Now",
        price: asset.price,
        ratio: r,
      });
    }
    setVisuals(next);
    setBusy(false);
    setMsg("Formats rendered — stage them below, or adjust the angle and re-render.");
  }, [asset, copy, format]);

  const stage = useCallback(async () => {
    if (!asset || Object.keys(visuals).length === 0) return;
    setBusy(true);
    setMsg(null);
    try {
      const supabase = createClient();
      // upload every rendered format to the assets bucket
      const stored: Record<string, string> = {};
      for (const [r, dataUrl] of Object.entries(visuals)) {
        const blob = await (await fetch(dataUrl)).blob();
        const path = `ads/${asset.sku.toLowerCase()}-${r.replace(":", "x")}-${Date.now()}.png`;
        const up = await supabase.storage
          .from("assets")
          .upload(path, blob, { contentType: "image/png", upsert: true });
        if (up.error) throw new Error(up.error.message);
        stored[r] = supabase.storage.from("assets").getPublicUrl(path).data.publicUrl;
      }
      const assetUrls = Object.entries(stored).map(([r, url]) => ({
        type: "image",
        url,
        poster: url,
        format: r,
      }));
      const rows = [...platforms].map((platform) => ({
        platform,
        status: "draft",
        content: shownCopy,
        asset_urls: assetUrls,
        destination_url: asset!.pageUrl,
      }));
      const { error } = await supabase.from("social_posts").insert(rows);
      if (error) throw new Error(error.message);
      setMsg(`${rows.length} draft${rows.length === 1 ? "" : "s"} staged — the queue holds them for your approval.`);
    } catch (e) {
      setMsg("Staging failed: " + String(e).slice(0, 140));
    }
    setBusy(false);
  }, [asset, visuals, platforms, shownCopy]);

  if (loading) {
    return (
      <main className={styles.page}>
        <div className={styles.inner}>
          <p className={styles.dim}>Opening the creative studio…</p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <Link href="/studio/social" className={styles.back}>
          ← The Social Studio
        </Link>
        <p className={styles.eyebrow}>The Studio</p>
        <h1 className={styles.title}>The Creative Studio</h1>
        <p className={styles.sub}>
          Pick the piece, choose the angle, render every format — then stage it to the queue.
        </p>

        {/* the piece */}
        <label className={styles.label}>The piece</label>
        <div className={styles.searchRow}>
          <input
            className={styles.input}
            placeholder="Search the catalog…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className={styles.picker}>
          {filtered.map((a) => (
            <button
              key={a.sku}
              className={`${styles.pickCard} ${a.sku === chosenSku ? styles.pickOn : ""}`}
              onClick={() => setChosenSku(a.sku)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.pickImg} src={cardImage(a)} alt={a.name} loading="lazy" />
              <div className={styles.pickBody}>
                <p className={styles.pickName}>{a.name}</p>
                <p className={styles.pickMeta}>
                  {a.kind === "ensemble" ? "Ensemble" : "Product"} · {a.sku}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* the angle */}
        <label className={styles.label}>The angle</label>
        <div className={styles.platRow}>
          {ANGLES.map((a) => (
            <button
              key={a}
              className={`${styles.platChip} ${angle === a ? styles.platChipOn : ""}`}
              onClick={() => setAngle(a)}
            >
              {a}
            </button>
          ))}
        </div>

        {/* refine */}
        <label className={styles.label}>The refinement</label>
        <div className={styles.platRow}>
          {["As written", "Shorter & punchier", "More urgent", "The Circle VIP"].map((r) => (
            <button
              key={r}
              className={`${styles.platChip} ${refine === r ? styles.platChipOn : ""}`}
              onClick={() => setRefine(r)}
            >
              {r}
            </button>
          ))}
        </div>

        {/* format + language */}
        <label className={styles.label}>The format</label>
        <div className={styles.platRow}>
          {FORMATS.map((f) => (
            <button
              key={f.id}
              className={`${styles.platChip} ${format === f.id ? styles.platChipOn : ""}`}
              onClick={() => setFormat(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <label className={styles.label}>The caption edition</label>
        <div className={styles.platRow}>
          {LANGS.map((l) => (
            <button
              key={l}
              className={`${styles.platChip} ${lang === l ? styles.platChipOn : ""}`}
              onClick={() => setLang(l)}
            >
              {l}
            </button>
          ))}
        </div>

        {copy && (
          <>
            <label className={styles.label}>The copy</label>
            <div className={styles.qItem} style={{ marginBottom: "1rem" }}>
              <div className={styles.qBody}>
                <p className={styles.qCopy}>{shownCopy}</p>
                {flagged && <p className={styles.qErr}>Flagged terms detected — the sanitized version above is what would post.</p>}
              </div>
            </div>
          </>
        )}

        <button className={styles.cta} onClick={render} disabled={!asset || busy}>
          {busy ? "Forging…" : "Render the formats"}
        </button>

        {msg && <p className={styles.msg}>{msg}</p>}

        {Object.keys(visuals).length > 0 && (
          <>
            <h2 className={styles.h2}>The proofs</h2>
            <div style={{ display: "flex", gap: "0.8rem", overflowX: "auto", paddingBottom: "0.5rem" }}>
              {Object.entries(visuals).map(([r, url]) => (
                <img
                  key={r}
                  src={url}
                  alt={`Ad ${r}`}
                  style={{ height: 300, border: "1px solid var(--ll-gold-soft)" }}
                />
              ))}
            </div>

            <label className={styles.label}>The surfaces</label>
            <div className={styles.platRow}>
              {PLATFORM_IDS.map((id: PlatformId) => (
                <button
                  key={id}
                  className={`${styles.platChip} ${platforms.has(id) ? styles.platChipOn : ""}`}
                  onClick={() =>
                    setPlatforms((cur) => {
                      const n = new Set(cur);
                      if (n.has(id)) n.delete(id);
                      else n.add(id);
                      return n;
                    })
                  }
                >
                  {PLATFORM_META[id].label}
                </button>
              ))}
            </div>

            <button className={styles.cta} onClick={stage} disabled={platforms.size === 0 || busy}>
              {busy ? "Staging…" : "Stage to the Queue — Draft"}
            </button>
          </>
        )}
      </div>
    </main>
  );
}
