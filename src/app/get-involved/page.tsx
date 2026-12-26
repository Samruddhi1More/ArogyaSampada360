import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Get Involved",
  description: "Join the Arogya Sampada 360° community, attend events, volunteer, or partner.",
};

const paths = [
  {
    title: "Join as a member",
    text: "For people who want community support and healthy habits.",
    href: "/contact?interest=General%20inquiry",
    label: "Start a conversation",
  },
  {
    title: "Apply for coaching or training",
    text: "Choose Weight & Metabolic Health or Health Coach Training.",
    href: "/programs",
    label: "View programs",
  },
  {
    title: "Attend events",
    text: "See awards, sports, and outreach, then follow Instagram for registration links.",
    href: "/events",
    label: "See events",
  },
  {
    title: "Volunteer",
    text: "Example roles such as event support, outreach support, and community coordination will be confirmed by the trust.",
    href: "/contact?interest=Volunteer",
    label: "Offer to volunteer",
  },
  {
    title: "Partner with us",
    text: "Schools, colleges, clubs, and community groups can propose a collaboration.",
    href: "/contact?interest=Partnership",
    label: "Propose a partnership",
  },
  {
    title: "Sponsor or collaborate",
    text: "Organisations that want to support awards, sports, or outreach can get in touch. Packages are not published yet.",
    href: "/contact?interest=Partnership",
    label: "Collaborate",
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        eyebrow="Community"
        title="Get involved"
        description="Join the community, attend events, train, volunteer, or partner with Arogya Sampada 360°."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {paths.map((path) => (
            <Card key={path.title}>
              <h2 className="font-display text-2xl text-forest">{path.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{path.text}</p>
              <Button href={path.href} variant="secondary" className="mt-5">
                {path.label}
              </Button>
            </Card>
          ))}
        </div>
      </Section>
      <Section className="bg-white/60">
        <SectionHeading
          title="Confirmed collaboration context"
          description="The trust has worked in public settings that include a law college awards partnership, a school Children's Day activity, and a turf sports event."
        />
      </Section>
      <CtaBand primaryHref="/contact" primaryLabel="Contact us" />
    </>
  );
}
