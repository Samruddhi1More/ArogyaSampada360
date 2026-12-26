import type { Metadata } from "next";
import { Suspense } from "react";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { interestOptions, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Arogya Sampada 360° in Pune through Instagram or the inquiry form.",
};

async function ContactFormWithInterest({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string }>;
}) {
  const params = await searchParams;
  const requested = params.interest ?? "";
  const defaultInterest = interestOptions.includes(requested as (typeof interestOptions)[number])
    ? requested
    : "";

  return <ContactForm defaultInterest={defaultInterest} />;
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string }>;
}) {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact"
        description={`Arogya Sampada 360° is based in ${site.location}. Instagram is the primary public channel for messages and registration links.`}
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <Card>
              <h2 className="font-display text-2xl text-forest">Reach us</h2>
              <p className="mt-3 text-muted">{site.location}</p>
              <p className="mt-2">
                Instagram:{" "}
                <a href={site.instagramUrl} className="font-semibold text-forest underline" target="_blank" rel="noreferrer">
                  {site.instagramHandle}
                </a>
              </p>
              <p className="mt-2">
                YouTube:{" "}
                <a href={site.youtubeUrl} className="font-semibold text-forest underline" target="_blank" rel="noreferrer">
                  {site.youtubeName}
                </a>
              </p>
              <p className="mt-4 text-sm text-muted">
                A public street address, phone number, and email will be added only after the trust confirms them.
              </p>
            </Card>
            <Card>
              <SectionHeading title="What to include" />
              <ul className="space-y-2 text-sm text-muted">
                <li>Program or event of interest</li>
                <li>Preferred contact method</li>
                <li>Whether you are writing for yourself or an organisation</li>
              </ul>
            </Card>
          </div>
          <Suspense fallback={<div className="rounded-3xl border border-line bg-white p-6">Loading form...</div>}>
            <ContactFormWithInterest searchParams={searchParams} />
          </Suspense>
        </div>
      </Section>
    </>
  );
}
