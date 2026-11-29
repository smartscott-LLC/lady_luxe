# Lady Luxe

**You deserve to be seen.**

A maison de couture for the midnight hours — high-end lingerie boutique,
couture storefront, real wholesale products. Dropship-first (no
warehouse), curated ensembles as the house line, and AI-generated
**360° turntable films** as the signature product experience.

**LAUNCHED** — live and serving traffic since November 26, 2026.

| | |
|---|---|
| **Store** | [ladyluxeclub.com](https://www.ladyluxeclub.com) · [ladyluxe.club](https://ladyluxe.club) |
| **Stack** | Next.js 16 (App Router, cacheComponents) + Supabase (Pro) + Square + Resend + Sogni AI · AlterEgo dropship |
| **Campaigns** | Meta (Facebook/Instagram), TikTok, Pinterest — pixels armed end-to-end |
| **Memory** | [`docs/PROJECT-CONTEXT.md`](docs/PROJECT-CONTEXT.md) — read first if you are an agent or a new contributor |
| **Operations** | [`docs/RUNBOOK.md`](docs/RUNBOOK.md) — what runs where, the secrets map, the routine checks |

## The house's pages

| Path | Purpose |
|---|---|
| `/` | The homepage — hero film, featured carousel, houses marquee, the atelier band |
| `/products` | **The Collection** — every live piece on one page |
| `/featured` · `/ensembles` | The motion floors — hover brings the films to life |
| `/product/{SKU}` | Product pages — merchant-grade JSON-LD, the letter fires on purchase |
| `/ensemble/{SKU}` | The signature sets — composed from one truth |
| `/bag` · `/checkout` | The money path — Square on-page, $1-tested end to end |
| `/club` · `/fitting-room`* | The members' rooms — measurements, consent, the private mannequin |
| `/newsletter` | The Private List's own door |
| `/returns` · `/privacy` | The house rules — the policy pages the platforms ask for |
| `/studio` | The owner's fulfilment desk (owner-only) |

\* `/fitting-room` lives on the `fitting-room` branch — Club-gated, awaiting merge.

## The key systems

| System | Where | Notes |
|---|---|---|
| Checkout | `supabase/functions/checkout` | Server-priced (never trusts the client), Square production, the member's 10%, donations ride free, the owner ops note + the customer letter on success |
| Letters | `web/lib/mail.ts` + the function | Customer thank-you + owner ops note + the Private List confirmations — by Resend |
| Consent bridge | `/api/mail/consent` | The Club tick and the Private List are one surface — session-verified |
| Unsubscribe | `/api/unsubscribe` | Branded confirm page; one-click header; cross-flips both consent surfaces |
| Product feeds | `/feeds/products.xml` · `.csv` · `/api/feeds/pinterest.csv` | Policy-safe (lib/policy-safe.ts); the Google dialect + the CSV dialect |
| Motion rule | `web/public/js/lady-luxe.js` | Hover only, one card at a time, pause-and-hold; the resting card is the film's own first frame — **never re-add autoplay** |
| Fitting room | `fitting-room` branch | R3F avatar (Violet.glb), measurement-driven skeleton, the Atelier rail (23 pieces) |
| Ping | `supabase/ping-indexnow.py` | 405 URLs to IndexNow on catalog changes |

## Repository layout

| Path | Purpose |
|---|---|
| `web/` | The storefront (Next.js 16). Vercel Root Directory = `web`; auto-deploys on push to `main` |
| `brand/` | The design kit: CSS/JS source (luxe-all.css, lady-luxe.js), fonts, videos, stills, emblem |
| `supabase/` | Functions, migrations, the live tooling (intake, mirror, ping) · one-era data in `supabase/archive/` |
| `scripts/` | The marketplace export + the Pinterest pin batch generators |
| `exports/` | Their outputs (`marketplace-export.csv`, `pinterest-pins.json`) |
| `generate_turntable.py` | Photo → seamless 360° pose-hold turntable (Sogni AI) |
| `turntable_gui.py` | The local Turntable Studio + inbox watcher |
| `tests/` | Pytest suite for the turntable pipeline |
| `docs/` | PROJECT-CONTEXT (memory) · RUNBOOK (ops) · CHANGELOG · email templates · the privacy template |

## Quick start

```bash
cd web && npm install && npm run dev   # http://localhost:3000
```

Secrets live in `.env` (never committed) — `.env.example` documents every
variable, and `docs/RUNBOOK.md` maps which secret runs which system.

## Conventions

- Ports: **3000** storefront dev · **3002** Turntable Studio (localhost only)
- Every stylesheet edit to `web/public/css/luxe-all.css` bumps the `?v=` in
  `web/app/layout.tsx` (cache-bust rule); `lady-luxe.js` likewise via
  `components/LuxeRuntime.tsx`
- Copy is policy-safe: `web/lib/policy-safe.ts` strips flagged terms — hard-flagged
  items are excluded outright (the erotic-named pieces never see a feed)
- Keep `web/public/js/lady-luxe.js` byte-identical to `brand/lady-luxe.js`
- The motion rule stands: **hover only, one at a time, pause-and-hold** — do not
  re-add autoplay (see PROJECT-CONTEXT, Nov 29)
- Product media is mirrored into Supabase Storage — no third-party hotlinking
- Docs stay current: `docs/PROJECT-CONTEXT.md` and `CHANGELOG.md` at the end of
  any session that changes state
