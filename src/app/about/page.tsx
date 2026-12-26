import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: site.description,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={`About ${site.name}`}
        description={`${site.description} The trust is based in ${site.location}.`}
      />
      <Section>
        <Card className="bg-fresh/20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-wellness">Motto</p>
          <p className="mt-3 font-display text-3xl text-forest">{site.motto}</p>
          <p className="mt-4 text-muted">
            Formal mission and vision statements will be published here once confirmed by the trust.
            Until then, the public overview and motto guide the work.
          </p>
        </Card>
      </Section>
      <Section className="bg-white/60">
        <SectionHeading title="Focus areas" />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["Wellness", "Holistic health coaching and sustainable habit support."],
            ["Women's empowerment", "Recognition, community, and tools such as the Women's Health Planner."],
            ["Supportive community", "Events, clubs, and shared motivation for healthier living."],
          ].map(([title, text]) => (
            <Card key={title}>
              <h2 className="font-display text-2xl text-forest">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section>
        <SectionHeading title="What we do" />
        <ul className="grid gap-3 text-muted md:grid-cols-2">
          <li>Weight and metabolic-health support</li>
          <li>Health coach training in Pune</li>
          <li>Wellness tools such as the Women&apos;s Health Planner</li>
          <li>Public events, sports tournaments, and award ceremonies</li>
          <li>Generational outreach with seniors and children</li>
        </ul>
      </Section>
      <Section className="bg-white/60">
        <SectionHeading
          title="Mentors"
          description="Community posts associate health coach training with mentors Sanjay Shelar and Saroj Shelar. Photos and full bios will be added when supplied."
        />
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <h2 className="font-display text-2xl text-forest">Sanjay Shelar</h2>
            <p className="mt-2 text-sm text-muted">Mentor associated with health coach training.</p>
          </Card>
          <Card>
            <h2 className="font-display text-2xl text-forest">Saroj Shelar</h2>
            <p className="mt-2 text-sm text-muted">Mentor associated with health coach training.</p>
          </Card>
        </div>
      </Section>
      <Section>
        <SectionHeading
          title="Values"
          description="Named values will be published after the trust confirms them. Current public themes are fitness as a form of wealth, women's dignity, community support, and healthy habits across generations."
        />
        <SectionHeading title="Community timeline" />
        <div className="space-y-4">
          {[
            ["March 2026", "Manikarnika Award Distribution Ceremony"],
            ["April 2026", "APL — Aarogya Premier League"],
            ["2026", "Sahjeevan Gaurav Puraskar"],
            ["Recurring", "International Senior Citizens Day and Children's Day activities"],
          ].map(([when, what]) => (
            <Card key={what} className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-semibold text-forest">{when}</p>
              <p className="text-muted">{what}</p>
            </Card>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/programs">Join a program</Button>
          <Button href="/get-involved" variant="secondary">
            Get involved
          </Button>
        </div>
        <Disclaimer className="mt-8" />
      </Section>
      <CtaBand />
    </>
  );
}
