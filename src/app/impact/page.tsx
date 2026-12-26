import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { Photo } from "@/components/ui/Photo";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { impactSource, impactStats } from "@/content/impact";
import { getImages } from "@/lib/unsplash";

export const metadata: Metadata = {
  title: "Impact",
  description: "Reported reach of Arogya Sampada 360° across health coaching, awards, and community outreach.",
};

export default async function ImpactPage() {
  const images = await getImages(["women", "seniors", "children", "cricket"]);

  return (
    <>
      <PageHero
        eyebrow="Impact"
        title="Our impact"
        description="Wellness, women's empowerment, and community engagement in Pune. All figures below are reported by the organisation."
      />
      <Section>
        <p className="mb-6 text-sm text-muted">{impactSource}</p>
        <div className="grid gap-6 md:grid-cols-2">
          {impactStats.map((stat) => (
            <Card key={stat.value}>
              <p className="font-display text-5xl text-forest">{stat.value}</p>
              <p className="mt-3 text-muted">{stat.label}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section className="bg-white/60">
        <SectionHeading
          title="Health goals"
          description="The brief describes coaching, education, and community support as the path toward healthier goals. Participant stories will be added when collected."
        />
        <SectionHeading title="Women's recognition" />
        <p className="text-muted">
          The Manikarnika Award honours women in healthcare, education, family counseling, elderly care, and entrepreneurship. Sahjeevan Gaurav Puraskar is a co-hosted recognition initiative.
        </p>
      </Section>
      <Section>
        <SectionHeading title="Generational outreach and community sport" />
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="overflow-hidden p-0">
            <Photo image={images.seniors} className="h-48" />
            <div className="p-6">
              <h2 className="font-display text-2xl text-forest">Senior Citizens Day</h2>
              <p className="mt-2 text-sm text-muted">Honours inspiring elders.</p>
            </div>
          </Card>
          <Card className="overflow-hidden p-0">
            <Photo image={images.children} className="h-48" />
            <div className="p-6">
              <h2 className="font-display text-2xl text-forest">Children&apos;s Day</h2>
              <p className="mt-2 text-sm text-muted">
                Healthy habits and creativity, including a documented activity at Mahesh Vidyalaya, Kothrud.
              </p>
            </div>
          </Card>
          <Card className="overflow-hidden p-0">
            <Photo image={images.women} className="h-48" />
            <div className="p-6">
              <h2 className="font-display text-2xl text-forest">Women&apos;s honours</h2>
              <p className="mt-2 text-sm text-muted">Public recognition for women across fields.</p>
            </div>
          </Card>
          <Card className="overflow-hidden p-0">
            <Photo image={images.cricket} className="h-48" />
            <div className="p-6">
              <h2 className="font-display text-2xl text-forest">APL</h2>
              <p className="mt-2 text-sm text-muted">Hit A Six For Your Health – Play, Stay Fit!</p>
            </div>
          </Card>
        </div>
      </Section>
      <Section className="bg-white/60">
        <SectionHeading
          title="Stories and testimonials"
          description="Quotes will be published only after names, permissions, and real stories are collected. No testimonials are invented here."
        />
        <SectionHeading title="Partners and venues" />
        <ul className="space-y-2 text-muted">
          <li>Marathwada Mitra Mandal&apos;s Shankarrao Chavan Law College</li>
          <li>Mahesh Vidyalaya, Kothrud</li>
          <li>Nehru Memorial Hall, Camp, Pune</li>
          <li>Green Vibes Turf, Narayan Peth, Pune</li>
          <li>Sur Surali Sargam</li>
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
