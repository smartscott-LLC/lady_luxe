"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { isStaff } from "@/lib/staff";
import { createClient } from "@/utils/supabase/client";
import styles from "../social.module.css";

/**
 * The Forge — turn a raw 360° film into a finished ad: house logo,
 * hook, price card, end card, voiceover and music. The forge
 * engine runs on the house server; proofs land in the asset
 * library for approval before anything goes to Meta.
 */
export default function ForgePage() {
  const [email, setEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [piece, setPiece] = useState("");
  const [hook, setHook] = useState("You deserve to be seen");
  const [voice, setVoice] = useState("recorded");
  const [music, setMusic] = useState(true);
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

  const render = useCallback(async () => {
    if (!piece) return;
    setBusy(true);
    setMsg(null);
    try {
      const prompt =
        "Forge an ad for the " +
        piece +
        ' ensemble: burn in the Lady Luxe logo top corner, open with the hook "' +
        hook.replace(/"/g, "'") +
        '" in brand gold, show the piece name and price, ' +
        "end card 'Shop the look · ladyluxeclub.com'" +
        (voice === "recorded"
          ? ", with my recorded voice line under the open"
          : ", with a Sogni TTS voiceover in the house voice") +
        (music ? ", over a Sogni music bed." : ", no music.");
      const r = await fetch("/api/console", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message: prompt }),
      });
      const d = await r.json();
      setMsg(
        d.reply || d.error || "The forge is working — the proof will appear in the asset library.",
      );
    } catch (e) {
      setMsg(`Forge request failed: ${String(e).slice(0, 120)}`);
    }
    setBusy(false);
  }, [piece, hook, voice, music]);

  if (loading) {
    return (
      <main className={styles.page}>
        <div className={styles.inner}>
          <p className={styles.dim}>Opening the forge…</p>
        </div>
      </main>
    );
  }

  if (!allowed) {
    return (
      <main className={styles.page}>
        <div className={styles.inner}>
          <p className={styles.dim}>The forge is locked.</p>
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
        <h1 className={styles.title}>The Forge</h1>
        <p className={styles.sub}>
          Turn a raw 360° film into a finished ad — logo, voice, end card. Proofs land in the asset
          library.
        </p>

        <label className={styles.label}>The piece</label>
        <select
          className={styles.input}
          value={piece}
          onChange={(e) => setPiece(e.target.value)}
          style={{ maxWidth: "24rem" }}
        >
          <option value="">Choose an ensemble…</option>
          {[
            "Midnight Couture 3-Piece",
            "Noir & Ivory 4-Piece",
            "Royal Velvet & Vintage Lace 3-Piece",
            "Midnight",
            "Garnet",
            "Noir",
            "Noir No.2",
          ].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>

        <label className={styles.label}>The opening hook</label>
        <input
          className={styles.input}
          value={hook}
          onChange={(e) => setHook(e.target.value)}
          style={{ maxWidth: "24rem" }}
        />

        <label className={styles.label}>The voice</label>
        <div className={styles.platRow}>
          <button
            className={`${styles.platChip} ${voice === "recorded" ? styles.platChipOn : ""}`}
            onClick={() => setVoice("recorded")}
          >
            My recorded voice
          </button>
          <button
            className={`${styles.platChip} ${voice === "tts" ? styles.platChipOn : ""}`}
            onClick={() => setVoice("tts")}
          >
            Sogni TTS
          </button>
        </div>

        <label className={styles.label}>The music bed</label>
        <div className={styles.platRow}>
          <button
            className={`${styles.platChip} ${music ? styles.platChipOn : ""}`}
            onClick={() => setMusic(!music)}
          >
            {music ? "Music on" : "Music off"}
          </button>
        </div>

        <button className={styles.cta} onClick={render} disabled={!piece || busy}>
          {busy ? "Forging…" : "Forge the ad"}
        </button>
        {msg && (
          <p className={styles.msg} style={{ whiteSpace: "pre-wrap" }}>
            {msg}
          </p>
        )}
      </div>
    </main>
  );
}
