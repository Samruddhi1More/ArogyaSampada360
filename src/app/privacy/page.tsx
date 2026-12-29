import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Aarogya Sampada 360° handles inquiry data on this website.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        variant="legal"
        eyebrow="Legal"
        title="Privacy Policy"
        description="This page explains what the website asks for, how inquiry details are used, and how to contact the trust."
      />
      <Section>
        <div className="max-w-3xl">
          <SectionHeading
            title="Who this covers"
            description={`This policy covers visitors to the ${site.name} website. Last updated: 26 December 2026.`}
          />
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl text-forest">Data we collect</h2>
              <p className="mt-3 text-muted">
                The inquiry form asks for name, email, phone, interest, and a message, which is required when
                the interest is Other. The website does
                not ask for payment details, medical records, or identity documents. If analytics are added
                later, this page will be updated.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl text-forest">How we use data</h2>
              <p className="mt-3 text-muted">
                Inquiry details are used to reply to messages and manage program, event, volunteer, or
                partnership interest. After you send the form, the website confirms that the inquiry was
                received. Personal data is not sold.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl text-forest">What this website does not collect</h2>
              <p className="mt-3 text-muted">
                This website does not run a public account system, and it does not ask visitors to create a
                login. It also does not collect camp screening results through the public inquiry form.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl text-forest">Instagram and YouTube</h2>
              <p className="mt-3 text-muted">
                Those platforms have their own policies. Messages sent on Instagram are handled on Instagram.
                The YouTube link on this website opens a search for {site.youtubeName}.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl text-forest">Retention and contact</h2>
              <p className="mt-3 text-muted">
                A public retention period is not stated here. Contact the trust at {site.emails[0]},{" "}
                {site.phones[0]}, or Instagram {site.instagramHandle} if you want to ask about an inquiry.
                Address: {site.address}.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
