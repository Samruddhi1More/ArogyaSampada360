import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { Photo, PhotoCredit } from "@/components/ui/Photo";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { getImage } from "@/lib/unsplash";

export const metadata: Metadata = {
  title: "Weight & Metabolic Health",
  description:
    "Education, motivation, and community support for sustainable weight management, gut health, liver health, and insulin sensitivity.",
};

export default async function WeightProgramPage() {
  const image = await getImage("food");

  return (
    <>
      <PageHero
        eyebrow="Program"
        title="Weight & Metabolic Health"
        description="Education, motivation, and community support for sustainable weight management."
      />
      <Section>
        <Disclaimer />
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading title="Who this program is for" />
            <ul className="space-y-2 text-muted">
              <li>People who want to work toward their ideal health goals</li>
              <li>People interested in gut health, liver health, and insulin sensitivity</li>
              <li>People who want community support, not only information</li>
            </ul>
            <p className="mt-4 text-sm text-muted">Eligibility details: to be confirmed.</p>
          </div>
          <div>
            <Photo image={image} className="h-80 rounded-[2rem]" />
            <PhotoCredit image={image} />
          </div>
        </div>
      </Section>
      <Section className="bg-white/60">
        <SectionHeading
          title="Our approach"
          description="The program focuses on sustainable weight management through education, consistent motivation, and community support. It does not promise guaranteed weight-loss results."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["Gut health", "Educational framing around digestion and daily habits that support gut wellbeing."],
            ["Liver health", "Learning that helps members understand liver health as part of metabolic wellness."],
            ["Insulin sensitivity", "Community education on metabolic balance, without diagnosis or treatment protocols."],
          ].map(([title, text]) => (
            <Card key={title}>
              <h2 className="font-display text-2xl text-forest">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section>
        <SectionHeading title="What participation includes" />
        <p className="text-muted">Education, motivation, and community support.</p>
        <p className="mt-3 text-sm text-muted">
          Session format, duration, online or in-person delivery, group or one-to-one format, and fees are to be confirmed.
        </p>
        <div className="mt-8">
          <SectionHeading title="Related learning" />
          <p className="text-muted">
            The YouTube channel shares educational videos on weight loss, nutrition, and metabolic health.
          </p>
          <Button href="/resources" variant="secondary" className="mt-4">
            Visit resources
          </Button>
        </div>
        <Card className="mt-8">
          <h2 className="font-display text-2xl text-forest">Outcomes</h2>
          <p className="mt-3 text-muted">
            The organisation reports that it has helped over 1,000 individuals reach their ideal health goals. That figure is organisation-wide and is not attached to this program alone.
          </p>
        </Card>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/contact?interest=Weight%20%26%20Metabolic%20Health">Join this program</Button>
          <Button href="https://www.instagram.com/aarogyasampada360/" variant="secondary" external>
            Message Instagram
          </Button>
        </div>
        <Disclaimer className="mt-8" />
      </Section>
      <CtaBand primaryHref="/contact?interest=Weight%20%26%20Metabolic%20Health" primaryLabel="Join this program" />
    </>
  );
}
