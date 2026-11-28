import type { Metadata } from "next";
import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import styles from "./newsletter.module.css";

export const metadata: Metadata = {
  title: "The Private List — Lady Luxe",
  description:
    "One letter a month — the pieces arriving, the stories behind them, and the occasions worth dressing for. Join the Private List and take 10% off every order as a Club member.",
};

/**
 * The Private List's own door — the URL newsletter campaigns point at.
 * The signup form is the same one the footer carries; the page frames
 * the value and the member discount that rides on the consent.
 */
export default function NewsletterPage() {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>The Lady Luxe Newsletter</p>
        <h1 className={styles.title}>The Private List</h1>
        <p className={styles.sub}>
          One letter a month. The pieces arriving, the stories behind them,
          and the occasions worth dressing for — before anyone else sees
          them.
        </p>

        <div className={styles.perks}>
          <div className={styles.perk}>
            <span className={styles.star}>✦</span>
            <span>
              <strong>First word</strong> — new arrivals and archive releases,
              announced to the list first.
            </span>
          </div>
          <div className={styles.perk}>
            <span className={styles.star}>✦</span>
            <span>
              <strong>The member&rsquo;s discount</strong> — Club members on
              the Private List take 10% off every order, every time.
            </span>
          </div>
          <div className={styles.perk}>
            <span className={styles.star}>✦</span>
            <span>
              <strong>Kept to ourselves</strong> — one letter a month,
              nothing more. Your address is never sold, never shared.
            </span>
          </div>
        </div>

        <div className={styles.formWrap}>
          <NewsletterForm />
        </div>

        <p className={styles.disc}>
          Joining the Private List alone starts the letters. For the 10%
          member discount, also join the{" "}
          <Link href="/club">Club</Link> — free, no card on file — and keep
          your consent ticked. What we hold and what we never do: the{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>

        <Link href="/" className={styles.back}>
          ← Back to the maison
        </Link>
      </div>
    </main>
  );
}
