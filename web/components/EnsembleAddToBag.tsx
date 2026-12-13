"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { gaEvent } from "@/lib/ga";
import { fbqTrack } from "@/lib/meta";
import { ttTrack } from "@/lib/tiktok";

const CART_KEY = "lady-luxe-cart";

export type EnsemblePiece = {
  sku: string;
  name: string;
  sizes: { sku: string; size: string }[];
};

/**
 * The ensemble size rail — a set is worn one body at a time, so every
 * piece in it is sized separately: the bra in cup-and-band, the brief
 * in Small/Medium, each mapping to the real AlterEgo variant SKU.
 * The chosen sizes ride on the cart line into the bag, the checkout
 * and the fulfilment sheet.
 */
export default function EnsembleAddToBag({
  sku,
  name,
  price,
  image,
  pieces,
}: {
  sku: string;
  name: string;
  price: number;
  image?: string;
  pieces: EnsemblePiece[];
}) {
  const router = useRouter();
  const [chosen, setChosen] = useState<Record<string, string>>({});
  const [nudge, setNudge] = useState(false);

  const allChosen = pieces.every((p) => chosen[p.sku]);

  const pick = (pieceSku: string, variantSku: string) =>
    setChosen((c) => ({ ...c, [pieceSku]: variantSku }));

  const sizeSummary = () =>
    pieces
      .map((p) => {
        const v = p.sizes.find((s) => s.sku === chosen[p.sku]);
        return v ? v.size : "";
      })
      .filter(Boolean)
      .join(" · ");

  const add = () => {
    if (!allChosen) {
      setNudge(true);
      return;
    }
    try {
      const raw = localStorage.getItem(CART_KEY);
      const cart: {
        sku: string;
        variant?: string;
        size?: string;
        image?: string;
        name: string;
        price: number;
        quantity: number;
        pieces?: { sku: string; name: string; size: string; variant: string }[];
      }[] = raw ? JSON.parse(raw) : [];
      const summary = sizeSummary();
      const existing = cart.find((l) => l.sku === sku && l.size === summary);
      if (existing) existing.quantity += 1;
      else
        cart.push({
          sku,
          size: summary,
          name,
          price,
          image,
          quantity: 1,
          pieces: pieces.map((p) => {
            const v = p.sizes.find((s) => s.sku === chosen[p.sku])!;
            return { sku: p.sku, name: p.name, size: v.size, variant: v.sku };
          }),
        });
      localStorage.setItem(CART_KEY, JSON.stringify(cart));

      const value = price;
      fbqTrack("AddToCart", {
        content_ids: [sku],
        content_type: "product",
        value,
        currency: "USD",
      });
      gaEvent("add_to_cart", { items: [{ item_id: sku, price: value }] });
      ttTrack("AddToCart", { content_id: sku, content_type: "product", quantity: 1 });
    } catch {
      // storage unavailable — the bag cannot persist
    }
    router.push("/bag");
  };

  return (
    <div>
      <div style={{ display: "grid", gap: "0.9rem", margin: "1.2rem 0" }}>
        {pieces.map((p) => (
          <label key={p.sku} style={{ display: "grid", gap: "0.35rem" }}>
            <span
              style={{
                fontSize: "0.72rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--ll-gold-soft)",
              }}
            >
              {p.name}
            </span>
            <select
              className="ll-select"
              value={chosen[p.sku] ?? ""}
              onChange={(e) => pick(p.sku, e.target.value)}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(245,240,230,0.25)",
                color: "var(--ll-cream, #f5f0e6)",
                padding: "0.6rem 0.75rem",
                fontSize: "0.9rem",
                width: "100%",
              }}
            >
              <option value="">Select a size…</option>
              {p.sizes.map((s) => (
                <option key={s.sku} value={s.sku} style={{ color: "#111" }}>
                  {s.size}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      {nudge && !allChosen && (
        <p style={{ fontSize: "0.82rem", color: "var(--ll-gold-soft)", margin: "0 0 0.8rem" }}>
          A set is sized piece by piece — choose every piece so it fits like it was made for you.
        </p>
      )}

      <button
        onClick={add}
        style={{
          width: "100%",
          padding: "0.95rem 1.6rem",
          background: "var(--ll-gold, #D4AF37)",
          border: "none",
          color: "var(--ll-midnight, #1a1025)",
          fontSize: "0.9rem",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          cursor: "pointer",
        }}
      >
        Add the set to the bag
      </button>
    </div>
  );
}
