import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type PageProps = {
  params: { id: string };
};

export function generateStaticParams() {
  return [{ id: "11" }];
}

export function generateMetadata(): Metadata {
  return {
    title: { absolute: "Car rental | MoroccoMiles" },
    robots: { index: false, follow: true },
    alternates: { canonical: "/car-rental" }
  };
}

export default function FormerCarPage({ params }: PageProps) {
  if (params.id !== "11") notFound();

  return (
    <main className="bg-morocco-sand px-5 py-32 text-morocco-dark">
      <div className="mx-auto max-w-xl">
        <h1 className="font-serif text-4xl">This car page has moved.</h1>
        <p className="mt-4 text-sm leading-relaxed text-stone-600">The fleet is now on the MoroccoMiles car rental page.</p>
        <Link href="/car-rental" className="mt-8 inline-flex bg-morocco-saffron px-6 py-3 text-[10px] font-bold uppercase tracking-[0.22em] text-morocco-dark">
          Go to car rental
        </Link>
      </div>
    </main>
  );
}
