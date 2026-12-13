/**
 * The Ad Forge engine — merged from the AtelierOS prototype's creative
 * core and the house's real catalog + policy-safe voice.
 *
 * buildAdPackage drives angle-based copy (editorial, UGC, unboxing,
 * problem/solution, numbered-release) plus hook variations, a UGC
 * storyboard and hashtags. localizeCaption adds the international
 * editions the house's US/Europe/Canada campaigns speak to.
 */
import type { StudioAsset } from "./social-assets";

export const HOUSE_BRAND = {
  name: "Lady Luxe Atelier",
  website: "https://www.ladyluxeclub.com",
  productsUrl: "https://www.ladyluxeclub.com/products",
  ensemblesUrl: "https://www.ladyluxeclub.com/ensembles",
  pixelId: "2270741986825617",
  industry: "Maison de Couture · Luxury Evening Intimates",
  tagline: "A maison de couture for the midnight hours. You deserve to be seen.",
  tone: "Poised, intimate, editorial luxury — garnet silk and gold craftsmanship.",
  audience: "Discerning women and luxury gift shoppers seeking composed, numbered ensembles.",
  primaryColor: "#D4AF37",
  accentColor: "#8B1E3F",
} as const;

export const ANGLES = [
  "Luxury Editorial",
  "UGC Testimonial",
  "Unboxing & Reveal",
  "Problem / Solution",
  "Numbered Release",
] as const;
export type Angle = (typeof ANGLES)[number];

export const REFINES = [
  "Shorter & punchier",
  "More urgent",
  "The Circle VIP",
  "As written",
] as const;

export const LANGS = ["English", "French", "Spanish", "Italian", "German"] as const;

const _money = (p: number | null) => (p != null ? `$${p.toFixed(2)}` : "");

export interface AdPackage {
  hook: string;
  headline: string;
  primaryText: string;
  cta: string;
  targetUrl: string;
  hookVariations: string[];
  ugcScript: { time: string; visual: string; audio: string }[];
  hashtags: string;
}

export function buildAdPackage({
  asset,
  angle,
  customHook,
  refine,
}: {
  asset: StudioAsset;
  angle: Angle;
  customHook?: string;
  refine?: string;
}): AdPackage {
  const itemName = asset.name;
  const priceText = asset.price != null ? ` ($${asset.price.toFixed(2)})` : "";
  const targetUrl = asset.pageUrl;
  const isHouse = asset.kind === "ensemble";

  const angleHooks: Record<Angle, string> = {
    "Luxury Editorial": `Composed as one gesture, never assembled from a catalog. Meet ${itemName}.`,
    "UGC Testimonial": `POV: You finally found evening wear that feels like a private maison — not fast fashion.`,
    "Unboxing & Reveal": `Wait until you see the lace and silhouette on ${itemName} when the box opens...`,
    "Problem / Solution": `Tired of piecing together intimates that never match in tone or silhouette?`,
    "Numbered Release": `Numbered on release & entered in the house archive — ${itemName}.`,
  };

  let hook = customHook?.trim() || angleHooks[angle];
  const headline = itemName;
  let cta =
    angle === "Numbered Release" ? "Claim Yours Now" : isHouse ? "Shop Ensemble" : "Shop the Look";

  let primaryText = `${hook}\n\n${HOUSE_BRAND.tagline}\n\n🔗 ${targetUrl}`;

  if (refine && refine !== "As written") {
    const note = refine.toLowerCase();
    if (note.includes("short") || note.includes("punch")) {
      primaryText = `${hook}\n\n${itemName}${priceText}. ${HOUSE_BRAND.tagline}\n🔗 ${targetUrl}`;
    } else if (note.includes("urgent") || note.includes("scarc")) {
      hook = `Limited numbered release — once archived, it is gone. ${hook}`;
      primaryText = `${hook}\n\n${itemName}${priceText} is composed in small numbered runs. Claim yours before the archive closes.\n🔗 ${targetUrl}`;
      cta = "Claim Yours Now";
    } else if (note.includes("vip") || note.includes("circle")) {
      primaryText = `${hook}\n\nMembers of the Circle receive early access and private house pricing on ${itemName}. Join free today.\n🔗 ${targetUrl}`;
      cta = "Unlock VIP Access";
    }
  }

  const hookVariations = [
    `Why discerning women are switching to numbered, house-composed ensembles.`,
    `Elegance, not extravagance. ${itemName} is made for low light and long memories.`,
    `You deserve to be seen — styled as one complete evening gesture.`,
  ];

  const ugcScript = [
    {
      time: "0:00 – 0:03",
      visual: "Warm candlelit close-up of hands untying the garnet ribbon on the house box.",
      audio: `"${hook}"`,
    },
    {
      time: "0:03 – 0:09",
      visual: `Slow pan across the fabric of ${itemName}, lace and silhouette in low light.`,
      audio: `"Every piece from ${HOUSE_BRAND.name} is composed as one set — no guessing."`,
    },
    {
      time: "0:09 – 0:15",
      visual: "The numbered archive card over the piece; the price holds the frame.",
      audio: `"It's numbered on release, entered in the house archive."`,
    },
    {
      time: "0:15 – 0:20",
      visual: "End card — the house emblem and www.ladyluxeclub.com.",
      audio: `"Tap below. You deserve to be seen."`,
    },
  ];

  return {
    hook,
    headline,
    primaryText,
    cta,
    targetUrl,
    hookVariations,
    ugcScript,
    hashtags:
      "#LadyLuxeAtelier #LadyLuxeClub #MidnightCollection #LuxuryLingerie #EveningIntimates",
  };
}

/** The international caption editions for the Europe campaigns. */
const EDITIONS: Record<string, { pre: string; post: string }> = {
  French: {
    pre: "🇫🇷 Édition Française — ",
    post: "\n\nÉlégance, non extravagance. Découvrez la collection sur ladyluxeclub.com ✨",
  },
  Spanish: {
    pre: "🇪🇸 Edición en Español — ",
    post: "\n\nElegancia, no extravagancia. Descubre la colección en ladyluxeclub.com ✨",
  },
  Italian: {
    pre: "🇮🇹 Edizione Italiana — ",
    post: "\n\nEleganza, non stravaganza. Scopri la collezione su ladyluxeclub.com ✨",
  },
  German: {
    pre: "🇩🇪 Deutsche Ausgabe — ",
    post: "\n\nEleganz statt Extravaganz. Entdecke die Kollektion auf ladyluxeclub.com ✨",
  },
  English: { pre: "", post: "" },
};

export function localize(text: string, lang: string): string {
  const e = EDITIONS[lang];
  if (!e) return text;
  return `${e.pre}${text}${e.post}`;
}

export const RATIOS = ["9:16", "4:5", "1:1"] as const;
export type Ratio = (typeof RATIOS)[number];

export function ratioDims(r: Ratio): { w: number; h: number } {
  return r === "9:16"
    ? { w: 720, h: 1280 }
    : r === "1:1"
      ? { w: 900, h: 900 }
      : { w: 800, h: 1000 };
}

/** The AtelierOS luxury canvas — obsidian ground, brand glow, couture frame. */
export function renderAdVisual({
  imageUrl,
  headline,
  brandText = "LADY LUXE ATELIER",
  cta,
  price,
  domain = "ladyluxeclub.com",
  ratio,
}: {
  imageUrl?: string;
  headline: string;
  brandText?: string;
  cta: string;
  price?: number | null;
  domain?: string;
  ratio: Ratio;
}): Promise<string> {
  const { w, h } = ratioDims(ratio);
  const primary = "#D4AF37";
  const accent = "#8B1E3F";

  return new Promise((resolve) => {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d")!;
    void accent;

    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, "#0B090C");
    bgGrad.addColorStop(0.55, "#190C12");
    bgGrad.addColorStop(1, "#09090B");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const glow1 = ctx.createRadialGradient(w * 0.25, h * 0.22, 20, w * 0.25, h * 0.22, w * 0.65);
    glow1.addColorStop(0, `${accent}66`);
    glow1.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, w, h);

    const glow2 = ctx.createRadialGradient(w * 0.8, h * 0.78, 20, w * 0.8, h * 0.78, w * 0.6);
    glow2.addColorStop(0, `${primary}44`);
    glow2.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, w, h);

    const finish = () => {
      ctx.strokeStyle = `${primary}88`;
      ctx.lineWidth = 2;
      ctx.strokeRect(14, 14, w - 28, h - 28);
      ctx.strokeStyle = `${primary}33`;
      ctx.lineWidth = 1;
      ctx.strokeRect(19, 19, w - 38, h - 38);

      ctx.fillStyle = primary;
      ctx.font = "600 18px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText(brandText, w / 2, 46);

      ctx.beginPath();
      ctx.moveTo(w / 2 - 48, 64);
      ctx.lineTo(w / 2 + 48, 64);
      ctx.strokeStyle = primary;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // the headline band at the foot
      const bandH = Math.round(h * 0.22);
      const bandY = h - bandH;
      const fade = ctx.createLinearGradient(0, bandY - 60, 0, h);
      fade.addColorStop(0, "rgba(0,0,0,0)");
      fade.addColorStop(1, "rgba(0,0,0,0.9)");
      ctx.fillStyle = fade;
      ctx.fillRect(0, bandY - 60, w, h);

      // headline: wrap to three lines max
      ctx.fillStyle = "#F5F0E6";
      ctx.font = "italic 700 34px Georgia, serif";
      const words = headline.split(/\s+/);
      const lines: string[] = [];
      let cur = "";
      for (const word of words) {
        const test = cur ? `${cur} ${word}` : word;
        if (ctx.measureText(test).width > w - 140 && cur) {
          lines.push(cur);
          cur = word;
        } else cur = test;
      }
      if (cur) lines.push(cur);
      const show = lines.slice(0, 3);
      for (let i = 0; i < show.length; i++) {
        ctx.fillText(show[i], w / 2, bandY + 30 + i * 40);
      }

      // CTA band
      const btnY = h - 110;
      const btnLabel =
        price != null ? `${cta.toUpperCase()} · $${price.toFixed(2)}` : cta.toUpperCase();
      ctx.font = "600 15px sans-serif";
      const tw = ctx.measureText(btnLabel).width + 48;
      ctx.fillStyle = primary;
      ctx.beginPath();
      ctx.roundRect((w - tw) / 2, btnY, tw, 44, 22);
      ctx.fill();
      ctx.fillStyle = "#0B090C";
      ctx.fillText(btnLabel, w / 2, btnY + 28);

      ctx.fillStyle = "#A1A1AA";
      ctx.font = "500 13px sans-serif";
      ctx.fillText(domain, w / 2, h - 24);

      resolve(canvas.toDataURL("image/png"));
    };

    if (imageUrl) {
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const scale = Math.max(w / img.width, h / img.height);
        ctx.save();
        ctx.globalAlpha = 0.9;
        ctx.drawImage(
          img,
          (w - img.width * scale) / 2,
          (h - img.height * scale) / 2 - 40,
          img.width * scale,
          img.height * scale,
        );
        ctx.restore();
        finish();
      };
      img.onerror = () => finish();
      img.src = imageUrl;
    } else {
      ctx.save();
      ctx.strokeStyle = `${primary}35`;
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.ellipse(w / 2, h * 0.4, 140 + i * 32, 210 + i * 24, Math.PI / 8, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = `${primary}18`;
      ctx.font = "italic 220px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("LL", w / 2, h * 0.47);
      ctx.restore();
      finish();
    }
  });
}
