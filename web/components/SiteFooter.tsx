import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import { SOCIAL_PROFILES } from "@/lib/socials";

const DESKS = [
  { label: "Owner", email: "owner@ladyluxeclub.com" },
  { label: "Business", email: "business@ladyluxeclub.com" },
  { label: "Services", email: "services@ladyluxeclub.com" },
  { label: "General", email: "info@ladyluxeclub.com" },
];

const MOTTO =
  "Elegance not extravagance, inclusive not exclusive, and encourageable not incorrigible. You deserve to be seen.";

/** Shared footer on every page. */
export default function SiteFooter() {
  return (
    <footer id="contact" className="ll-footer">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-5 mb-lg-0">
            <Link href="/" className="ll-footer-brand mb-4">
              <img
                className="ll-emblem"
                src="https://mszrciomhatnmjsqfdij.supabase.co/storage/v1/object/public/assets/brand/lady-luxe-emblem.webp"
                alt="Lady Luxe emblem"
              />
              <span className="ll-script ll-brand-word">Lady Luxe</span>
            </Link>
            <p>
              A maison de couture for the midnight hours. Evening wear in garnet, amaranth and gold
              — cut, finished and archived by hand.
            </p>
            <p
              className="ll-felipa ll-footer-motto"
              style={{ color: "var(--ll-gold-soft)", fontSize: ".95rem", lineHeight: 1.8 }}
            >
              {MOTTO}
            </p>
            <div className="mt-4">
              {SOCIAL_PROFILES.map((s) => (
                <a
                  key={s.platform}
                  className="ll-social mr-2"
                  href={s.url}
                  target="_blank"
                  rel="noopener"
                  aria-label={s.label}
                  title={s.platform}
                >
                  <i className={s.icon} />
                </a>
              ))}
            </div>
          </div>
          <div className="col-lg-3 col-md-4 mb-5 mb-lg-0">
            <h3 className="ll-eyebrow mb-4">Correspondence</h3>
            <ul className="list-unstyled ll-contact ll-contact--page">
              {DESKS.map((desk) => (
                <li key={desk.email}>
                  <span>{desk.label}</span>
                  <a href={`mailto:${desk.email}`}>{desk.email}</a>
                </li>
              ))}
            </ul>
            <p className="mt-3" style={{ color: "rgba(237,231,199,.4)", fontSize: ".8rem" }}>
              Replies within two working days. Always by a person.
            </p>
          </div>
          <div className="col-lg-5 col-md-8">
            <h3 className="ll-eyebrow mb-4">
              <Link href="/newsletter">The Private List</Link>
            </h3>
            <p style={{ color: "rgba(237,231,199,.65)", fontSize: ".92rem" }}>
              Collection previews and archive releases, before anyone else. One letter a month —
              lifestyle, fashion notes, new releases &amp; member perks.
            </p>
            <NewsletterForm />
            <p className="mt-3" style={{ fontSize: ".85rem" }}>
              <Link href="/blog" style={{ color: "var(--ll-gold-soft)" }}>
                From the Journal →
              </Link>
            </p>
          </div>
        </div>
        <hr />
        <p className="ll-footer-legal">
          Products are sourced and dispatched by <strong>Alterego</strong> — a registered trading
          name of D&amp;AGF Ltd, registered Company Number 06148322. Registered Office: Unit 11a,
          iPark, Innovation Drive, Hull, HU5 1SG, UK · VAT Number: GB907793685 · Telephone (UK)
          01482 623934 · (International) +44 1482 623934 · Store owned and operated by
          smartscott.com LLC d/b/a Lady Luxe Artelier, a fictitious name registered with the State
          of Missouri · <Link href="/origin">Product origin</Link>
        </p>
        <div className="ll-footer-crest">
          <img src="/brand/imagery/crest-ivory.webp" alt="Lady Luxe crest" loading="lazy" />
        </div>
        <div className="ll-footer-bottom">
          <span>© 2026 Lady Luxe. All rights reserved.</span>
          <span>
            <Link href="/product/LL-GIFT-CLOTHESFORKIDS">Clothes for Kids — $1</Link>
            {" · "}
            <Link href="/products">The Collection</Link>
            {" · "}
            <Link href="/returns">Returns &amp; Delivery</Link>
            {" · "}
            <Link href="/origin">Product Origin</Link>
            {" · "}
            <Link href="/privacy">Privacy Policy</Link>
            {" · "}
            <Link href="/maison">The Maison</Link>
            {" · "}
            <Link href="/club">The Club</Link>
          </span>
          <span>
            Owned and operated by smartscott.com LLC d/b/a Lady Luxe Artelier · Built by
            smartscott.com LLC
          </span>
        </div>
      </div>
    </footer>
  );
}
