/**
 * The Console — the agent door inside the dashboard. Proxies the
 * studio's chat to the OpenCode server on smartserver through the
 * tunnel: session create → prompt → wait → read the reply.
 *
 * Gated twice: the Supabase session must hold the studio allowlist
 * email, and the upstream gate requires the CONSOLE_KEY.
 */
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

const ADMINS = ["ss.helixsphereai@gmail.com"];

const FORGE_URL = process.env.FORGE_URL ?? "https://forge.ladyluxeclub.com";
const CONSOLE_KEY = process.env.CONSOLE_KEY ?? "";
const HOUSE_DIR = "/home/server/lady_luxe";

interface ChatBody {
  sessionId?: string;
  message?: string;
  action?: "new";
}

async function consoleFetch(path: string, init: RequestInit = {}) {
  return fetch(`${FORGE_URL}${path}`, {
    ...init,
    headers: {
      "x-console-key": CONSOLE_KEY,
      "content-type": "application/json",
      ...init.headers,
    },
    cache: "no-store",
  });
}

export async function POST(req: NextRequest) {
  // the owner gate — the console never answers to strangers
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const email = data.user?.email?.toLowerCase();
  if (!email || !ADMINS.includes(email)) {
    return NextResponse.json({ error: "locked" }, { status: 401 });
  }
  if (!CONSOLE_KEY) {
    return NextResponse.json({ error: "console key not configured" }, { status: 503 });
  }

  const body = (await req.json()) as ChatBody;

  try {
    // new chat: create the session in the house directory
    let sessionId = body.sessionId;
    if (body.action === "new" || !sessionId) {
      const create = await consoleFetch("/api/session", {
        method: "POST",
        body: JSON.stringify({
          title: "Studio Console",
          location: { directory: HOUSE_DIR },
        }),
      });
      if (!create.ok) {
        return NextResponse.json({ error: "session create failed" }, { status: 502 });
      }
      const created = await create.json();
      sessionId = created?.data?.id;
      if (!sessionId) {
        return NextResponse.json({ error: "no session id" }, { status: 502 });
      }
      // a brand-new session with no message yet: return the id
      if (!body.message) {
        return NextResponse.json({ sessionId });
      }
    }

    // send the prompt
    const prompt = await consoleFetch(`/api/session/${sessionId}/prompt`, {
      method: "POST",
      body: JSON.stringify({ sessionID: sessionId, text: body.message }),
    });
    if (!prompt.ok) {
      return NextResponse.json({ error: "prompt failed" }, { status: 502 });
    }

    // wait for the agent to finish its turn
    await consoleFetch(`/api/experimental/session/${sessionId}/wait`, {
      method: "POST",
      body: JSON.stringify({ sessionID: sessionId }),
    });

    // read the last assistant message
    const msgs = await consoleFetch(`/api/session/${sessionId}/message`);
    if (!msgs.ok) {
      return NextResponse.json({ error: "message read failed" }, { status: 502 });
    }
    const read = await msgs.json();
    const data = read?.data ?? [];
    let reply = "";
    for (let i = data.length - 1; i >= 0; i--) {
      if (data[i]?.type === "assistant") {
        const texts = (data[i].content ?? [])
          .filter((c: { type: string }) => c.type === "text")
          .map((c: { text: string }) => c.text);
        if (texts.join("").trim()) {
          reply = texts.join("\n");
          break;
        }
      }
    }

    return NextResponse.json({ sessionId, reply });
  } catch (e) {
    return NextResponse.json(
      { error: "console unreachable: " + String(e).slice(0, 120) },
      { status: 502 },
    );
  }
}
