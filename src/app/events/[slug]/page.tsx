import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Photo, PhotoCredit } from "@/components/ui/Photo";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { events, getEventBySlug, getEventStatus } from "@/content/events";
import { site } from "@/content/site";
import { getImage } from "@/lib/unsplash";

type EventPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return { title: "Event" };
  return { title: event.title, description: event.summary };
}

export default async function EventDetailPage({ params }: EventPageProps) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  const image = await getImage(event.imageKey);
  const status = getEventStatus(event.sortDate);

  return (
    <>
      <PageHero eyebrow={event.categoryLabel} title={event.title} description={event.summary} />
      <Section>
        <div className="flex flex-wrap gap-2">
          <Chip>{status}</Chip>
          <Chip tone="gold">{event.dateLabel}</Chip>
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div>
            <Photo image={image} className="h-80 rounded-[2rem]" />
            <PhotoCredit image={image} />
          </div>
          <div className="space-y-4">
            <Card>
              <p className="text-sm font-semibold text-forest">Venue</p>
              <p className="mt-2 text-muted">{event.venue}</p>
            </Card>
            <Card>
              <p className="text-sm font-semibold text-forest">Purpose</p>
              <p className="mt-2 text-muted">{event.purpose}</p>
            </Card>
          </div>
        </div>
      </Section>
      <Section className="bg-white/60">
        <SectionHeading title="Highlights" />
        <ul className="space-y-3 text-muted">
          {event.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {event.partners.length > 0 ? (
          <div className="mt-8">
            <SectionHeading title="Partners" />
            <ul className="space-y-2 text-muted">
              {event.partners.map((partner) => (
                <li key={partner}>{partner}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </Section>
      <Section>
        <SectionHeading
          title="Participate next time"
          description={`Follow ${site.instagramHandle} for the next edition. Registration links are shared there when available.`}
        />
        <div className="flex flex-wrap gap-3">
          <Button href={site.instagramUrl} external>
            Follow Instagram
          </Button>
          <Button href="/get-involved" variant="secondary">
            Get involved
          </Button>
          <Button href="/events" variant="secondary">
            All events
          </Button>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
