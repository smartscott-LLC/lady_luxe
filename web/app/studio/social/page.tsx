"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { PLATFORM_IDS, PLATFORM_META, type PlatformId } from "@/lib/platforms";
import { isStaff } from "@/lib/staff";
import { createClient } from "@/utils/supabase/client";
import styles from "./social.module.css";

type Connection = {
  id: string;
  platform: PlatformId;
  display_name: string;
  connected: boolean;
  token_expires_at: string | null;
  updated_at: string;
};

type PostRow = {
  id: string;
  platform: PlatformId;
  status: string;
  content: string;
  asset_urls: { url?: string; poster?: string }[];
  scheduled_for: string | null;
  created_at: string;
};

const STATUS_ORDER = ["draft", "approved", "scheduled", "posted", "failed"] as const;

/**
 * The Social Studio — the hub. Every platform's connection at a glance,
 * the queue's shape, and the doors to the composer and the queue.
 * Replaces the third-party scheduler: the house runs its own voice.
 */
export default function SocialStudioPage() {
  const [email, setEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [conns, setConns] = useState<Connection[]>([]);
  const [posts, setPosts] = useState<PostRow[]>([]);

  const supabase = createClient();
  const allowed = email !== null && isStaff(email);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setEmail(data.session?.user?.email ?? "");
      setLoading(false);
    });
  }, [supabase]);

  const load = useCallback(async () => {
    if (!allowed) return;
    const [c, p] = await Promise.all([
      supabase.from("platform_connections").select("*").order("platform"),
      supabase
        .from("social_posts")
        .select("id,platform,status,content,asset_urls,scheduled_for,created_at")
        .order("created_at", { ascending: false })
        .limit(100),
    ]);
    setConns((c.data as Connection[]) ?? []);
    setPosts((p.data as PostRow[]) ?? []);
  }, [allowed, supabase]);

  useEffect(() => {
    if (allowed) load();
  }, [allowed, load]);

  if (loading) {
    return (
      <main className={styles.page}>
        <div className={styles.inner}>
          <p className={styles.dim}>Opening the social studio…</p>
        </div>
      </main>
    );
  }

  if (!allowed) {
    return (
      <main className={styles.page}>
        <div className={styles.inner}>
          <p className={styles.dim}>The social studio is locked.</p>
        </div>
      </main>
    );
  }

  const counts = Object.fromEntries(STATUS_ORDER.map((s) => [s, 0])) as Record<string, number>;
  for (const p of posts) counts[p.status] = (counts[p.status] ?? 0) + 1;

  const connFor = (id: PlatformId) => conns.find((c) => c.platform === id && c.connected);

  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <Link href="/studio" className={styles.back}>
          ← The Studio
        </Link>
        <p className={styles.eyebrow}>The Studio</p>
        <h1 className={styles.title}>Social Studio</h1>
        <p className={styles.sub}>
          The house voice, every surface — composed once, approved here, posted everywhere.
        </p>

        <div className={styles.navRow}>
          <Link href="/studio/social/composer" className={styles.navBtn}>
            The Composer
          </Link>
          <Link href="/studio/social/queue" className={styles.navBtn}>
            The Queue
          </Link>
          <Link href="/studio/social/forge" className={styles.navBtn}>
            The Forge
          </Link>
          <Link href="/studio/social/console" className={styles.navBtn}>
            The Console
          </Link>
        </div>

        <h2 className={styles.h2}>The Platforms</h2>
        <div className={styles.connGrid}>
          {PLATFORM_IDS.map((id) => {
            const c = connFor(id);
            const meta = PLATFORM_META[id];
            // the Meta family is connected at the engine level — the house
            // token drives the ads, the pixel and the page access; the
            // external platforms wait for their developer apps
            const houseConnected = id === "meta_fb" || id === "meta_ig" || id === "meta_threads";
            const connected = c || houseConnected;
            const stateText = c
              ? "Connected"
              : houseConnected
                ? "Connected — the ads engine"
                : "Ready to connect";
            return (
              <div key={id} className={`${styles.connCard} ${connected ? styles.connCardOn : ""}`}>
                <p className={styles.connName}>{meta.label}</p>
                <p
                  className={`${styles.connState} ${connected ? styles.stateOn : styles.stateOff}`}
                >
                  {stateText}
                </p>
                <p className={styles.connNote}>{meta.note}</p>
                {!connected && <p className={styles.connMeta}>the developer app opens the door</p>}
                {c?.token_expires_at && (
                  <p className={styles.connMeta}>
                    token renews {new Date(c.token_expires_at).toLocaleDateString()}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <h2 className={styles.h2}>The Queue</h2>
        <div className={styles.countRow}>
          {STATUS_ORDER.map((s) => (
            <div key={s} className={styles.countCard}>
              <p className={styles.countNum}>{counts[s]}</p>
              <p className={styles.countLabel}>{s}</p>
            </div>
          ))}
        </div>

        <h2 className={styles.h2}>Recent</h2>
        {posts.length === 0 ? (
          <p className={styles.dim}>
            Nothing composed yet — the first post starts in the composer.
          </p>
        ) : (
          posts.slice(0, 8).map((p) => (
            <div key={p.id} className={styles.qItem}>
              {(p.asset_urls?.[0]?.poster || p.asset_urls?.[0]?.url) && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className={styles.qThumb}
                  src={p.asset_urls[0].poster || p.asset_urls[0].url}
                  alt=""
                />
              )}
              <div className={styles.qBody}>
                <div className={styles.qHead}>
                  <span className={styles.qPlat}>
                    {PLATFORM_META[p.platform]?.label ?? p.platform}
                  </span>
                  <span className={styles.qStatus}>{p.status}</span>
                  <span className={styles.qTime}>
                    {new Date(p.scheduled_for ?? p.created_at).toLocaleString()}
                  </span>
                </div>
                <p className={styles.qCopy}>
                  {p.content.length > 140 ? `${p.content.slice(0, 140)}…` : p.content}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
