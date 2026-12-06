import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import Script from "next/script";
import { CityGate } from "@/components/CityGate";
import { MetaPixel } from "@/components/MetaPixel";
import { SiteTracker } from "@/components/SiteTracker";
import SiteHeader from "@/components/SiteHeader";
import WhatsAppButton from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/JsonLd";
import { moroccoDestinationSummaries } from "@/data/moroccoData";
import { layoutGraphJsonLd } from "@/lib/seo";
import { rootMetadata } from "@/lib/seo/metadata";
import "./globals.css";

const cormorant = localFont({
  src: "./fonts/cormorant-garamond-latin.woff2",
  weight: "300 700",
  style: "normal",
  variable: "--font-cormorant",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Palatino Linotype", "Palatino", "serif"]
});

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-manrope",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Arial", "Helvetica", "sans-serif"]
});

export const metadata: Metadata = rootMetadata;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="bg-morocco-sand font-sans text-stone-800 antialiased">
        <Script id="meta-pixel" strategy="beforeInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','1737153034453276');fbq('track','PageView');`}
        </Script>
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<img height="1" width="1" style="display:none" alt="" src="https://www.facebook.com/tr?id=1737153034453276&ev=PageView&noscript=1"/>`
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("moroccoMilesIntro")==="seen"){document.documentElement.classList.add("intro-seen")}}catch(e){}`
          }}
        />
        <JsonLd data={layoutGraphJsonLd()} />
        <MetaPixel />
        <SiteTracker />
        <SiteHeader />
        <CityGate />
        {children}
        <WhatsAppButton />
        <footer className="border-t border-morocco-saffron/10 bg-morocco-surface px-5 py-12 text-morocco-sand sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
              <div>
                <p className="font-serif text-3xl">Morocco<span className="text-morocco-saffron">Miles</span></p>
                <p className="mt-2 text-xs text-morocco-sand/50">Journeys remembered long after the road ends.</p>
                <p lang="fr" className="mt-1 text-xs text-morocco-sand/40">Agence de voyages et location de voitures · circuits privés au Maroc.</p>
              </div>
              <p className="text-[9px] uppercase tracking-[0.3em] text-morocco-sand/40">Locally rooted · Privately guided · Tour operator · Made in Morocco</p>
            </div>
            <nav aria-label="Pages" className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.18em] text-morocco-sand/60">
              {[
                ["/tours", "Tours"],
                ["/destinations", "Destinations"],
                ["/car-rental", "Car rental"],
                ["/itinerary-builder", "Build a tour"],
                ["/book", "Book"],
                ["/gallery", "Gallery"],
                ["/our-story", "Our story"],
                ["/faq", "FAQ"],
                ["/contact", "Contact"]
              ].map(([href, label]) => (
                <Link key={href} href={href} className="transition-colors duration-300 hover:text-morocco-saffron">
                  {label}
                </Link>
              ))}
            </nav>
            <nav aria-label="Destinations" className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[10px] uppercase tracking-[0.16em] text-morocco-sand/40">
              {moroccoDestinationSummaries.map((city) => (
                <Link key={city.slug} href={`/destinations/${city.slug}`} className="transition-colors duration-300 hover:text-morocco-saffron">
                  {city.name}
                </Link>
              ))}
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
