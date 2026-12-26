import type { Metadata } from "next";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use and health-content disclaimer for the Arogya Sampada 360° website.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Use"
        description="These terms need legal review before launch. They set a basic boundary for site use and health content."
      />
      <Section>
        <p className="text-muted">Last updated: 24 December 2026. Use of this website means acceptance of these terms.</p>
        <div className="mt-8 space-y-8">
          <div>
            <SectionHeading title="Educational content" />
            <Disclaimer />
          </div>
          <div>
            <h2 className="font-display text-2xl text-forest">Events and programs</h2>
            <p className="mt-3 text-muted">
              Dates, venues, and availability may change. Instagram may carry the latest registration information. Fees and eligibility will be confirmed by the trust directly.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-forest">Intellectual property</h2>
            <p className="mt-3 text-muted">
              The name, motto, planner, photos, and videos belong to {site.name} or their owners. Do not reuse event photos without permission.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-forest">External links</h2>
            <p className="mt-3 text-muted">Instagram, YouTube, and partner sites are outside this website.</p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-forest">Contact</h2>
            <p className="mt-3 text-muted">
              Use the Contact page or Instagram {site.instagramHandle}. A legal contact will be added when confirmed.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
