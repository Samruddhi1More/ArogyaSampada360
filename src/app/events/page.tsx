import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Photo, PhotoCredit } from "@/components/ui/Photo";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { EventExplorer } from "@/components/sections/EventExplorer";
import { PageHero } from "@/components/sections/PageHero";
import { events, getEventStatus } from "@/content/events";
import { site } from "@/content/site";
import { getImage } from "@/lib/unsplash";

export const metadata: Metadata = {
  title: "Events",
  description: "Public events, sports tournaments, and award ceremonies by Arogya Sampada 360° in Pune.",
};

export default async function EventsPage() {
  const featured = events[0];
  const image = await getImage("women");
  const cards = events.map((event) => ({
    ...event,
    status: getEventStatus(event.sortDate),
  }));

  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Events and community"
        description="Arogya Sampada 360° organizes public events, sports tournaments, and award ceremonies across Pune. Instagram is the primary hub for announcements and registration links."
      />
      <Section>
        <SectionHeading title="Featured event" />
        <Card className="grid gap-6 overflow-hidden p-0 lg:grid-cols-2">
          <Photo image={image} className="h-72 lg:h-full" />
          <div className="p-6">
            <Chip>{getEventStatus(featured.sortDate)}</Chip>
            <h2 className="mt-4 font-display text-3xl text-forest">{featured.title}</h2>
            <p className="mt-3 text-sm text-muted">{featured.dateLabel}</p>
            <p className="mt-1 text-sm text-muted">{featured.venue}</p>
            <p className="mt-4 text-muted">{featured.purpose}</p>
            <Button href={`/events/${featured.slug}`} className="mt-6">
              View event
            </Button>
          </div>
        </Card>
        <PhotoCredit image={image} />
      </Section>
      <Section className="bg-white/60">
        <SectionHeading title="All events" />
        <EventExplorer events={cards} />
      </Section>
      <Section>
        <SectionHeading
          title="Stay updated"
          description={`Follow ${site.instagramHandle} for the next edition, registration links, and live updates.`}
        />
        <div className="flex flex-wrap gap-3">
          <Button href={site.instagramUrl} external>
            Follow Instagram
          </Button>
          <Button href="/get-involved" variant="secondary">
            Volunteer at events
          </Button>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
