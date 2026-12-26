import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { Photo, PhotoCredit } from "@/components/ui/Photo";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { planner, resourceTopics } from "@/content/resources";
import { site } from "@/content/site";
import { getImage } from "@/lib/unsplash";

export const metadata: Metadata = {
  title: "Resources",
  description: "Educational videos, nutrition topics, and the Women's Health Planner from Arogya Sampada 360°.",
};

export default async function ResourcesPage() {
  const image = await getImage("meditation");

  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Learn with us"
        description="Educational videos and resources on weight loss, nutrition, metabolic health, and daily habits."
      />
      <Section>
        <Disclaimer />
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading
              title="YouTube education"
              description={`Watch ${site.youtubeName} for educational videos. Individual video titles will be listed here once confirmed from the channel.`}
            />
            <Button href={site.youtubeUrl} external>
              Watch on YouTube
            </Button>
          </div>
          <div>
            <Photo image={image} className="h-72 rounded-[2rem]" />
            <PhotoCredit image={image} />
          </div>
        </div>
      </Section>
      <Section className="bg-white/60">
        <SectionHeading title="Topic groups" />
        <div className="grid gap-6 md:grid-cols-3">
          {resourceTopics.map((topic) => (
            <Card key={topic.title}>
              <h2 className="font-display text-2xl text-forest">{topic.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{topic.description}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section>
        <Card className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <h2 className="font-display text-3xl text-forest">{planner.title}</h2>
            <p className="mt-3 text-muted">{planner.summary}</p>
            <Button href="/resources/womens-health-planner" className="mt-5">
              Open planner page
            </Button>
          </div>
          <p className="text-sm leading-6 text-muted">
            The trust publishes resources to help members build daily healthy habits. Additional downloads will appear here when files are supplied.
          </p>
        </Card>
        <div className="mt-10">
          <SectionHeading
            title="From learning to support"
            description="If you want guided support, explore the programs."
          />
          <Button href="/programs">Join a Program</Button>
        </div>
        <Disclaimer className="mt-8" />
      </Section>
      <CtaBand primaryHref="/programs" primaryLabel="Join a Program" />
    </>
  );
}
