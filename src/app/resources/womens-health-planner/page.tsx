import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { Photo } from "@/components/ui/Photo";
import { PhotoCaption } from "@/components/ui/PhotoCaption";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { planner } from "@/content/resources";
import { site } from "@/content/site";
import { getReportImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Women's Health Planner",
  description: planner.summary,
};

const steps = [
  "Keep the planner visible daily.",
  "Note the habits you want to practise.",
  "Review progress with consistency, not perfection.",
];

export default function PlannerPage() {
  return (
    <>
      <PageHero
        variant="full"
        eyebrow="Resources"
        title={planner.title}
        description={planner.summary}
        image={getReportImage("womensDay2025")}
        captionPlace="Pune"
        captionDate="9 March 2025"
      />
      <Section>
        <Disclaimer />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-line bg-white p-6">
            <h2 className="font-display text-2xl text-forest">Who it helps</h2>
            <p className="mt-3 text-muted">{planner.audience}</p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Request a copy through Contact if you need the planner. The trust can confirm how a copy will
              be shared.
            </p>
          </div>
          <div className="rounded-3xl border border-line bg-white p-6">
            <h2 className="font-display text-2xl text-forest">What it is</h2>
            <p className="mt-3 text-muted">{planner.purpose}</p>
          </div>
        </div>
      </Section>
      <Section className="bg-white">
        <SectionHeading
          title="How to use it"
          description="Use the planner as a daily habit companion once you have a copy."
        />
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step} className="flex flex-col items-center rounded-3xl bg-cream p-6 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest font-display text-xl text-white">
                {index + 1}
              </span>
              <p className="mt-4 text-muted">{step}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section>
        <SectionHeading
          title="Get the planner"
          description="Request the planner through Contact, email, or Instagram."
        />
        <div className="flex flex-wrap gap-3">
          <Button href="/contact?interest=General%20inquiry">Request the planner</Button>
          <a
            href={`mailto:${site.emails[0]}`}
            className="inline-flex items-center justify-center rounded-full border border-forest bg-white px-5 py-3 text-sm font-semibold text-forest hover:bg-fresh/30"
          >
            Email the trust
          </a>
          <Button href={site.instagramUrl} variant="secondary" external>
            Message Instagram
          </Button>
        </div>
        <div className="mt-12">
          <SectionHeading title="Related work" />
          <p className="text-muted">
            The planner sits alongside the trust&apos;s women&apos;s empowerment work, including the Manikarnika Award
            and International Women&apos;s Day recognition.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Link href="/events/manikarnika-award-2026" className="block">
              <Photo image={getReportImage("manikarnika2026")} className="h-52" />
              <PhotoCaption place="Nehru Memorial Hall, Pune" date="22 March 2026" />
              <p className="mt-2 text-sm font-semibold text-forest">Manikarnika Award →</p>
            </Link>
            <Link href="/events/womens-day-2025" className="block">
              <Photo image={getReportImage("womensDay2025")} className="h-52" />
              <PhotoCaption place="Pune" date="9 March 2025" />
              <p className="mt-2 text-sm font-semibold text-forest">Women&apos;s Day 2025 →</p>
            </Link>
          </div>
        </div>
        <Disclaimer className="mt-8" />
      </Section>
      <CtaBand tone="maroon" />
    </>
  );
}
