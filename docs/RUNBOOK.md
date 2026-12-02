# The Lady Luxe Runbook

The operations guide — what runs where, which secret runs which system,
the routine checks, and what to touch when something breaks.

> The project memory (what happened and why) lives in
> [`docs/PROJECT-CONTEXT.md`](docs/PROJECT-CONTEXT.md). This file is the
> *how*, not the *why*.

---

## The map

| Surface | Where it runs | Notes |
|---|---|---|
| The storefront | Vercel (project `smartscott/lady_luxe`) | Auto-deploys on push to `main`. Production = www.ladyluxeclub.com; `ladyluxe.club` 308s to it |
| The database | Supabase (mszrciomhatnmjsqfdij, Pro) | us-east; schema in `supabase/migrations/`, applied via MCP or dashboard |
| Checkout, letters, pricing | Supabase Edge Function `checkout` | The money path — production Square + Resend secrets required |
| Fulfilment desk | Supabase Edge Function `studio-export` + `/studio` | Owner-gated; builds the AlterEgo CSV + the invoice slips |
| Letters | Resend (ladyluxeclub.com, verified) | Customer thank-you · owner ops note · Private List confirmations |
| Payments | Square (production) | `ladyluxeclub.com` on card statements; receipts branded Lady Luxe |
| Product feeds | `/feeds/products.xml` · `.csv` · `/api/feeds/pinterest.csv` | Fresh on every pull (no edge cache) |
| Analytics | Meta Pixel 2270741986825617 · GA4 G-Z5RTHM0XWR · TikTok pixel DC2EGKJC77U6OQMIG9SG · GTM-KFQSK3TH | Carried in `web/app/layout.tsx` |
| IndexNow | Key at `/d2dfd05c1619416aad419182161bc86a.txt` | Ping with `supabase/ping-indexnow.py` |

## The secrets map

| Secret | Lives in | Runs |
|---|---|---|
| `SOGNI_API_KEY` | `.env` | The turntable pipeline + the film pipeline |
| `SQUARE_ACCESS_TOKEN` + `SQUARE_LOCATION_ID` | Supabase function secrets | The checkout charge (production) |
| `SQUARE_ENV` | **Do not set** | Absent = production. Its presence with `sandbox` was the Nov 24-28 bug |
| `RESEND_API_KEY` | Supabase function secrets + Vercel | The letters |
| `ORDER_NOTIFY_EMAIL` | Supabase function secrets | The owner ops note (owner@ladyluxeclub.com) |
| `SUPABASE_URL` + `SUPABASE_SECRET_KEY` | Vercel + function bindings | The server-side pricing + the API routes |
| `SQUARE_WEBHOOK_SIGNATURE_KEY` | Vercel | The webhook receiver (unused until Square Orders exist) |
| The Google/TikTok/Meta pixel IDs | `web/app/layout.tsx` | The funnel |

## The routine

**Every session (the pulse):**
```bash
cd /home/server/lady_luxe && set -a && source .env && set +a && python3 - <<'EOF'
# orders by status, members, the Private List, the fitting-room books
EOF
```
(The pulse script lives in the session history — the checks are: orders,
members, subscribers, letters via the Resend API, and the fitting books.)

**On catalog changes:** re-run `supabase/ping-indexnow.py` (405 URLs to
IndexNow) and let the platforms' scheduled fetches pull the feeds.

**On a new collection or a price change:** the feeds self-update within
the hour; ping IndexNow for the engines.

**Weekly:** the Studio restart if the turntable pipeline is needed:
`python3 turntable_gui.py` (port 3002, localhost only).

## When something breaks

| Symptom | First check |
|---|---|
| A charge fails (`UNAUTHORIZED`) | Supabase → Edge Functions → checkout → Secrets: `SQUARE_ENV` must be absent, `SQUARE_ACCESS_TOKEN` must be the production token |
| No letters | The Resend dashboard (domain verified?) + `RESEND_API_KEY` in the function secrets |
| A letter missing for ONE order | The function logs (Supabase → Logs) — the letter is best-effort, never blocks the charge |
| The Club or a member flow errors | `/api/mail/*` routes need `SUPABASE_URL` + `SUPABASE_SECRET_KEY` on Vercel |
| The feed shows a stale roster | The feed is fresh on every pull — check the product's `status` column first |
| Structured-data warnings | The Product JSON-LD is server-rendered in `app/product/[slug]/page.tsx` |
| The motion looks wrong | `web/public/js/lady-luxe.js` — the rule stands: **hover only, one at a time, pause-and-hold. Do not re-add autoplay** |

## The deployment

- Push to `main` → Vercel builds and serves production (~1 min)
- The fitting room lives on the `fitting-room` branch (preview deployments;
  merge only after the owner's walkthrough)
- Supabase function changes deploy via the MCP (`deploy_edge_function`) —
  the source of truth is the file in this repo; the deployed copy is
  fetched back and diffed after every surgery
- Database changes go through `apply_migration` (they are recorded in the
  project's migration history)

## The fulfilment flow, current

The checkout collects the email and the pieces only — no shipping address
by design (the concierge collects it personally at this volume):

1. A `paid` order lands → the customer letter + the owner ops note fire
   (the ops note carries the customer's email)
2. The owner writes the customer for their shipping address
3. The AlterEgo order is entered (SKUs from the sheet + the address)
4. The invoice slip prints for the parcel; the CSV covers the SKUs

**The revisit trigger:** when orders exceed a handful a day, build the
checkout address collection (the fields → `orders.meta.shipping_address`
→ the slips and the ops note carry it — the design is sketched in the
session history, Nov 29). Until then the manual step is the service.

## The ledger rules

- Test artifacts never sit in the books: dry-run and probe orders are
  deleted on sight
- Every money column reconciles: `total = subtotal − discount + duty +
  shipping` (the function v20+ writes it; the check is one SQL line)
- The donations (`LL-GIFT-*`) ride free, stay out of the feeds and The
  Collection grid, and appear on the Studio sheet only as a line to skip
