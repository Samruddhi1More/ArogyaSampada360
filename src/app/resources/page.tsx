import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { IconCircle, LeafIcon } from "@/components/ui/Icons";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { planner, resourceTopics } from "@/content/resources";
import { site } from "@/content/site";
import { getReportImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Resources",
  description: "Preventive health learning, the six pillars, yoga, camps, and the Women's Health Planner from Aarogya Sampada 360°.",
};

const journey = [
  { step: "Learn", text: "Read the preventive-health and pillar notes on this page." },
  { step: "Yoga", text: "Join weekday or Sunday yoga for a regular movement practice." },
  { step: "Camp", text: "Ask about a wellness camp for yourself, a society, or a workplace." },
  { step: "Contact", text: "Write to the trust if you want help taking the next step." },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        variant="full"
        eyebrow="Resources"
        title="Learn with us"
        description="Educational notes and resources on preventive health, the six pillars, yoga, and daily habits."
        image={getReportImage("yogaDay2026")}
        captionPlace="Namdev Mandir Hall, Kasaba Peth"
        captionDate="21 June 2026"
      />
      <Section>
        <Disclaimer />
        <div className="mt-10">
          <SectionHeading
            title="YouTube education"
            description={`Learn at your own pace with educational videos from ${site.youtubeName} on everyday health, nutrition, movement, and community wellness.`}
          />
          <p className="-mt-6 max-w-3xl text-base leading-7 text-muted">
            These videos explain simple ways to look after your health before a problem becomes a crisis. You can learn how daily food choices, regular movement, and rest support your well-being, and how staying connected with a community helps those habits last. Watch on your own or with family, and return to the lessons whenever you need a reminder.
          </p>
          <Button href={site.youtubeUrl} className="mt-6" external>
            {site.youtubeLabel}
          </Button>
        </div>
      </Section>
      <Section className="bg-white">
        <SectionHeading title="Topic groups" />
        <div className="grid gap-6 md:grid-cols-3">
          {resourceTopics.map((topic) => (
            <article key={topic.title} className="rounded-3xl border border-line bg-cream p-6">
              <IconCircle>
                <LeafIcon />
              </IconCircle>
              <h2 className="mt-4 font-display text-2xl text-forest">{topic.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{topic.description}</p>
              <p className="mt-3 text-sm leading-6 text-muted">{topic.detail}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section>
        <div className="grid items-center gap-8 rounded-[2rem] border border-line bg-white p-6 md:grid-cols-[0.8fr_1.2fr] md:p-10">
          <div className="flex h-64 items-center justify-center rounded-[1.5rem] bg-forest text-center text-white">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-fresh">Habit companion</p>
              <p className="mt-3 font-display text-3xl">Women&apos;s Health Planner</p>
            </div>
          </div>
          <div>
            <h2 className="font-display text-3xl text-forest">{planner.title}</h2>
            <p className="mt-3 text-muted">{planner.summary}</p>
            <p className="mt-3 text-sm leading-6 text-muted">{planner.audience}</p>
            <Button href="/resources/womens-health-planner" className="mt-5">
              Request a copy
            </Button>
          </div>
        </div>
        <div className="mt-12">
          <SectionHeading title="From learning to support" />
          <ol className="grid gap-4 md:grid-cols-4">
            {journey.map((item, index) => (
              <li key={item.step} className="rounded-3xl bg-white p-5">
                <p className="text-sm font-semibold text-wellness">0{index + 1}</p>
                <h3 className="mt-2 font-display text-xl text-forest">{item.step}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
              </li>
            ))}
          </ol>
          <Button href="/programs" className="mt-8">
            View programs
          </Button>
        </div>
      </Section>
      <CtaBand primaryHref="/programs" primaryLabel="View programs" />
    </>
  );
}
