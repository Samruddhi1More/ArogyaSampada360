"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Photo } from "@/components/ui/Photo";
import { PhotoCaption } from "@/components/ui/PhotoCaption";
import { eventFilters, type CommunityEvent, type EventStatus } from "@/content/events";
import { getImageFit, getReportImage } from "@/lib/images";

type EventCard = CommunityEvent & { status: EventStatus };

export function EventExplorer({ events }: { events: EventCard[] }) {
  const [filter, setFilter] = useState<(typeof eventFilters)[number]["id"]>("all");

  const visible = useMemo(
    () => (filter === "all" ? events : events.filter((event) => event.category === filter)),
    [events, filter],
  );

  const years = useMemo(() => {
    const grouped = new Map<string, EventCard[]>();
    for (const event of [...visible].sort((a, b) => b.sortDate.localeCompare(a.sortDate))) {
      const year = event.sortDate.slice(0, 4);
      grouped.set(year, [...(grouped.get(year) ?? []), event]);
    }
    return [...grouped.entries()];
  }, [visible]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Event filters">
        {eventFilters.map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                active ? "bg-forest text-white" : "border border-line bg-white text-forest"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="space-y-12">
        {years.map(([year, yearEvents]) => (
          <section key={year}>
            <h3 className="mb-6 font-display text-2xl text-forest">{year}</h3>
            <div className="grid gap-6 md:grid-cols-2">
              {yearEvents.map((event) => {
                const image = getReportImage(event.imageKey);
                const fit = event.imageFit ?? getImageFit(image);
                const awards = event.category === "awards";
                const sports = event.category === "sports";
                return (
                  <Card
                    key={event.slug}
                    className={`overflow-hidden p-0 ${sports ? "md:col-span-2 md:grid md:grid-cols-2" : ""}`}
                  >
                    <div>
                      <Photo
                        image={image}
                        fit={fit}
                        className={`${awards ? "h-64" : sports ? "h-56 md:h-full" : "h-52"} ${
                          fit === "contain" ? "bg-cream p-3" : ""
                        }`}
                      />
                      <PhotoCaption place={event.venue} date={event.dateLabel} className="px-6 pt-3" />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap gap-2">
                        <Chip>{event.status}</Chip>
                        <Chip tone={awards ? "maroon" : "green"}>{event.categoryLabel}</Chip>
                      </div>
                      <h2 className="mt-4 font-display text-2xl text-forest">{event.title}</h2>
                      <p className="mt-3 text-sm leading-6 text-muted">{event.summary}</p>
                      <Link
                        href={`/events/${event.slug}`}
                        className="mt-auto pt-4 inline-flex text-sm font-semibold text-forest"
                      >
                        View event →
                      </Link>
                    </div>
                  </Card>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
