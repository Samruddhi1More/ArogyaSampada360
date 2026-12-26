import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { Photo } from "@/components/ui/Photo";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { programs } from "@/content/programs";
import { getImages } from "@/lib/unsplash";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Holistic health coaching, weight management, and health coach training from Arogya Sampada 360°.",
};

export default async function ProgramsPage() {
  const images = await getImages(["food", "workshop"]);

  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="Health coaching and coach training"
        description="Arogya Sampada 360° offers education, motivation, and community support for healthier living, plus multi-day workshops for new health coaches in Pune."
      />
      <Section>
        <Disclaimer />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {programs.map((program) => (
            <Card key={program.slug} className="overflow-hidden p-0">
              <Photo
                image={program.imageKey === "food" ? images.food : images.workshop}
                className="h-56"
              />
              <div className="p-6">
                <h2 className="font-display text-3xl text-forest">{program.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{program.summary}</p>
                <p className="mt-3 text-sm text-ink">{program.audience}</p>
                <Link href={program.href} className="mt-5 inline-flex text-sm font-semibold text-forest">
                  Explore this program →
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Section>
      <Section className="bg-white/60">
        <SectionHeading title="Who each program is for" />
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <h2 className="font-display text-2xl text-forest">Weight & Metabolic Health</h2>
            <p className="mt-3 text-muted">
              Choose this path if you want support for your own health goals, including gut health, liver health, and insulin sensitivity.
            </p>
          </Card>
          <Card>
            <h2 className="font-display text-2xl text-forest">Health Coach Training</h2>
            <p className="mt-3 text-muted">
              Choose this path if you want to learn to guide others. Some people may later do both; the brief does not require a set sequence.
            </p>
          </Card>
        </div>
      </Section>
      <Section>
        <SectionHeading title="How to join" />
        <ol className="space-y-3 text-muted">
          <li>1. Choose a program.</li>
          <li>2. Read the program page.</li>
          <li>3. Send an inquiry on the Contact page or message Instagram.</li>
        </ol>
        <p className="mt-4 text-sm text-muted">
          Fees, dates, and eligibility will be confirmed by the trust. Instagram may carry the live registration link.
        </p>
        <div className="mt-8">
          <SectionHeading title="Related learning" />
          <p className="text-muted">
            YouTube education and the Women&apos;s Health Planner can support your learning. They do not replace coaching.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button href="/resources" variant="secondary">
              View resources
            </Button>
            <Button href="/resources/womens-health-planner" variant="secondary">
              Women&apos;s Health Planner
            </Button>
          </div>
        </div>
      </Section>
      <Section className="bg-white/60">
        <SectionHeading title="FAQ" />
        <div className="space-y-4">
          {[
            ["Where are programs held?", "Pune. Exact venue to be confirmed."],
            ["Is this medical treatment?", "No. The trust offers education, motivation, and community support."],
            ["How do I register?", "Use the Contact form or Instagram until a dedicated process is confirmed."],
            ["What does it cost?", "To be confirmed."],
          ].map(([q, a]) => (
            <Card key={q}>
              <h2 className="font-semibold text-forest">{q}</h2>
              <p className="mt-2 text-sm text-muted">{a}</p>
            </Card>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/contact">Contact us to join</Button>
          <Button href="https://www.instagram.com/aarogyasampada360/" variant="secondary" external>
            Message on Instagram
          </Button>
        </div>
      </Section>
      <CtaBand primaryHref="/contact" primaryLabel="Contact us to join" />
    </>
  );
}
