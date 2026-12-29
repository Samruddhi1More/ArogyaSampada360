import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { Section, SectionHeading } from "@/components/ui/Section";
import { StatRing } from "@/components/ui/StatRing";
import { Monogram } from "@/components/ui/Photo";
import { CeremonyBand } from "@/components/sections/CeremonyBand";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { camps } from "@/content/camps";
import { events } from "@/content/events";
import { guests, impactSource, impactStats, partners } from "@/content/impact";
import { programs } from "@/content/programs";
import { getReportImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Impact",
  description: "Partners, camps, events, and community work from the Aarogya Sampada 360° Impact Report 2025-26.",
};

export default function ImpactPage() {
  return (
    <>
      <PageHero
        variant="full"
        eyebrow="Impact"
        title="Impact in the community"
        description="Camps, check-ups, partnerships, and community gatherings that show how the trust helps people stay well."
        image={getReportImage("manikarnika2026")}
        captionPlace="Nehru Memorial Hall, Pune"
        captionDate="22 March 2026"
      />
      <Section>
        <p className="mb-10 text-sm text-muted">{impactSource}</p>
        <div className="grid gap-10 md:grid-cols-3">
          {impactStats.map((stat) => (
            <StatRing key={stat.label} value={stat.value} label={stat.label} detail={stat.detail} />
          ))}
        </div>
      </Section>
      <Section>
        <SectionHeading title="Partners" />
        <ul className="grid gap-4 md:grid-cols-2">
          {partners.map((partner) => (
            <li key={partner.name} className="border-b border-line pb-4">
              <h2 className="font-display text-xl text-forest">{partner.name}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{partner.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section className="bg-white">
        <SectionHeading title="Field record" description="Open the camp list, event archive, and programs for photographs and context." />
        <div className="grid gap-4 md:grid-cols-3">
          <Link href="/programs/wellness-camps" className="rounded-3xl border border-line bg-cream p-6">
            <p className="font-display text-4xl text-forest">{camps.length}</p>
            <p className="mt-2 text-muted">Wellness camps</p>
            <p className="mt-3 text-sm font-semibold text-forest">View camps →</p>
          </Link>
          <Link href="/events" className="rounded-3xl border border-line bg-cream p-6">
            <p className="font-display text-4xl text-forest">{events.length}</p>
            <p className="mt-2 text-muted">Spotlight events</p>
            <p className="mt-3 text-sm font-semibold text-forest">View events →</p>
          </Link>
          <Link href="/programs" className="rounded-3xl border border-line bg-cream p-6">
            <p className="font-display text-4xl text-forest">{programs.length}</p>
            <p className="mt-2 text-muted">Programs</p>
            <p className="mt-3 text-sm font-semibold text-forest">View programs →</p>
          </Link>
        </div>
      </Section>
      <CeremonyBand eyebrow="Recognition" title="Distinguished guests">
        <div className="grid gap-6 md:grid-cols-2">
          {guests.map((guest) => (
            <Link key={guest.name} href={guest.eventHref} className="rounded-3xl bg-white/10 p-5">
              {guest.imageKey ? (
                <Photo
                  image={getReportImage(guest.imageKey)}
                  fit={guest.imageFit ?? "contain"}
                  className="mb-4 h-40 bg-white/10 p-2"
                />
              ) : (
                <Monogram
                  initials={guest.name
                    .split(" ")
                    .filter((part) => part[0] === part[0]?.toUpperCase())
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join("")}
                  className="mb-4 h-16 w-16 bg-white text-maroon"
                />
              )}
              <h2 className="font-display text-xl">{guest.name}</h2>
              <p className="mt-2 text-sm text-white/80">{guest.role}</p>
              <p className="mt-2 text-sm text-white/70">{guest.event}</p>
            </Link>
          ))}
        </div>
      </CeremonyBand>
      <CtaBand />
    </>
  );
}
