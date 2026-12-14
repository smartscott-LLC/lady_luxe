import type { Metadata } from "next";
import Script from "next/script";
import { Suspense } from "react";
import "./globals.css";
import BackToTop from "@/components/BackToTop";
import LuxeRuntime from "@/components/LuxeRuntime";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader, { SiteHeaderFallback } from "@/components/SiteHeader";
import { getSiteAssets } from "@/lib/assets";
import { SOCIAL_URLS } from "@/lib/socials";

export async function generateMetadata(): Promise<Metadata> {
  const A = await getSiteAssets();
  return {
    metadataBase: new URL("https://www.ladyluxeclub.com"),
    title: "Lady Luxe — You deserve to be seen",
    description:
      "A maison de couture for the midnight hours. You deserve to be seen — luxury eveningwear in garnet, amaranth and gold, cut, finished and archived by hand.",
    openGraph: {
      type: "website",
      siteName: "Lady Luxe",
      title: "Lady Luxe — Maison de Couture",
      description:
        "Evening wear in garnet, amaranth and gold — composed, numbered and archived by the house.",
      locale: "en_US",
      url: "https://www.ladyluxeclub.com",
      images: [
        {
          url: A["img-campaign-chaise"] ?? "/brand/imagery/campaign-chaise.webp",
          width: 1536,
          height: 864,
          alt: "The Lady Luxe autumn campaign — garnet silk on the chaise",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Lady Luxe — Maison de Couture",
      description:
        "Evening wear in garnet, amaranth and gold — composed, numbered and archived by the house.",
      images: [A["img-campaign-chaise"] ?? "/brand/imagery/campaign-chaise.webp"],
    },
    icons: {
      icon: [
        { url: A["icon-favicon"] ?? "/brand/favicon.ico" },
        { url: A["icon-favicon-32"] ?? "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      ],
      apple: A["icon-apple-touch-icon"] ?? "/brand/apple-touch-icon.png",
    },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const A = await getSiteAssets();
  return (
    <html lang="en">
      <head>
        {/* Kit typography (Nunito fallback for un-themed kit components) */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@300;400;600;700&display=swap"
        />
        {/* Font Awesome (icons) — webfonts resolve relative to this path */}
        <link rel="stylesheet" href="/vendor/@fortawesome/fontawesome-free/css/all.min.css" />
        {/* Combined brand + kit stylesheet: neumorphism → brand → theme (bump v on brand edits) */}
        <link rel="stylesheet" href={A["css-luxe-all"] ?? "/css/luxe-all.css"} />
      </head>
      <body>
        {/* Google Tag Manager — no-JS fallback must sit right after <body> */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KFQSK3TH"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* Meta Pixel (2270741986825617) — no-JS fallback */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none", visibility: "hidden" }}
            src="https://www.facebook.com/tr?id=2270741986825617&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* Organization structured data — house identity for the index */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Lady Luxe",
              url: "https://www.ladyluxeclub.com",
              logo: "https://www.ladyluxeclub.com/brand/lady-luxe-emblem.webp",
              description:
                "A maison de couture for the midnight hours — evening wear composed, numbered and archived by the house.",
              slogan: "You deserve to be seen.",
              email: "info@ladyluxeclub.com",
              // Products are sold and dispatched by Alterego, a registered
              // trading name of D&AGF Ltd — the seller of record on receipts.
              legalName: "D&AGF Ltd",
              alternateName: "Lady Luxe Artelier",
              vatID: "GB907793685",
              telephone: "+44 1482 623934",
              address: [
                {
                  "@type": "PostalAddress",
                  streetAddress: "700 E 8th St., Unit 14E",
                  addressLocality: "Kansas City",
                  addressRegion: "MO",
                  postalCode: "64106",
                  addressCountry: "US",
                },
                {
                  "@type": "PostalAddress",
                  name: "Registered Office",
                  streetAddress: "Unit 11a, iPark, Innovation Drive",
                  addressLocality: "Hull",
                  postalCode: "HU5 1SG",
                  addressCountry: "GB",
                },
              ],
              sameAs: SOCIAL_URLS,
            }),
          }}
        />
        {/* Shared navigation — every page carries the header and footer.
            usePathname suspends on dynamic routes (params unknown at build),
            so the boundary prerenders the identical bar without the active
            highlight and the real header streams in. */}
        <Suspense fallback={<SiteHeaderFallback />}>
          <SiteHeader />
        </Suspense>
        {children}
        <SiteFooter />
        <BackToTop />
        {/* Kit vendor bundle — jQuery → Popper → Bootstrap → Headroom → kit init.
            The Lady Luxe engine is loaded by <LuxeRuntime src={A["js-lady-luxe"] ?? "/js/lady-luxe.js"} /> (single owner). */}
        <Script src={A["js-kit-bundle"] ?? "/js/kit.bundle.js"} strategy="afterInteractive" />
        {/* Google Tag Manager (GTM-KFQSK3TH) — canonical container loader */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-KFQSK3TH');`}
        </Script>
        {/* GA4 (G-Z5RTHM0XWR) — stream loader + config */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-Z5RTHM0XWR"
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-Z5RTHM0XWR');`}
        </Script>
        {/* Meta Pixel (2270741986825617) — base code */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2270741986825617');
fbq('track', 'PageView');`}
        </Script>
        {/* TikTok Pixel — base code (Events Manager, "tiktok_pixel") */}
        <Script id="tiktok-pixel" strategy="afterInteractive">
          {`!function (w, d, t) {
w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=o||{};n=document.createElement("script");n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
ttq.load('DC2EGKJC77U6OQMIG9SG');
ttq.page();
}(window, document, 'ttq');`}
        </Script>
        <LuxeRuntime src={A["js-lady-luxe"] ?? "/js/lady-luxe.js"} />
      </body>
    </html>
  );
}
