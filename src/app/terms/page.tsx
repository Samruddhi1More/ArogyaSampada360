import type { Metadata } from "next";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use and health-content disclaimer for the Aarogya Sampada 360° website.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        variant="legal"
        eyebrow="Legal"
        title="Terms of Use"
        description="These terms set a basic boundary for site use, event information, photos, and health content."
      />
      <Section>
        <div className="max-w-3xl">
          <SectionHeading
            title="Using this website"
            description="Last updated: 26 December 2026. Use of this website means acceptance of these terms."
          />
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl text-forest">Educational content</h2>
              <p className="mt-3 text-muted">
                Pages on yoga, camps, pillars, and events are educational and informational. They are not a
                diagnosis, prescription, or emergency service.
              </p>
              <Disclaimer className="mt-4" />
            </div>
            <div>
              <h2 className="font-display text-2xl text-forest">Events and programs</h2>
              <p className="mt-3 text-muted">
                Dates, venues, and availability may change. Instagram may carry the latest registration
                information. Fees and eligibility, if any, will be confirmed by the trust directly. A listed
                past event is a record from the 2025-26 report, not a promise that the same edition is open now.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl text-forest">Intellectual property</h2>
              <p className="mt-3 text-muted">
                The name, motto, planner, photos, and videos belong to {site.name} or their owners. Do not reuse
                event photos without permission. Report photographs on this website are shown to document the
                trust&apos;s work.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl text-forest">External links</h2>
              <p className="mt-3 text-muted">
                Instagram, YouTube, and partner sites are outside this website. The YouTube link opens a search
                for {site.youtubeName}.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl text-forest">Contact</h2>
              <p className="mt-3 text-muted">
                Use the Contact page, email {site.emails[0]}, call {site.phones[0]}, or Instagram{" "}
                {site.instagramHandle}. Address: {site.address}.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
