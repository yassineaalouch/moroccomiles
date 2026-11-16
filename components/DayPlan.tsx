import Image from "next/image";
import { dayStory, placesInDay } from "@/lib/day-story";
import type { TourDay } from "@/lib/tours";

export function DayStory({ day }: { day: Pick<TourDay, "title" | "description" | "metric"> }) {
  return <p className="mt-3 font-sans text-sm leading-relaxed tracking-wide text-stone-600 sm:text-base">{dayStory(day)}</p>;
}

export function DayPhotos({ title, fallback }: { title: string; fallback?: string }) {
  const places = placesInDay(title);
  const photos = places.length
    ? places
    : fallback
      ? [{ name: title.split("·")[0]?.trim() || title, image: fallback }]
      : [];
  if (!photos.length) return null;

  return (
    <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
      {photos.map((place) => (
        <li key={`${place.name}-${place.image}`}>
          <div className="relative aspect-[4/3] overflow-hidden bg-morocco-sand">
            <Image src={place.image!} alt={place.name} fill sizes="(min-width: 640px) 240px, 45vw" className="object-cover" />
          </div>
          <p className="mt-1.5 text-[10px] uppercase tracking-[0.16em] text-stone-500">{place.name}</p>
        </li>
      ))}
    </ul>
  );
}
