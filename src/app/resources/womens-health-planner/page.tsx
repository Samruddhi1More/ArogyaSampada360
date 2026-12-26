import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { planner } from "@/content/resources";

export const metadata: Metadata = {
  title: "Women's Health Planner",
  description: planner.summary,
};

export default function PlannerPage() {
  return (
    <>
      <PageHero eyebrow="Resources" title={planner.title} description={planner.summary} />
      <Section>
        <Disclaimer />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card>
            <SectionHeading title="Who it helps" />
            <p className="text-muted">{planner.audience}</p>
            <p className="mt-3 text-sm text-muted">Exact age group: to be confirmed.</p>
          </Card>
          <Card>
            <SectionHeading title="What it is" />
            <p className="text-muted">
              A planner and habit tool. Page count, format, language, and sample pages will be added when the file is supplied.
            </p>
          </Card>
        </div>
      </Section>
      <Section className="bg-white/60">
        <SectionHeading
          title="How to use it"
          description="These steps are placeholders until the trust shares the official method."
        />
        <ol className="space-y-3 text-muted">
          <li>1. Keep the planner visible daily.</li>
          <li>2. Note the habits you want to practise.</li>
          <li>3. Review progress with consistency, not perfection.</li>
        </ol>
      </Section>
      <Section>
        <SectionHeading
          title="Get the planner"
          description="A download will be added when the file is supplied. Until then, request the planner through Contact or Instagram."
        />
        <div className="flex flex-wrap gap-3">
          <Button href="/contact?interest=Women%27s%20Health%20Planner">Request the planner</Button>
          <Button href="https://www.instagram.com/aarogyasampada360/" variant="secondary" external>
            Message Instagram
          </Button>
        </div>
        <div className="mt-10">
          <SectionHeading title="Related work" />
          <p className="text-muted">
            The planner sits alongside the trust&apos;s women&apos;s empowerment work, including the Manikarnika Award.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button href="/events/manikarnika-award-2026" variant="secondary">
              Manikarnika Award
            </Button>
            <Button href="/programs" variant="secondary">
              Programs
            </Button>
          </div>
        </div>
        <Disclaimer className="mt-8" />
      </Section>
      <CtaBand />
    </>
  );
}
