import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Photo } from "@/components/ui/Photo";
import { Section, SectionHeading } from "@/components/ui/Section";
import { EventExplorer } from "@/components/sections/EventExplorer";
import { PageHero } from "@/components/sections/PageHero";
import { events, getEventStatus } from "@/content/events";
import { site } from "@/content/site";
import { getImageFit, getReportImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Events",
  description: "Spotlight events from the Aarogya Sampada 360° Impact Report 2025-26.",
};

export default function EventsPage() {
  const featured = events[events.length - 1];
  const featuredImage = getReportImage(featured.imageKey);
  const cards = events.map((event) => ({
    ...event,
    status: getEventStatus(event.sortDate),
  }));

  return (
    <>
      <PageHero
        variant="full"
        eyebrow="Events"
        title="Spotlight events"
        description="Community events that bring people together for health awareness, recognition, and shared activity."
        image={featuredImage}
        imageFit={featured.imageFit ?? getImageFit(featuredImage)}
        captionPlace={featured.venue}
        captionDate={featured.dateLabel}
      />
      <Section>
        <SectionHeading title="Latest reported event" />
        <article className="grid overflow-hidden rounded-3xl border border-line bg-white lg:grid-cols-[3fr_2fr]">
          <Photo
            image={featuredImage}
            fit={featured.imageFit ?? getImageFit(featuredImage)}
            className="h-72 lg:h-full"
          />
          <div className="flex flex-col justify-center p-6">
            <Chip>{getEventStatus(featured.sortDate)}</Chip>
            <h2 className="mt-4 font-display text-3xl text-forest">{featured.title}</h2>
            <p className="mt-3 text-sm text-muted">{featured.dateLabel}</p>
            <p className="mt-1 text-sm text-muted">{featured.venue}</p>
            <p className="mt-4 text-muted">{featured.purpose}</p>
            <Button href={`/events/${featured.slug}`} className="mt-6 self-start">
              View event
            </Button>
          </div>
        </article>
      </Section>
      <Section className="bg-white">
        <SectionHeading title="All events" />
        <EventExplorer events={cards} />
      </Section>
      <Section>
        <SectionHeading
          title="Stay updated"
          description={`Follow ${site.instagramHandle} for announcements, or contact the trust about the next edition.`}
        />
        <p className="max-w-3xl text-muted">
          Event dates and venues can change. Instagram is the place to watch for public announcements.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={site.instagramUrl} external>
            Follow Instagram
          </Button>
          <Button href="/contact?interest=Events" variant="secondary">
            Contact us
          </Button>
        </div>
      </Section>
    </>
  );
}
