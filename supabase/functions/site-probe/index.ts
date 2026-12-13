Deno.serve(async () => {
  try {
    const r = await fetch("https://www.ladyluxeclub.com/", {
      headers: { "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" },
      signal: AbortSignal.timeout(15000),
      redirect: "follow",
    });
    const body = await r.text();
    return new Response(JSON.stringify({ status: r.status, redirected: r.url !== "https://www.ladyluxeclub.com/", len: body.length, hasTitle: body.includes("Lady Luxe") }));
  } catch (e) {
    return new Response(JSON.stringify({ err: String(e).slice(0, 200) }), { status: 502 });
  }
});
