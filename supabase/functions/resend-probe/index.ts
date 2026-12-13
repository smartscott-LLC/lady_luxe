Deno.serve(async () => {
  const key = Deno.env.get("RESEND_API_KEY");
  if (!key) return new Response(JSON.stringify({ err: "no RESEND_API_KEY secret" }), { status: 500 });
  try {
    const r = await fetch("https://api.resend.com/domains", {
      headers: { Authorization: "Bearer " + key },
      signal: AbortSignal.timeout(10000),
    });
    const body = await r.text();
    return new Response(JSON.stringify({ status: r.status, body: body.slice(0, 300) }));
  } catch (e) {
    return new Response(JSON.stringify({ err: String(e).slice(0, 200) }), { status: 500 });
  }
});
