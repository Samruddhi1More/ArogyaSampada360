import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { Photo } from "@/components/ui/Photo";
import { PhotoCaption } from "@/components/ui/PhotoCaption";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/content/site";
import { yogaIntro } from "@/content/yoga";
import { getReportImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Regular Yoga Sessions",
  description: "Online weekday yoga and Sunday sessions at Blind School, Koregaon Park.",
};

export default function RegularYogaPage() {
  const morning = getReportImage("yogaMorning");
  const sunday = getReportImage("yogaBlindSchool");
  const yogaDay = getReportImage("yogaDay2026");

  return (
    <>
      <PageHero
        variant="full"
        eyebrow="Program"
        title="Regular Yoga Sessions"
        description="Accessible movement practice through weekday online sessions and Sunday community yoga."
        image={sunday}
        captionPlace="Blind School, Koregaon Park"
        captionDate="Sunday"
      />
      <Section>
        <SectionHeading title="Who the sessions are for" description={yogaIntro.who} />
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <Photo image={morning} fit="contain" className="h-[28rem] rounded-[2rem] bg-white p-4" />
            <PhotoCaption place="Online Zoom session" date="Monday to Friday" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-wellness">Happy Morning Session</p>
            <h2 className="mt-2 font-display text-3xl text-forest">Monday to Friday, 6:00 AM to 7:00 AM</h2>
            <p className="mt-4 text-muted">Online practice from home, for people who want a regular weekday movement habit.</p>
            <Button href="/contact?interest=Regular%20Yoga" className="mt-6">
              Join the morning session
            </Button>
          </div>
        </div>
      </Section>
      <Section className="bg-white">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-wellness">Sunday yoga</p>
            <h2 className="mt-2 font-display text-3xl text-forest">Blind School, Koregaon Park</h2>
            <p className="mt-4 text-muted">
              Started on 29 November 2026, every Sunday at Blind School & Home for Blind, Koregaon Park, Pune.
              Community members join an in-person Sunday practice.
            </p>
          </div>
          <div>
            <Photo image={sunday} className="h-80" />
            <PhotoCaption place="Blind School & Home for Blind, Koregaon Park" date="Every Sunday" />
          </div>
        </div>
      </Section>
      <Section>
        <SectionHeading title="How to join" />
        <ol className="grid gap-4 md:grid-cols-3">
          <li className="rounded-3xl border border-line bg-white p-5">
            <p className="text-sm font-semibold text-wellness">Step 1</p>
            <h3 className="mt-2 font-display text-xl text-forest">Contact form</h3>
            <p className="mt-2 text-sm text-muted">Choose Regular Yoga and send a short message.</p>
          </li>
          <li className="rounded-3xl border border-line bg-white p-5">
            <p className="text-sm font-semibold text-wellness">Step 2</p>
            <h3 className="mt-2 font-display text-xl text-forest">Call</h3>
            <p className="mt-2 text-sm text-muted">{site.phones[1]}</p>
          </li>
          <li className="rounded-3xl border border-line bg-white p-5">
            <p className="text-sm font-semibold text-wellness">Step 3</p>
            <h3 className="mt-2 font-display text-xl text-forest">Instagram</h3>
            <p className="mt-2 text-sm text-muted">{site.instagramHandle}</p>
          </li>
        </ol>
        <div className="mt-12 rounded-3xl border border-line bg-white p-6">
          <SectionHeading compact title="Yoga Day 2026" />
          <Photo image={yogaDay} className="mt-4 h-64 rounded-[2rem]" />
          <PhotoCaption place="Namdev Mandir Hall, Kasaba Peth" date="21 June 2026" />
          <p className="mt-4 text-muted">
            International Yoga Day was celebrated with the Ministry of Ayush Yoga Sangam event. That public
            celebration sits alongside the regular sessions on this page.
          </p>
          <Link href="/events/yoga-day-2026" className="mt-3 inline-flex text-sm font-semibold text-forest">
            View Yoga Day 2026 →
          </Link>
        </div>
        <Disclaimer className="mt-8" />
      </Section>
    </>
  );
}
