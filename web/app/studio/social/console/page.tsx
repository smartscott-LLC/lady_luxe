"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import styles from "../social.module.css";

const ADMINS = ["ss.helixsphereai@gmail.com"];

type Msg = { role: "you" | "house"; text: string };

/**
 * The Console — you type, the house agent answers and acts.
 * The same rules as always: it proposes, you approve, money
 * moves only on your word.
 */
export default function ConsolePage() {
  const [email, setEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);

  const supabase = createClient();
  const allowed = email !== null && ADMINS.includes(email.toLowerCase());
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setEmail(data.session?.user?.email ?? "");
      setLoading(false);
    });
  }, [supabase]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, busy]);

  const send = useCallback(
    async (text: string) => {
      if (!text.trim() || busy) return;
      setBusy(true);
      setMsgs((m) => [...m, { role: "you", text }]);
      try {
        const res = await fetch("/api/console", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ sessionId, message: text }),
        });
        const data = await res.json();
        if (data.sessionId) setSessionId(data.sessionId);
        setMsgs((m) => [
          ...m,
          { role: "house", text: data.reply || data.error || "…" },
        ]);
      } catch (e) {
        setMsgs((m) => [...m, { role: "house", text: "Connection failed: " + String(e).slice(0, 100) }]);
      }
      setBusy(false);
    },
    [sessionId, busy],
  );

  if (loading) {
    return (
      <main className={styles.page}>
        <div className={styles.inner}>
          <p className={styles.dim}>Opening the console…</p>
        </div>
      </main>
    );
  }

  if (!allowed) {
    return (
      <main className={styles.page}>
        <div className={styles.inner}>
          <p className={styles.dim}>The console is locked.</p>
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
        <h1 className={styles.title}>The Console</h1>
        <p className={styles.sub}>
          The house agent — it proposes, you approve, money moves only on your word.
        </p>

        <div style={{ minHeight: "24rem", marginBottom: "1rem" }}>
          {msgs.length === 0 && (
            <p className={styles.dim}>
              Try: “How’s the campaign?” — “What’s queued?” — “Forge the Garnet ad.”
            </p>
          )}
          {msgs.map((m, i) => (
            <div
              key={i}
              className={styles.lint}
              style={m.role === "you" ? { borderLeftColor: "var(--ll-gold)" } : undefined}
            >
              <p className={styles.lintTitle}>{m.role === "you" ? "You" : "The House"}</p>
              <p style={{ color: "var(--ll-cream)", whiteSpace: "pre-wrap" }}>{m.text}</p>
            </div>
          ))}
          {busy && <p className={styles.dim}>The house is thinking…</p>}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const t = input;
            setInput("");
            send(t);
          }}
        >
          <input
            className={styles.input}
            placeholder="Talk to the house…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={busy}
          />
        </form>
      </div>
    </main>
  );
}
