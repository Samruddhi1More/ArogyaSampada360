"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { eventFilters, type CommunityEvent, type EventStatus } from "@/content/events";

type EventCard = CommunityEvent & { status: EventStatus };

export function EventExplorer({ events }: { events: EventCard[] }) {
  const [filter, setFilter] = useState<(typeof eventFilters)[number]["id"]>("all");

  const visible = useMemo(
    () => (filter === "all" ? events : events.filter((event) => event.category === filter)),
    [events, filter],
  );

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
                active ? "bg-forest text-white" : "bg-white text-forest border border-line"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((event) => (
          <Card key={event.slug}>
            <div className="flex flex-wrap gap-2">
              <Chip>{event.status}</Chip>
              <Chip tone="gold">{event.categoryLabel}</Chip>
            </div>
            <h2 className="mt-4 font-display text-2xl text-forest">{event.title}</h2>
            <p className="mt-2 text-sm text-muted">{event.dateLabel}</p>
            <p className="mt-1 text-sm text-muted">{event.venue}</p>
            <p className="mt-3 text-sm leading-6 text-muted">{event.summary}</p>
            <Link href={`/events/${event.slug}`} className="mt-4 inline-flex text-sm font-semibold text-forest">
              View event →
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
