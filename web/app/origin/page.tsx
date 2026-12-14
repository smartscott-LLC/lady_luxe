import Link from "next/link";
import styles from "./origin.module.css";

/**
 * Product Origin — where every piece actually comes from.
 * Google's business-information review wants the trading company,
 * registered office, company number, VAT ID and a reachable telephone
 * on the storefront; this page (and the footer block beside it) is that
 * statement, verbatim from the house's own registration.
 */
export const metadata = {
  title: "Product Origin — Lady Luxe",
  description:
    "Who makes, sells and ships every Lady Luxe piece — Alterego, a registered trading name of D&AGF Ltd — and who owns the store: smartscott.com LLC d/b/a Lady Luxe Artelier.",
};

const ORIGIN_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  legalName: "D&AGF Ltd",
  alternateName: "Alterego",
  vatID: "GB907793685",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Unit 11a, iPark, Innovation Drive",
    addressLocality: "Hull",
    postalCode: "HU5 1SG",
    addressCountry: "GB",
  },
  telephone: "+44 1482 623934",
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "01482 623934",
      contactType: "customer service",
      areaServed: "GB",
    },
    {
      "@type": "ContactPoint",
      telephone: "+44 1482 623934",
      contactType: "customer service",
      areaServed: ["US", "GB", "EU"],
    },
  ],
};

export default function OriginPage() {
  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORIGIN_JSONLD) }}
      />
      <div className={styles.inner}>
        <p className={styles.eyebrow}>The House Rules</p>
        <h1 className={styles.title}>Product Origin</h1>
        <p className={styles.sub}>
          Every piece in the collection is sourced, finished and dispatched from one house. Here is
          exactly who that is — on the record.
        </p>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Who makes and ships the pieces</h2>
          <div className={styles.text}>
            <p>
              All products sold on Lady Luxe are supplied and dispatched by{" "}
              <strong>Alterego</strong>, a registered trading name of{" "}
              <strong>D&amp;AGF Limited</strong>. Your parcel, the packing slip and the receipt may
              carry either name — both are the same house.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The company behind it</h2>
          <div className={styles.card}>
            <div className={styles.text}>
              <p>
                <strong>D&amp;AGF Ltd</strong>
                <br />
                Unit 11a, iPark
                <br />
                Innovation Drive
                <br />
                Hull
                <br />
                HU5 1SG
                <br />
                United Kingdom
              </p>
              <p>
                <strong>Telephone</strong>
                <br />
                From within the UK: <a href="tel:01482623934">01482 623934</a>
                <br />
                International: <a href="tel:+441482623934">+44 1482 623934</a>
              </p>
              <p>
                Alterego is a registered trading name of D&amp;AGF Limited, registered Company
                Number: <strong>06148322</strong>. Registered Office: Unit 11a, iPark, Innovation
                Drive, Hull, HU5 1SG, UK.
              </p>
              <p>
                <strong>VAT Number:</strong> GB907793685
              </p>
              <p style={{ fontSize: ".9rem" }}>© 2020 Alterego</p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Who owns this store</h2>
          <div className={styles.text}>
            <p>
              This storefront is owned and operated by <strong>smartscott.com LLC</strong>, doing
              business as <strong>Lady Luxe Artelier</strong> — the name registered with the State
              of Missouri as a fictitious name. The pieces themselves are sourced and dispatched by
              Alterego, a registered trading name of D&amp;AGF Ltd, as detailed above.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>What this means for you</h2>
          <div className={styles.text}>
            <ul className={styles.list}>
              <li>
                Pieces are dispatched from the United Kingdom — see{" "}
                <Link href="/returns">Returns &amp; Delivery</Link> for dispatch times, duties and
                how parcels travel.
              </li>
              <li>
                The registered company, its address and VAT number above are the trading identity
                behind every order and receipt.
              </li>
              <li>
                Questions before or after an order —{" "}
                <a href="mailto:info@ladyluxeclub.com">info@ladyluxeclub.com</a>, or the telephone
                numbers above. A person answers.
              </li>
            </ul>
          </div>
        </section>

        <p className={styles.text} style={{ marginTop: "2rem" }}>
          This page is linked from the footer of every page of this store.
        </p>

        <Link href="/" className={styles.back}>
          ← Back to the maison
        </Link>
      </div>
    </main>
  );
}
