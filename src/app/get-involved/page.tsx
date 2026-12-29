import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import {
  CalendarIcon,
  CampIcon,
  HeartIcon,
  LeafIcon,
  LotusIcon,
  PeopleIcon,
  WomenIcon,
} from "@/components/ui/Icons";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/content/site";
import { getReportImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Get Involved",
  description: `Join the ${site.name} community, attend events, volunteer, or partner.`,
};

const paths = [
  {
    title: "Join regular yoga",
    text: "Weekday online Happy Morning Session and Sunday yoga at Blind School, Koregaon Park.",
    who: "People who want a consistent movement practice.",
    next: "Send a yoga inquiry, and the trust can confirm the next session.",
    href: "/contact?interest=Regular%20Yoga",
    label: "Ask about yoga",
    icon: LotusIcon,
  },
  {
    title: "Request a wellness camp",
    text: "Health and check-up camps for societies, workplaces, and community groups.",
    who: "Societies, neighbourhoods, senior groups, and workplaces.",
    next: "Share the place and group, and the trust can confirm whether a camp can be arranged.",
    href: "/contact?interest=Wellness%20Camps",
    label: "Ask about a camp",
    icon: CampIcon,
  },
  {
    title: "Attend events",
    text: "See awards, sports, yoga, and outreach, then ask about the next edition.",
    who: "Community members who want to attend a public celebration or recognition event.",
    next: "Check the event archive, then write or call if you want to ask about the next edition.",
    href: "/events",
    label: "See events",
    icon: CalendarIcon,
  },
  {
    title: "Volunteer",
    text: "Offer support for camps, yoga, events, and community outreach.",
    who: "People who want to help with the trust's community activities.",
    next: "Write with the kind of support you can offer. The trust will reply about current needs.",
    href: "/contact?interest=Volunteer",
    label: "Offer to volunteer",
    icon: PeopleIcon,
  },
  {
    title: "Partner with us",
    text: "Schools, colleges, societies, workplaces, and community groups can propose a collaboration.",
    who: "Organisations already working with families, students, seniors, or staff.",
    next: "Propose the collaboration, and the trust can discuss a camp, event, or awareness activity.",
    href: "/contact?interest=Partnership",
    label: "Propose a partnership",
    icon: HeartIcon,
  },
  {
    title: "Request the planner",
    text: "Ask for the Women's Health Planner, a habit-building resource from the trust.",
    who: "Women and community members building daily healthy habits.",
    next: "Request a copy through Contact, email, or Instagram.",
    href: "/resources/womens-health-planner",
    label: "Open planner page",
    icon: WomenIcon,
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        variant="full"
        eyebrow="Community"
        title="Get involved"
        description={`Join yoga, camps, events, volunteering, or partnerships with ${site.name}.`}
        image={getReportImage("apl2026")}
        captionPlace="Pune"
        captionDate="Community fitness"
      />
      <Section>
        <SectionHeading title="Choose a path" description="Each path has one next step." />
        <div className="grid gap-6 md:grid-cols-2">
          {paths.map((path) => {
            const Icon = path.icon;
            return (
              <article key={path.title} className="rounded-3xl border border-line bg-white p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-fresh/40 text-forest">
                  <Icon />
                </span>
                <h2 className="mt-4 font-display text-2xl text-forest">{path.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{path.text}</p>
                <p className="mt-3 text-sm leading-6 text-muted">
                  <span className="font-semibold text-forest">Who it is for: </span>
                  {path.who}
                </p>
                <p className="mt-2 text-xs leading-5 text-muted">{path.next}</p>
                <Button href={path.href} variant="secondary" className="mt-5 self-start">
                  {path.label}
                </Button>
              </article>
            );
          })}
        </div>
      </Section>
      <Section className="bg-white">
        <SectionHeading title="How to reach us" description={site.address} />
        <ul className="space-y-2 text-muted">
          {site.phones.map((phone) => (
            <li key={phone}>
              Phone:{" "}
              <a href={`tel:${phone}`} className="font-semibold text-forest">
                {phone}
              </a>
            </li>
          ))}
          {site.emails.map((email) => (
            <li key={email}>
              Email:{" "}
              <a href={`mailto:${email}`} className="font-semibold text-forest">
                {email}
              </a>
            </li>
          ))}
          <li>
            Instagram:{" "}
            <a href={site.instagramUrl} className="font-semibold text-forest" target="_blank" rel="noreferrer">
              {site.instagramHandle}
            </a>
          </li>
        </ul>
        <p className="mt-4 inline-flex items-center gap-2 text-sm text-forest">
          <LeafIcon /> Pune, Maharashtra
        </p>
      </Section>
      <CtaBand primaryHref="/contact" primaryLabel="Contact us" />
    </>
  );
}
