# Changelog

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com); dates in UTC-6.

## [2026-12-10] — the house goes live: the studio, the console, the campaign

### Infrastructure
- **The console chain is live**: `forge.ladyluxeclub.com` → the gate proxy
  (house key + self-healing Basic-auth token rotation) → the OpenCode server
  on smartserver (systemd, the house context loaded). The dashboard's
  Console page talks to the agent through it.
- **The Meta connection is durable**: the Explorer token exchanged for a
  59-day long-lived token, wired into the ads MCP and the console env;
  a monthly timer re-exchanges it silently (first run Jan 1). The
  system-user token is parked — Meta's mint and SMS gates block it until
  the account's verified contact situation settles (two system users
  created and waiting: Lady Luxe Console + Lady Luxe Admin).
- **A business-owned ad account exists**: "Lady Luxe — Main"
  (2617995648613403), created in Business Manager, owned by Lady Luxe
  Atelier, with the Conversions API system user assigned (Manage
  campaigns) and the ladyluxe pixel shared to it. The personal ad
  account (979992144832367) is dormant — the old Traffic campaign was
  deleted, the account costs nothing.

### Added
- **The social studio went live on main**: the hub, the Composer, the
  Queue, the Forge, the Console, and the Creative Studio (the
  AtelierOS merge — the angle-driven copy engine, the luxury canvas
  renderer at 9:16/1:1/4:5, the international caption editions, the
  policy-safe voice on every generated word, staging to the queue as
  drafts). All rooms gated through `lib/staff.ts` — the allowlist was
  the old test email; the real account (s.slater@smartscott.com) was
  locked out until the list moved to one shared file.
- **Vercel env vars** (CONSOLE_KEY, FORGE_URL) — added via the authed
  CLI and deployed; the console route answers 401 to strangers and
  proxies the agent to the owner.

### Fixed
- **The bag was double-marking-up ensembles 2.4×** — the bag re-priced
  every line as wholesale × 2.4 via the products table; ensembles live
  in bundles, the lookup missed, and the fallback treated their retail
  price as wholesale. The Garnet showed $301.20 instead of $125.50.
  Lines now re-price from retail_price (products) and the bundle price
  (ensembles) — and the bag's duty line mirrors the checkout exactly
  (ensembles bill no duty).
- **The checkout priced products the same way** — retail_price is now
  authoritative there too ($49.08 for the YesX set, not $65.45).
- **The ensemble pages 404'd** — the size-picker change embedded
  bundle_items twice in one PostgREST query; one merged embed fixed it.
- **The header/footer emblem 404'd** — the components pointed at
  `/assets/brand/...` (a phantom path); they now render from the
  site_assets manifest's bucket URL.
- **`/sitemap` 404'd** — redirects to `/sitemap.xml`.
- **The atelier domains consolidate onto the primary** —
  ladyluxeatelier.com/.online 301 into www.ladyluxeclub.com (brand
  protection without duplicate-content penalties).

### Added (store)
- **Per-piece size selection for ensembles** — a set is worn one body at
  a time: the bra sizes in cup-and-band, the brief in Small/Medium; the
  picker maps every choice to the real AlterEgo variant SKU and the
  sizes ride the cart line into the bag, the checkout and the
  fulfilment sheet. `studio-export` honours the chosen sizes (the
  all-sizes expansion is the legacy fallback).
- **The Purchase event, both sides, deduplicated** — the checkout
  function fires the Conversions API Purchase through the pixel's
  gateway (value, contents, hashed email, event_id order-<id>) the
  moment Square confirms; the thank-you state fires the browser pixel
  with the same id. Meta counts one sale.
- **The pixel is bound to the ad account** — the ladyluxe dataset
  (2270741986825617) shared to Lady Luxe — Main via the asset-sharing
  API; it has been firing browser + CAPI events since Dec 2.

### Campaign
- **LIVE at $20.00/day on the business account** — objective
  OUTCOME_SALES, ad set optimizing INITIATE_CHECKOUT on the pixel,
  four house commercials (the owner's own edits: the 9:16 and 4:5
  house spots, the monochrome, and the Savannah — the owner's voice on
  the soundtrack), delivering to Women 18–65 in the US, Canada and
  Europe (18 EU countries). The targeting was re-set twice by the
  owner; the learning clock restarted Dec 9.
- Cloudflare **Bot Fight Mode** enabled — verified bot traffic
  (Google, Meta) passes; the first crawl probe got 429'd as designed.

---

## [2026-11-29] — the money path closed, the motion rule final

### Fixed
- **The checkout was in sandbox mode** until Nov 28 — the Nov 24 "paid" order
  carried a squareupsandbox receipt and no email (the letters didn't exist
  yet). Production secrets + location swapped in; the fake-nonce probe now
  confirms production (Card nonce not found, not UNAUTHORIZED)
- **The order insert had silently dropped the `total` column** — the ledger
  stored $0.00 while the charge was $0.90 (v20 restores it; the two test rows
  backfilled)
- **The Royal Velvet / Noir & Ivory storage images were uploaded crossed** —
  each filename held the other ensemble's look; all four overwritten
  byte-proven (origin sizes swapped)
- The gift band was rendering semi-transparent (a reveal animation that
  never fired on the injected section) and the bag threatened $9.95
  shipping on a $1 gift — both fixed; the donation rule now lives in the
  server, the checkout page and the bag alike

### Added
- **The money path closed with real money**: the $1 Clothes for Kids test —
  charge in banking, the customer letter, the owner ops note
  (ORDER_NOTIFY_EMAIL=owner@ladyluxeclub.com, built into the function),
  the production receipt, the ledger reconciled
- **The $1 Clothes for Kids gift tile** — footer link + homepage band;
  donations ride free (no shipping, no duty), excluded from the feeds and
  The Collection grid; the wholesale column widened to numeric(12,4) so
  the generated retail lands on the dollar
- **The social profiles**: the six real handles in the footer and the
  Organization schema (sameAs + address + email); the dead handles removed
- **The Privacy Policy** (`/privacy`) — ported from the house's own
  template, rewritten to reflect the storefront
- **The Collection** (`/products`) — the full catalog on one page, in the
  sitemap and the footer

### Changed
- **The motion rule, final**: the cards show the FILM PAUSED AT ITS OWN
  FIRST FRAME as the resting state — never the webp still; hover takes
  off from the exact frame on display; mouse-leave pauses and holds;
  never more than one card in motion. Autoplay modes of every kind are
  gone — do not re-add them (the continuous-motion attempt crashed the
  room: fifteen simultaneous decodes)
- The footer strip lit: functional links in soft gold, the strip lifted
  from 40% to 68% cream

## [2026-11-28] — SEO: the four deliverables

### Added
- Merchant-grade Product JSON-LD (shippingDetails + hasMerchantReturnPolicy,
  server-rendered) and per-product generateMetadata — the merchant-listing
  warnings clear without Merchant Center
- **`/api/feeds/pinterest.csv`** — the policy-safe catalog feed (ensembles
  lead, bridal/corsets/robes follow, hard-flagged houses excluded,
  adult=false, quoted USD prices) — tested: 93 rows, zero parsing errors
- `scripts/export-marketplaces.ts` → `exports/marketplace-export.csv` —
  the top 15 by true margin for Poshmark/eBay
- `scripts/generate-pin-copy.ts` → `exports/pinterest-pins.json` — 39 pins
  (13 pieces × 3 boards); The Midnight Collection curated for real (it had
  sat empty since seeding)
- `web/lib/policy-safe.ts` — the sanitizer every listing speaks through

### Fixed
- The Club page crashed for every visitor (React #310 — a hook after an
  early return); all hooks now precede the conditional returns
- The welcome letter route's PostgREST upsert and the consent bridge's
  member sync

## [2026-11-27] — launch day + the email flows

### Added
- **The email system (Resend, ladyluxeclub.com verified)**: the order
  thank-you (checkout function), the Club welcome, the Private List
  confirmation, the branded unsubscribe flow (confirm page + one-click),
  the consent bridge between the Club tick and the list
- The `members` measurement + token columns (the unsubscribe + fitting
  room keys)
- Club signup `emailRedirectTo` → /auth/confirm; the members trigger now
  carries marketing_consent

## [2026-11-26] — launch + the house rules

### Added
- **LAUNCHED** — DNS live (ladyluxe.club connected), Vercel serving
  production, the first real traffic
- **Returns & Delivery** (`/returns`) — the maison's terms with the Kansas
  City returns desk
- The Square webhook receiver hardened (200 on every accepted event) —
  the sandbox era diagnosed via its receipts

## [2026-11-25] — the catalog at scale
- 385 live products (the house imports + the component pieces), the
  $45-floor curation executed, the AlterEgo dropship confirmed

## [Unreleased]

### In progress
- The fitting room (`fitting-room` branch): the R3F avatar, the
  measurement-driven skeleton, the Atelier rail (23 garments) — awaiting
  the owner's walkthrough and merge
- The Concierge button — the design conversation is with the owner


### Added (2026-11-19)
- **Four products live with 360° turntable films**: Sasha Set BN6715, YX880
  Leopard Robe, YX882 Mesh Bra Set, BN6673 Peignoir Burgundy — media mirrored
  to Supabase storage, product rows inserted, product pages verified 200 with
  turntables streaming
- Turntables #2 and #3 verified: YX880 Leopard Robe (seam 2.21) and YX882
  Mesh Bra Set (2.35) — each 10.125s / 243 frames, ~58 SPARK quoted
- BN6673 Burgundy Peignoir: two failed renders (subject duplicated in the
  180° frame — ambiguous "over her shoulder" prompt clause); **root cause
  fixed permanently in the angle prompts** (commit 9ab763a) and v3 verified
  clean (single subject). Finished film: seam 2.91
- `docs/sogni-api-endpoints.md`: full Sogni REST surface (86 endpoints,
  saved from docs.sogni.ai)
- Fixed docs mix-up: master context file had been renamed to
  `api_reference.md`; restored to `docs/PROJECT-CONTEXT.md`

## [2026-11-16]

### Added
- `disableNSFWFilter=True` on every Sogni generation request — required for
  lingerie content; the account-level filter was silently withholding results
  (job completes with `sensitiveContentWithheld=true`, no media to download)
- Actionable pipeline error when a job result is withheld (`job.is_nsfw`)
- First verified end-to-end turntable: Sasha-set-1 (BN6715), 10.125s / 243
  frames / 768×1024, mp4+webm+manifest, seam RMS 2.31, cost $0.29 / 58.1 SPARK
- Project docs: `README.md`, `docs/PROJECT-CONTEXT.md`, this `CHANGELOG.md`

### Fixed
- Pipeline JSON logging no longer routed through rich (rich wrapped lines at
  the 80-column pipe default, splitting every JSON record and breaking all
  line-oriented consumers, including the Studio's event pump)

## [2026-11-14]

### Added
- **Turntable Studio** (`turntable_gui.py` + `turntable_gui.html`): local web
  GUI on 127.0.0.1:3002 — drag-and-drop upload, job queue with live stage and
  cost progress, cancel support, results gallery with hover-play previews and
  downloads, saved defaults, and an inbox watcher (`~/turntable-inbox/`) that
  auto-processes dropped files
- **Turntable pipeline** (`generate_turntable.py`, 50 pytest cases): async
  state machine — preflight/normalize → background conditioning (Krea identity
  edit) → quarter-turn keyframes (90/180/270) → keyframe-guided H3 video →
  ffmpeg packaging (seam blend, mp4 faststart + webm + manifest with pose
  timestamps). Per-asset resume, cost guard, exponential backoff honoring
  Retry-After, consent-refusal model fallback, graceful SIGINT → project
  cancellation
- Video engine per owner spec: `minimax-h3-fastvideo-int8_flf2v_turbo`
  (FastH3 Turbo) with catalog LoRAs `h3-mystic-xxx-v5` and
  `h3-vbvr-video-reasoning`; VBVR-style literal stepwise cinematography prompt
- `.env.example` documenting all pipeline configuration

### Changed
- Default LoRA pair and video model configurable via `--lora` / env

## [2026-11-14] — storefront fixes

### Fixed
- Marquee hydration warning: engine performs a zero-write no-op on
  React-rendered tracks and binds only after the `data-ll-armed` sentinel set
  by `<LuxeMarquee />` inside its Suspense boundary

## [2026-11-12]

### Added
- Intake pipeline for hand-curated new arrivals: `intake-new-arrivals.py`,
  `upload-intake.mjs`, `intake-template.md` (MD + media → Supabase)

## [2026-11-12] — earlier

### Added
- Hydration-safe hover engine wiring (`LuxeRuntime`, `LuxeMarquee`,
  `useLuxeBind`), single owned `<Script>` for `lady-luxe.js`
- Launch catalog loaded: 17 products + 5 ensembles with real economics;
  22 images mirrored to Supabase CDN
- AlterEgo feed integration and frozen-catalog snapshot
