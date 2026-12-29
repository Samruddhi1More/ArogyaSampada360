import type { Metadata } from "next";
import { Suspense } from "react";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { interestOptions, site } from "@/content/site";
import { getReportImage } from "@/lib/images";

const contactPhones = site.phones.filter((phone) => phone !== "8806307070");
const contactEmails = site.emails.filter((email) => email !== "sanjay@aarogyasampada360.com");

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name}. Call 7756892775 or email ${site.emails[0]}.`,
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
        title="Connect with us"
        image={getReportImage("team")}
        objectPosition="center 70%"
        captionPlace="Aarogya Sampada 360° team"
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <div className="rounded-3xl border border-line bg-white p-6">
              <h2 className="font-display text-2xl text-forest">Reach us</h2>
              <ul className="mt-3 space-y-1">
                {contactPhones.map((phone) => (
                  <li key={phone}>
                    <a href={`tel:${phone}`} className="font-semibold text-forest">
                      {phone}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="mt-3 space-y-1">
                {contactEmails.map((email) => (
                  <li key={email}>
                    <a href={`mailto:${email}`} className="font-semibold text-forest">
                      {email}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-3">
                Instagram:{" "}
                <a href={site.instagramUrl} className="font-semibold text-forest underline" target="_blank" rel="noreferrer">
                  {site.instagramHandle}
                </a>
              </p>
            </div>
          </div>
          <Suspense fallback={<div className="rounded-3xl border border-line bg-white p-6">Loading form...</div>}>
            <ContactFormWithInterest searchParams={searchParams} />
          </Suspense>
        </div>
      </Section>
    </>
  );
}
