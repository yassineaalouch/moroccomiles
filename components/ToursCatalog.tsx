"use client";

import { ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { DayPhotos, DayStory } from "@/components/DayPlan";
import { getTourDurationDays, tourCategories, tours, type Tour, type TourCategory } from "@/lib/tours";

function TourCard({ tour, selected, onToggle }: { tour: Tour; selected: boolean; onToggle: () => void }) {
  return (
    <article className={`flex h-full flex-col overflow-hidden border bg-morocco-canvas ${selected ? "border-morocco-saffron" : "border-morocco-saffron/15"}`}>
      <div className="group relative aspect-[5/3] overflow-hidden">
        <Image
          src={tour.image}
          alt={tour.title}
          fill
          sizes="320px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-morocco-dark/50 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 bg-morocco-sand/90 px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] text-morocco-saffron">
          {tour.duration}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-4 py-4">
        <p className="mb-2 line-clamp-1 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-morocco-saffron">
          <MapPin size={11} className="shrink-0" /> {tour.tagline}
        </p>
        <h3 className="font-serif text-xl leading-tight text-morocco-dark">
          <Link href={`/tours/${tour.id}`} className="transition-colors duration-300 hover:text-morocco-saffron">
            {tour.title}
          </Link>
        </h3>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <button
            type="button"
            onClick={onToggle}
            className="text-left text-[10px] uppercase tracking-[0.2em] text-stone-500 transition-colors duration-300 hover:text-morocco-saffron"
            aria-expanded={selected}
          >
            {selected ? "Hide route" : "Route"}
          </button>
          <Link
            href={`/book?tour=${tour.id}`}
            className="text-[10px] font-bold uppercase tracking-[0.2em] text-morocco-dark transition-colors duration-300 hover:text-morocco-saffron"
          >
            Book
          </Link>
        </div>
      </div>
    </article>
  );
}

function TourStrip({
  days,
  group,
  expandedId,
  onToggle
}: {
  days: number;
  group: Tour[];
  expandedId: string | null;
  onToggle: (id: string) => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const openTour = group.find((tour) => tour.id === expandedId) ?? null;

  const scrollByCard = (direction: number) => {
    const node = scroller.current;
    if (!node) return;
    node.scrollBy({ left: direction * Math.round(node.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section aria-labelledby={`tours-${days}-days`}>
      <div className="mb-3 flex items-center gap-4">
        <h3 id={`tours-${days}-days`} className="font-serif text-2xl leading-none text-morocco-dark sm:text-3xl">
          {days} {days === 1 ? "day" : "days"}
        </h3>
        <span className="h-px flex-1 bg-morocco-saffron/20" aria-hidden="true" />
        <p className="text-[10px] uppercase tracking-[0.28em] text-stone-400">{group.length}</p>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            className="grid size-8 place-items-center border border-morocco-saffron/20 text-morocco-dark transition-colors duration-300 hover:border-morocco-saffron"
            aria-label={`Scroll ${days}-day tours back`}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            className="grid size-8 place-items-center border border-morocco-saffron/20 text-morocco-dark transition-colors duration-300 hover:border-morocco-saffron"
            aria-label={`Scroll ${days}-day tours forward`}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div
        ref={scroller}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-color:rgba(196,145,58,0.45)_transparent] [scrollbar-width:thin]"
        tabIndex={0}
        aria-label={`${days}-day tours`}
      >
        {group.map((tour) => (
          <div key={tour.id} className="w-[78vw] shrink-0 snap-start sm:w-[300px]">
            <TourCard tour={tour} selected={expandedId === tour.id} onToggle={() => onToggle(tour.id)} />
          </div>
        ))}
      </div>

      {openTour && (
        <div className="mt-3 border border-morocco-saffron/15 bg-morocco-canvas px-4 py-4 sm:px-5">
          <p className="text-[10px] uppercase tracking-[0.28em] text-morocco-saffron">{openTour.title}</p>
          <ol className="mt-3 grid gap-3 sm:grid-cols-2">
            {openTour.days.map((day) => (
              <li key={`${openTour.id}-day-${day.day}`} className="border-l border-morocco-saffron/30 pl-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-stone-400">Day {day.day}</p>
                <p className="mt-1 font-serif text-base leading-snug text-morocco-dark">{day.title}</p>
                <DayStory day={day} />
                <DayPhotos title={day.title} fallback={day.image} />
                <p className="mt-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-morocco-saffron">
                  <Clock size={11} /> {day.metric}
                </p>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}

export default function ToursCatalog() {
  const [filter, setFilter] = useState<TourCategory | "all">("all");
  const [dayFilter, setDayFilter] = useState<number | "all">("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categoryTours = useMemo(
    () => (filter === "all" ? tours : tours.filter((tour) => tour.category === filter)),
    [filter]
  );

  const availableDays = useMemo(() => {
    const days = new Set(categoryTours.map((tour) => getTourDurationDays(tour)));
    return [...days].sort((left, right) => left - right);
  }, [categoryTours]);

  const dayGroups = useMemo(() => {
    const source = dayFilter === "all" ? categoryTours : categoryTours.filter((tour) => getTourDurationDays(tour) === dayFilter);
    const grouped = new Map<number, Tour[]>();
    for (const tour of source) {
      const days = getTourDurationDays(tour);
      const list = grouped.get(days);
      if (list) list.push(tour);
      else grouped.set(days, [tour]);
    }
    return [...grouped.entries()].sort(([left], [right]) => left - right);
  }, [categoryTours, dayFilter]);

  const toggleTour = (id: string) => setExpandedId((current) => (current === id ? null : id));

  return (
    <section className="bg-morocco-sand px-5 py-14 text-morocco-dark sm:px-8 sm:py-20 lg:px-12">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-[10px] uppercase tracking-[0.4em] text-morocco-saffron">Recommended passages</p>
            <h2 className="font-serif text-4xl leading-none sm:text-5xl">{tours.length} roads through Morocco.</h2>
          </div>
          <p className="max-w-md font-sans text-sm leading-relaxed text-stone-500">
            Scroll each length sideways.{" "}
            <Link href="/itinerary-builder" className="text-morocco-dark underline decoration-morocco-saffron/50 underline-offset-4 transition-colors hover:text-morocco-saffron">
              Build your own tour
            </Link>
          </p>
        </div>

        <div className="mb-8 space-y-3 border-y border-morocco-saffron/15 py-3">
          <div className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Filter by atmosphere">
            {tourCategories.map((category) => {
              const active = filter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    const nextTours = category.id === "all" ? tours : tours.filter((tour) => tour.category === category.id);
                    setFilter(category.id);
                    setExpandedId(null);
                    setDayFilter((current) => (current === "all" || nextTours.some((tour) => getTourDurationDays(tour) === current) ? current : "all"));
                  }}
                  className={`shrink-0 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                    active ? "text-morocco-dark" : "text-stone-400 hover:text-morocco-dark"
                  }`}
                >
                  <span className={active ? "border-b border-morocco-saffron pb-0.5" : ""}>{category.label}</span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2" aria-label="Filter by length">
            <button
              type="button"
              onClick={() => {
                setDayFilter("all");
                setExpandedId(null);
              }}
              className={`shrink-0 px-2.5 py-1 text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                dayFilter === "all" ? "bg-morocco-dark text-morocco-sand" : "text-stone-400 hover:text-morocco-dark"
              }`}
            >
              All
            </button>
            <div className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {availableDays.map((days) => (
                <button
                  key={days}
                  type="button"
                  onClick={() => {
                    setDayFilter(days);
                    setExpandedId(null);
                  }}
                  className={`shrink-0 px-2.5 py-1 text-[11px] tabular-nums tracking-wide transition-colors duration-300 ${
                    dayFilter === days ? "bg-morocco-dark text-morocco-sand" : "text-stone-500 hover:text-morocco-dark"
                  }`}
                >
                  {days}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-10">
          {dayGroups.map(([days, group]) => (
            <TourStrip key={days} days={days} group={group} expandedId={expandedId} onToggle={toggleTour} />
          ))}
        </div>
      </div>
    </section>
  );
}
