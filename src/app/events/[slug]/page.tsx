import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Chip } from "@/components/ui/Chip";
import {
  CalendarIcon,
  CheckIcon,
  ExerciseIcon,
  HeartIcon,
  IconCircle,
  LeafIcon,
  LocationIcon,
  LotusIcon,
  PeopleIcon,
} from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";
import { PhotoCaption } from "@/components/ui/PhotoCaption";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ProgramSplit } from "@/components/sections/ProgramSplit";
import { events, getEventBySlug, getEventStatus, type EventCategory } from "@/content/events";
import { credentials, partners } from "@/content/impact";
import { programs } from "@/content/programs";
import { getImageFit, getReportImage } from "@/lib/images";

type EventPageProps = {
  params: Promise<{ slug: string }>;
};

const highlightIcons: Record<EventCategory, () => React.JSX.Element> = {
  awards: HeartIcon,
  sports: ExerciseIcon,
  outreach: LeafIcon,
  yoga: LotusIcon,
};

const partnerNotes = new Map<string, string>([
  ...credentials.map((item) => [item.title === "Fit India Partner" ? "Fit India" : item.title, item.text] as const),
  ...partners.map((item) => [item.name, item.text] as const),
]);

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return { title: "Event" };
  return { title: event.title, description: event.summary };
}

async function EventDetail({ params }: EventPageProps) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  const image = getReportImage(event.imageKey);
  const fit = event.imageFit ?? getImageFit(image);
  const status = getEventStatus(event.sortDate);
  const galleryKey = (event.galleryKeys ?? []).find((key) => key !== event.imageKey);
  const storyImage = galleryKey ? getReportImage(galleryKey) : image;
  const storyFit = galleryKey ? getImageFit(storyImage) : fit;
  const HighlightIcon = highlightIcons[event.category];
  const relatedProgram =
    event.category === "yoga"
      ? programs.find((program) => program.slug === "regular-yoga")
      : event.category === "outreach"
        ? programs.find((program) => program.slug === "wellness-camps")
        : undefined;

  const details = [
    { label: "Date", icon: <CalendarIcon />, value: event.dateLabel },
    { label: "Venue", icon: <LocationIcon />, value: event.venue },
    ...(event.chiefGuest ? [{ label: "Chief guest", icon: <PeopleIcon />, value: event.chiefGuest }] : []),
    { label: "Status", icon: <CheckIcon />, value: <Chip>{status}</Chip> },
  ];

  const story = [
    { title: "Why the trust held it", text: event.story },
    { title: "What participants did", text: event.participants },
  ];

  return (
    <>
      <PageHero
        variant="full"
        eyebrow={event.categoryLabel}
        title={event.title}
        description={event.summary}
        image={image}
        imageFit={fit}
        captionPlace={event.venue}
        captionDate={event.dateLabel}
      />
      <Section>
        <dl className={`grid gap-4 sm:grid-cols-2 ${event.chiefGuest ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {details.map((detail) => (
            <div key={detail.label} className="relative min-h-20 rounded-3xl border border-line bg-white p-4 pl-20 sm:p-5">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-wellness">
                <span className="absolute left-4 top-4 block sm:static sm:mb-4" aria-hidden="true">
                  <IconCircle>{detail.icon}</IconCircle>
                </span>
                {detail.label}
              </dt>
              <dd className="mt-1 text-base font-medium leading-6 text-ink sm:mt-2">{detail.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 grid items-center gap-8 lg:mt-20 lg:grid-cols-2 lg:gap-12">
          <figure>
            <Photo
              image={storyImage}
              fit={storyFit}
              className={`h-72 rounded-[2rem] sm:h-96 ${storyFit === "contain" ? "bg-white p-4" : ""}`}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <PhotoCaption place={event.venue} date={event.dateLabel} />
          </figure>
          <div className="space-y-8">
            {story.map((item) => (
              <div key={item.title} className="flex gap-4">
                <IconCircle>
                  <LeafIcon />
                </IconCircle>
                <div>
                  <h2 className="font-display text-2xl text-forest sm:text-3xl">{item.title}</h2>
                  <p className="mt-3 leading-7 text-muted">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading title="Highlights" />
        <ul className="grid gap-4 md:grid-cols-2">
          {event.highlights.map((item) => (
            <li key={item.title} className="flex gap-4 rounded-3xl border border-line bg-cream p-5 md:last:odd:col-span-2">
              <IconCircle>
                <HighlightIcon />
              </IconCircle>
              <div>
                <h3 className="font-display text-xl text-forest">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
        {event.partners.length > 0 ? (
          <div className="mt-12">
            <SectionHeading compact title="Partners" />
            <ul className={`grid gap-4 ${event.partners.length > 1 ? "md:grid-cols-2" : ""}`}>
              {event.partners.map((partner) => (
                <li key={partner} className="flex gap-4 rounded-3xl border border-wellness/30 bg-fresh/20 p-6">
                  <IconCircle>
                    <PeopleIcon />
                  </IconCircle>
                  <div>
                    <h3 className="font-display text-xl text-forest">{partner}</h3>
                    <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
                      {partnerNotes.get(partner) ?? event.purpose}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Section>

      {relatedProgram ? (
        <Section>
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.18em] text-wellness">Related program</p>
          <div className="rounded-[2rem] border border-line bg-white p-5 sm:p-8 [&_figure]:rounded-3xl">
            <ProgramSplit
              title={relatedProgram.title}
              summary={relatedProgram.summary}
              image={getReportImage(relatedProgram.imageKey)}
              facts={[
                { label: "Format", value: relatedProgram.format },
                { label: "Who it is for", value: relatedProgram.audience },
              ]}
              href={relatedProgram.href}
              cta="Explore this program"
              reverse
            />
          </div>
        </Section>
      ) : null}

      <div className={relatedProgram ? "" : "pt-10 sm:pt-14"}>
        <CtaBand
          title="Connect with us"
          primaryHref="/contact?interest=Events"
          primaryLabel="Contact us"
          secondaryHref="/events"
          secondaryLabel="All events"
        />
      </div>
    </>
  );
}

export default function EventDetailPage({ params }: EventPageProps) {
  return (
    <Suspense fallback={<div className="px-5 py-16 text-muted">Loading event...</div>}>
      <EventDetail params={params} />
    </Suspense>
  );
}
