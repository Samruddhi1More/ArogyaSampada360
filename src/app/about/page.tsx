import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { FounderPortrait, Monogram } from "@/components/ui/Photo";
import { IconCircle, LeafIcon } from "@/components/ui/Icons";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";
import {
  communityInitiatives,
  founders,
  methodology,
  methodologySteps,
  organisationChart,
  pillars,
  preventionMission,
  vision,
  wakeUpCall,
} from "@/content/about";
import { credentials } from "@/content/impact";
import { site } from "@/content/site";
import { getReportImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "About",
  description: site.description,
};

const habits = ["Food that supports energy", "Regular movement", "Better sleep", "Community encouragement"];

export default function AboutPage() {
  const managing = organisationChart.filter((group) => group.title !== "Advisory Committee");
  const advisory = organisationChart.find((group) => group.title === "Advisory Committee");

  return (
    <div className="leaf-wash">
      <PageHero
        variant="full"
        eyebrow="About"
        title="Who we are"
        description={`${site.description} The trust is based in Pune and lives by the motto: ${site.motto}`}
        image={getReportImage("team")}
        objectPosition="center 72%"
        captionPlace="Aarogya Sampada 360° team"
        captionDate="Pune"
      />
      <Section>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-wellness">The wake-up call</p>
        <blockquote className="mt-4 max-w-4xl font-display text-3xl leading-snug text-forest sm:text-4xl">
          For many Indian families, a single health emergency can trigger a sudden crisis.
        </blockquote>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <p className="text-muted">{wakeUpCall}</p>
          <p className="text-muted">{preventionMission}</p>
        </div>
      </Section>
      <Section className="bg-white">
        <SectionHeading title="Vision" description={vision} />
        <ul className="flex flex-wrap gap-2">
          {habits.map((habit) => (
            <li key={habit} className="rounded-full bg-fresh/30 px-4 py-2 text-sm font-semibold text-forest">
              {habit}
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <SectionHeading
          title="Six pillars"
          description="These six pillars guide how the trust helps people build sustainable, lifelong health habits."
        />
        <ul className="space-y-4">
          {pillars.map((pillar) => (
            <li key={pillar.title} className="flex gap-4 rounded-3xl border border-line bg-white p-5">
              <IconCircle>
                <LeafIcon />
              </IconCircle>
              <div>
                <h2 className="font-display text-2xl text-forest">{pillar.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{pillar.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <SectionHeading title="Methodology" description={methodology} />
          <ol className="grid gap-4 md:grid-cols-3">
            {methodologySteps.map((step, index) => (
              <li key={step.title} className="rounded-3xl bg-white p-5">
                <p className="text-sm font-semibold text-wellness">Step {index + 1}</p>
                <h3 className="mt-2 font-display text-xl text-forest">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
          <Disclaimer className="mt-6" />
        </div>
      </Section>
      <Section className="bg-white">
        <SectionHeading title="Founders" />
        <div className="grid gap-10 md:grid-cols-2">
          <article>
            <FounderPortrait image={getReportImage("founder")} className="h-48 w-48" />
            <h2 className="mt-5 font-display text-2xl text-forest">{founders[0].name}</h2>
            <p className="mt-2 text-muted">{founders[0].role}</p>
            <p className="mt-3 text-sm leading-6 text-muted">{founders[0].note}</p>
          </article>
          <article>
            <Monogram initials="SS" className="h-48 w-48" />
            <h2 className="mt-5 font-display text-2xl text-forest">{founders[1].name}</h2>
            <p className="mt-2 text-muted">{founders[1].role}</p>
            <p className="mt-3 text-sm leading-6 text-muted">{founders[1].note}</p>
          </article>
        </div>
        <Link href="/contact" className="mt-8 inline-flex text-sm font-semibold text-forest">
          Contact the trust →
        </Link>
      </Section>
      <Section>
        <SectionHeading
          title="Organisation"
          description="The trust is led by the founders and supported by managing and advisory committees."
        />
        <div className="rounded-3xl bg-forest px-6 py-8 text-center text-white">
          <p className="text-sm uppercase tracking-[0.16em] text-fresh">Founders</p>
          <p className="mt-2 font-display text-2xl">Sanjay Shelar · Saroj Shelar</p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {managing.map((group) => (
            <article key={group.title} className="rounded-3xl border border-line bg-white p-5">
              <h2 className="font-display text-xl text-forest">{group.title}</h2>
              <ul className="mt-4 space-y-1 text-sm text-muted">
                {group.members.map((member) => (
                  <li key={member}>{member}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        {advisory ? (
          <article className="mt-4 rounded-3xl border border-line bg-white p-5">
            <h2 className="font-display text-xl text-forest">{advisory.title}</h2>
            <ul className="mt-4 grid gap-1 text-sm text-muted sm:grid-cols-2 md:grid-cols-3">
              {advisory.members.map((member) => (
                <li key={member}>{member}</li>
              ))}
            </ul>
          </article>
        ) : null}
      </Section>
      <Section className="bg-white">
        <SectionHeading title="Credentials" description="Registered standing of the trust." />
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {credentials.map((item) => (
            <li key={item.title} className="rounded-3xl border border-line bg-cream p-5">
              <h2 className="font-display text-xl text-forest">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <SectionHeading
          title="Community initiatives"
          description="Awareness grows fastest when people experience it together."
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
        <div className="mt-12">
          <h2 className="font-display text-2xl text-forest">See the work in practice</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button href="/programs">Explore programs</Button>
            <Button href="/events" variant="secondary">
              View events
            </Button>
          </div>
        </div>
        <Disclaimer className="mt-8" />
      </Section>
    </div>
  );
}
