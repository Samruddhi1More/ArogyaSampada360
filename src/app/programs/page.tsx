import type { Metadata } from "next";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { IconCircle, LeafIcon } from "@/components/ui/Icons";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ProgramSplit } from "@/components/sections/ProgramSplit";
import { communityInitiatives, pillars } from "@/content/about";
import { programs } from "@/content/programs";
import { getReportImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Programs",
  description: "Yoga sessions, wellness camps, and the six pillars of Aarogya Sampada 360°.",
};

const yogaFacts = [
  { label: "Time", value: "Monday to Friday, 6:00 AM to 7:00 AM" },
  { label: "Format", value: "Online on weekdays, in person on Sundays" },
  { label: "Who it is for", value: "People who want a consistent movement practice" },
  { label: "Place", value: "Blind School, Koregaon Park, on Sundays" },
];

const campFacts = [
  { label: "Format", value: "On-site health and check-up camps" },
  { label: "Who it is for", value: "Societies, seniors, neighbourhoods, and workplaces" },
  { label: "Reach", value: "Pune, Pimpri Chinchwad, Nashik, and partner campuses" },
  { label: "Next step", value: "Request a camp for your group" },
];

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        variant="full"
        eyebrow="Programs"
        title="How we help people stay well"
        description="Regular yoga, routine wellness camps, and the six pillars that guide daily habits."
        image={getReportImage("yogaBlindSchool")}
        captionPlace="Blind School, Koregaon Park"
        captionDate="Sunday yoga"
      />
      <Section>
        <SectionHeading
          title="Two ways to take part"
          description="Join a regular yoga practice, or ask about a wellness camp for a society, workplace, or community group."
        />
        <div className="space-y-16">
          <ProgramSplit
            title={programs[0].title}
            summary={programs[0].summary}
            image={getReportImage(programs[0].imageKey)}
            facts={yogaFacts}
            href={programs[0].href}
            cta="Explore this program"
            captionPlace="Blind School, Koregaon Park"
          />
          <ProgramSplit
            title={programs[1].title}
            summary={programs[1].summary}
            image={getReportImage(programs[1].imageKey)}
            facts={campFacts}
            href={programs[1].href}
            cta="Explore this program"
            reverse
            captionPlace="Ruturang Society, Pune"
            captionDate="1 June 2025"
          />
        </div>
        <Disclaimer className="mt-10" />
      </Section>
      <Section className="bg-white">
        <SectionHeading
          title="What guidance you receive"
          description="Short notes on the six pillars. Full guidance lives on the About page."
        />
        <ul className="grid gap-4 md:grid-cols-2">
          {pillars.map((pillar) => (
            <li key={pillar.title} className="flex gap-4 rounded-3xl border border-line bg-cream p-4">
              <IconCircle>
                <LeafIcon />
              </IconCircle>
              <div>
                <h2 className="font-display text-xl text-forest">{pillar.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{pillar.text.split(". ")[0]}.</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <SectionHeading
          title="Community initiatives"
          description="These activities sit alongside yoga and camps."
        />
        <ul className="grid gap-4 md:grid-cols-2">
          {communityInitiatives.map((item) => (
            <li key={item.title} className="flex gap-4 rounded-3xl border border-line bg-white p-5">
              <IconCircle>
                <LeafIcon />
              </IconCircle>
              <div>
                <h2 className="font-display text-xl text-forest">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand primaryHref="/programs/regular-yoga" primaryLabel="Ask about yoga" secondaryHref="/contact?interest=Wellness%20Camps" secondaryLabel="Request a camp" />
    </>
  );
}
