import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { Photo, PhotoCredit } from "@/components/ui/Photo";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { getImage } from "@/lib/unsplash";

export const metadata: Metadata = {
  title: "Health Coach Training",
  description: "Multi-day health coach training workshops in Pune from Arogya Sampada 360°.",
};

export default async function CoachTrainingPage() {
  const image = await getImage("workshop");

  return (
    <>
      <PageHero
        eyebrow="Program"
        title="Health Coach Training"
        description="Multi-day training workshops in Pune to mentor and certify new health coaches."
      />
      <Section>
        <Disclaimer />
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading title="Who this training is for" />
            <p className="text-muted">
              People who want to become health coaches, including those already active in nutrition or wellness clubs. Exact eligibility is to be confirmed.
            </p>
            <SectionHeading title="Workshop format" />
            <p className="text-muted">
              Multi-day workshops held in Pune. Dates, duration in days, batch size, and venue are to be confirmed.
            </p>
          </div>
          <div>
            <Photo image={image} className="h-80 rounded-[2rem]" />
            <PhotoCredit image={image} />
          </div>
        </div>
      </Section>
      <Section className="bg-white/60">
        <SectionHeading
          title="What participants learn"
          description="A confirmed curriculum has not been published yet. The outline below is a working placeholder for the content team."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {[
            "Foundations of health coaching",
            "Supporting sustainable habits",
            "Community motivation",
            "Topics related to weight and metabolic health",
          ].map((item) => (
            <Card key={item}>
              <p className="font-medium text-forest">{item}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-muted">Unconfirmed outline</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section>
        <SectionHeading title="Mentorship and certification" />
        <p className="text-muted">
          The trust conducts workshops to mentor and certify new health coaches. Community posts associate the training with mentors Sanjay Shelar and Saroj Shelar. The certificate name, issuing body, and recognition details are to be confirmed.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card>
            <h2 className="font-display text-2xl text-forest">Sanjay Shelar</h2>
            <p className="mt-2 text-sm text-muted">Mentor named in community posts.</p>
          </Card>
          <Card>
            <h2 className="font-display text-2xl text-forest">Saroj Shelar</h2>
            <p className="mt-2 text-sm text-muted">Mentor named in community posts.</p>
          </Card>
        </div>
        <Card className="mt-8">
          <h2 className="font-display text-2xl text-forest">Upcoming dates or waitlist</h2>
          <p className="mt-3 text-muted">
            If dates are not yet announced, ask about the next workshop or join the waitlist through Contact or Instagram.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button href="/contact?interest=Health%20Coach%20Training">Apply for training</Button>
            <Button href="/get-involved" variant="secondary">
              Support training events
            </Button>
          </div>
        </Card>
        <Disclaimer className="mt-8" />
      </Section>
      <CtaBand
        primaryHref="/contact?interest=Health%20Coach%20Training"
        primaryLabel="Apply for training"
      />
    </>
  );
}
