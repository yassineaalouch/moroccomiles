import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Contact MoroccoMiles" },
  robots: { index: false, follow: true },
  alternates: { canonical: "/contact" }
};

export default function FormerAgencyPage() {
  return (
    <main className="bg-morocco-sand px-5 py-32 text-morocco-dark">
      <div className="mx-auto max-w-xl">
        <h1 className="font-serif text-4xl">This agency page has moved.</h1>
        <p className="mt-4 text-sm leading-relaxed text-stone-600">MoroccoMiles is the desk for private tours and car rental in Marrakech.</p>
        <Link href="/contact" className="mt-8 inline-flex bg-morocco-saffron px-6 py-3 text-[10px] font-bold uppercase tracking-[0.22em] text-morocco-dark">
          Go to contact
        </Link>
      </div>
    </main>
  );
}
