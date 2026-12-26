import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Arogya Sampada 360° handles inquiry data on this website.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="This outline is published for transparency and needs legal review before it is treated as a final policy."
      />
      <Section>
        <SectionHeading title="Who this covers" />
        <p className="text-muted">
          This policy covers visitors to the {site.name} website. Last updated: 24 December 2026.
        </p>
        <div className="mt-8 space-y-8">
          <div>
            <h2 className="font-display text-2xl text-forest">Data we collect</h2>
            <p className="mt-3 text-muted">
              The inquiry form collects name, email, optional phone, interest, and message. If analytics are added later, this page will be updated.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-forest">How we use data</h2>
            <p className="mt-3 text-muted">
              Inquiry data is used to reply to messages and manage program, event, volunteer, or partnership interest. Personal data is not sold.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-forest">Instagram and YouTube</h2>
            <p className="mt-3 text-muted">
              Those platforms have their own policies. Messages sent on Instagram are handled on Instagram.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-forest">Retention and contact</h2>
            <p className="mt-3 text-muted">
              Retention period and a public privacy email will be added when confirmed. Until then, contact the trust through Instagram {site.instagramHandle}.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
