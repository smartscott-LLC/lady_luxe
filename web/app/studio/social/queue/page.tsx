"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { PLATFORM_META } from "@/lib/platforms";
import styles from "../social.module.css";

const ADMINS = ["ss.helixsphereai@gmail.com"];

type PostRow = {
  id: string;
  platform: string;
  status: string;
  content: string;
  asset_urls: { url?: string; poster?: string }[];
  destination_url: string | null;
  scheduled_for: string | null;
  posted_at: string | null;
  platform_post_id: string | null;
  error_message: string | null;
  created_at: string;
};

type MetricRow = {
  post_id: string;
  impressions: number;
  likes: number;
  comments: number;
  shares: number;
  clicks: number;
  saved: number;
  recorded_at: string;
};

const FILTERS = ["all", "draft", "approved", "scheduled", "posted", "failed"] as const;

/**
 * The Queue — the approval gate. Nothing leaves the house without
 * passing through here: draft → approved → scheduled → posted.
 * The scheduler fires what's approved and due; this page decides.
 */
export default function QueuePage() {
  const [email, setEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState<PostRow[]>([]);
  const [metrics, setMetrics] = useState<Record<string, MetricRow>>({});
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const [schedFor, setSchedFor] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState<string | null>(null);

  const supabase = createClient();
  const allowed = email !== null && ADMINS.includes(email.toLowerCase());

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setEmail(data.session?.user?.email ?? "");
      setLoading(false);
    });
  }, [supabase]);

  const load = useCallback(async () => {
    if (!allowed) return;
    const [p, m] = await Promise.all([
      supabase
        .from("social_posts")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200),
      supabase
        .from("social_metrics")
        .select("*")
        .order("recorded_at", { ascending: false })
        .limit(500),
    ]);
    const rows = (p.data as PostRow[]) ?? [];
    setPosts(rows);
    // latest metric per post
    const latest: Record<string, MetricRow> = {};
    for (const mr of (m.data as MetricRow[]) ?? []) {
      if (!latest[mr.post_id]) latest[mr.post_id] = mr;
    }
    setMetrics(latest);
  }, [allowed, supabase]);

  useEffect(() => {
    if (allowed) load();
  }, [allowed, load]);

  const setStatus = useCallback(
    async (id: string, status: string, extra?: Record<string, unknown>) => {
      const { error } = await supabase
        .from("social_posts")
        .update({ status, ...extra })
        .eq("id", id);
      if (error) setMsg("Update failed: " + error.message);
      else await load();
    },
    [supabase, load],
  );

  const remove = useCallback(
    async (id: string) => {
      const { error } = await supabase.from("social_posts").delete().eq("id", id);
      if (error) setMsg("Delete failed: " + error.message);
      else await load();
    },
    [supabase, load],
  );

  const shown = useMemo(
    () => posts.filter((p) => filter === "all" || p.status === filter),
    [posts, filter],
  );

  if (loading) {
    return (
      <main className={styles.page}>
        <div className={styles.inner}>
          <p className={styles.dim}>Opening the queue…</p>
        </div>
      </main>
    );
  }

  if (!allowed) {
    return (
      <main className={styles.page}>
        <div className={styles.inner}>
          <p className={styles.dim}>The queue is locked.</p>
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
        <h1 className={styles.title}>The Queue</h1>
        <p className={styles.sub}>
          The approval gate — approve, set the moment, or let a draft rest.
        </p>

        <div className={styles.qFilters}>
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`${styles.platChip} ${filter === f ? styles.platChipOn : ""}`}
              onClick={() => setFilter(f)}
            >
              {f === "all" ? "Everything" : f}
              {f !== "all" && ` (${posts.filter((p) => p.status === f).length})`}
            </button>
          ))}
        </div>

        {msg && <p className={styles.msg}>{msg}</p>}

        {shown.length === 0 ? (
          <p className={styles.dim}>
            {filter === "all"
              ? "The queue is empty — the composer fills it."
              : `Nothing ${filter} right now.`}
          </p>
        ) : (
          shown.map((p) => {
            const thumb = p.asset_urls?.[0]?.poster || p.asset_urls?.[0]?.url;
            const m = metrics[p.id];
            return (
              <div key={p.id} className={styles.qItem}>
                {thumb && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className={styles.qThumb} src={thumb} alt="" />
                )}
                <div className={styles.qBody}>
                  <div className={styles.qHead}>
                    <span className={styles.qPlat}>
                      {PLATFORM_META[p.platform as keyof typeof PLATFORM_META]?.label ?? p.platform}
                    </span>
                    <span className={styles.qStatus}>{p.status}</span>
                    <span className={styles.qTime}>
                      {p.posted_at
                        ? `posted ${new Date(p.posted_at).toLocaleString()}`
                        : p.scheduled_for
                          ? `due ${new Date(p.scheduled_for).toLocaleString()}`
                          : `saved ${new Date(p.created_at).toLocaleDateString()}`}
                    </span>
                  </div>
                  <p className={styles.qCopy}>{p.content}</p>
                  {p.error_message && <p className={styles.qErr}>{p.error_message}</p>}
                  {m && (
                    <p className={styles.qMetrics}>
                      {m.impressions} impressions · {m.likes} likes · {m.comments} comments ·{" "}
                      {m.clicks} clicks
                    </p>
                  )}
                  <div className={styles.qActions}>
                    {p.status === "draft" && (
                      <button className={styles.ghost} onClick={() => setStatus(p.id, "approved")}>
                        Approve
                      </button>
                    )}
                    {p.status === "approved" && (
                      <>
                        <input
                          className={styles.schedInput}
                          type="datetime-local"
                          value={schedFor[p.id] ?? ""}
                          onChange={(e) =>
                            setSchedFor((s) => ({ ...s, [p.id]: e.target.value }))
                          }
                        />
                        <button
                          className={styles.ghost}
                          onClick={() =>
                            schedFor[p.id] &&
                            setStatus(p.id, "scheduled", {
                              scheduled_for: new Date(schedFor[p.id]).toISOString(),
                            })
                          }
                        >
                          Set the moment
                        </button>
                        <button className={styles.ghost} onClick={() => setStatus(p.id, "draft")}>
                          Back to draft
                        </button>
                      </>
                    )}
                    {p.status === "scheduled" && (
                      <button
                        className={styles.ghost}
                        onClick={() => setStatus(p.id, "approved", { scheduled_for: null })}
                      >
                        Unschedule
                      </button>
                    )}
                    {p.status === "failed" && (
                      <button className={styles.ghost} onClick={() => setStatus(p.id, "draft", { error_message: null })}>
                        Back to draft
                      </button>
                    )}
                    <button className={styles.ghost} onClick={() => remove(p.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </main>
  );
}
