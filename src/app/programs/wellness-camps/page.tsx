import type { Metadata } from "next";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { CampIcon, HeartIcon, IconCircle, LocationIcon, PeopleIcon } from "@/components/ui/Icons";
import { EmptyPhoto, Photo } from "@/components/ui/Photo";
import { PhotoCaption } from "@/components/ui/PhotoCaption";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { campAudiences, campIntro, campRequestSteps, camps } from "@/content/camps";
import { getImageFit, getReportImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Wellness Camps",
  description: "Routine health and check-up camps by Aarogya Sampada 360°.",
};

const audienceIcons = [CampIcon, LocationIcon, HeartIcon, PeopleIcon];

const featuredLabels = [
  "Pune Municipal Corporation",
  "Free HPV vaccination for adolescent girls",
  "ABHA health card registration",
];

export default function WellnessCampsPage() {
  const pmc = camps.find((camp) => camp.imageKey === "campPmc");
  const timeline = [...camps].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
  const partnerCount = new Set(camps.flatMap((camp) => (camp.partner ? [camp.partner] : []))).size;

  const results = [
    { value: String(camps.length), label: "Camps conducted" },
    { value: "670+", label: "Health check\u2011ups" },
    { value: String(partnerCount), label: "Partner organisations" },
  ];

  return (
    <>
      <PageHero
        variant="full"
        eyebrow="Program"
        title="Routine Wellness Camps"
        description="Health and check-up camps that expand access to basic screenings for communities, seniors, and workplaces."
        image={getReportImage("campRuturang")}
        captionPlace="Ruturang Society, Pune"
        captionDate="1 June 2025"
      />

      <section className="border-t border-white/15 bg-forest py-8 text-white sm:py-10" aria-label="Camp results">
        <Container>
          <dl className="grid grid-cols-3 gap-3 text-center sm:gap-6">
            {results.map((result) => (
              <div key={result.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-xs leading-5 text-white/85 sm:text-sm">{result.label}</dt>
                <dd className="font-display text-3xl text-fresh sm:text-5xl">{result.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section>
        <SectionHeading title="Health check-ups in your community" description={campIntro.what} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {campAudiences.map((audience, index) => {
            const Icon = audienceIcons[index];
            return (
              <li key={audience.title} className="rounded-3xl border border-line bg-white p-5">
                <IconCircle>
                  <Icon />
                </IconCircle>
                <h3 className="mt-4 font-display text-xl text-forest">{audience.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{audience.text}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      {pmc?.imageKey ? (
        <Section className="bg-fresh/20">
          <SectionHeading
            eyebrow="Featured camp"
            title="Hari Ganga Society camp with Pune Municipal Corporation"
            description={pmc.context}
          />
          <ul className="-mt-4 mb-8 flex flex-wrap gap-2">
            {featuredLabels.map((label) => (
              <li key={label}>
                <Chip>{label}</Chip>
              </li>
            ))}
          </ul>
          <figure className="rounded-[2rem] bg-white p-3 shadow-[0_12px_40px_rgba(15,93,47,0.08)] sm:p-6">
            <Photo
              image={getReportImage("campPmc")}
              fit="contain"
              className="aspect-[2/1] rounded-2xl bg-white"
              sizes="(max-width: 1152px) 100vw, 1100px"
            />
            <PhotoCaption place={pmc.place} date={pmc.dateLabel} className="px-1" />
          </figure>
        </Section>
      ) : null}

      <Section className="bg-white">
        <SectionHeading
          title="Camps Conducted"
          description="See how our wellness camps bring health check-ups closer to housing societies, neighbourhoods, senior citizens, and workplaces."
        />
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {timeline.map((camp) => {
            const image = camp.imageKey ? getReportImage(camp.imageKey) : null;
            const fit = image ? (camp.imageFit ?? getImageFit(image)) : "cover";
            return (
              <li
                key={`${camp.sortDate}-${camp.place}`}
                className="flex flex-col overflow-hidden rounded-3xl border border-line bg-cream"
              >
                <div className="relative">
                  {image ? (
                    <Photo
                      image={image}
                      fit={fit}
                      className={`h-52 ${fit === "contain" ? "bg-white p-3" : ""}`}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <EmptyPhoto className="h-52" />
                  )}
                  <p className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-forest shadow-sm">
                    {camp.dateLabel}
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl text-forest">{camp.place}</h3>
                  <div className="mt-3">
                    <Chip>{camp.checkups} check-ups</Chip>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-wellness">{camp.partner ?? "Community camp"}</p>
                  <p className="mt-2 text-sm leading-6 text-muted">{camp.context}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section>
        <SectionHeading title="How to request a camp" />
        <ol className="grid gap-4 md:grid-cols-3">
          {campRequestSteps.map((step, index) => (
            <li key={step.title} className="rounded-3xl border border-line bg-white p-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest font-display text-lg text-white">
                {index + 1}
              </span>
              <h3 className="mt-4 font-display text-xl text-forest">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <Disclaimer className="mt-10" />
      </Section>

      <CtaBand
        title="Bring a wellness camp to your community"
        primaryHref="/contact?interest=Wellness%20Camps"
        primaryLabel="Request a camp"
        secondaryHref="/impact"
        secondaryLabel="View our impact"
      />
    </>
  );
}
