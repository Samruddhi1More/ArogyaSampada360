import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FounderPortrait, Monogram, Photo } from "@/components/ui/Photo";
import { PhotoCaption } from "@/components/ui/PhotoCaption";
import { Section, SectionHeading } from "@/components/ui/Section";
import { StatRing } from "@/components/ui/StatRing";
import { ArrowIcon, LeafIcon } from "@/components/ui/Icons";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { FocusBar } from "@/components/sections/FocusBar";
import { ProgramSplit } from "@/components/sections/ProgramSplit";
import { founders, pillars } from "@/content/about";
import { impactStats } from "@/content/impact";
import { site } from "@/content/site";
import { getImageFit, getReportImage } from "@/lib/images";

const pillarShort = [
  "Everyday nutrition education families can use at home.",
  "Accessible movement, including regular yoga.",
  "A balanced, sustainable relationship with food.",
  "Practical support for stress, sleep, and daily strain.",
  "Responsible educational guidance, never a substitute for medical care.",
  "Camps, yoga, awards, and outreach that keep people connected.",
];

export default function HomePage() {
  const hero = getReportImage("yogaDay2026");
  const founder = getReportImage("founder");
  const yogaImage = getReportImage("yogaBlindSchool");
  const campImage = getReportImage("campRuturang");
  const manikarnika = getReportImage("manikarnika2026");
  const apl = getReportImage("apl2026");
  const yogaDay = getReportImage("yogaDay2026");
  const children = getReportImage("children2025");

  return (
    <div className="leaf-wash">
      <section className="relative min-h-[85vh] overflow-hidden">
        <Photo image={hero} priority className="absolute inset-0 h-full" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/80 to-cream/20" />
        <Container className="relative flex min-h-[85vh] items-center py-16">
          <div className="max-w-xl">
            <h1 className="font-display text-5xl leading-tight text-forest sm:text-6xl">
              To be FIT is a <span className="italic">new RICH...!</span>
            </h1>
            <p className="mt-5 text-lg text-muted">{site.supportingLine}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="/programs">
                Explore programs <ArrowIcon />
              </Button>
              <Button href="/impact" variant="ghost">
                See our work <ArrowIcon />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <FocusBar />

      <Section>
        <SectionHeading
          eyebrow={`Who is ${site.name}`}
          title="A trust for prevention before crisis"
          description="Aarogya Sampada 360° is a nationwide registered trust that builds everyday health awareness so individuals and families can stay healthy long before a crisis begins."
        />
        <blockquote className="max-w-3xl font-display text-3xl italic leading-snug text-forest">
          {site.motto}
        </blockquote>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="flex items-center gap-4">
            <FounderPortrait image={founder} className="h-28 w-28 shrink-0" />
            <div>
              <h2 className="font-display text-2xl text-forest">{founders[0].name}</h2>
              <p className="text-sm text-muted">{founders[0].role}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Monogram initials="SS" className="h-28 w-28 shrink-0" />
            <div>
              <h2 className="font-display text-2xl text-forest">{founders[1].name}</h2>
              <p className="text-sm text-muted">{founders[1].role}</p>
            </div>
          </div>
        </div>
        <Link href="/about" className="mt-8 inline-flex text-sm font-semibold text-forest">
          Read the full story →
        </Link>
      </Section>

      <Section className="bg-white">
        <SectionHeading
          eyebrow="How we work"
          title="A 360° circle of daily care"
          description="Six pillars guide food, movement, rest, and community support."
        />
        <div className="relative mx-auto hidden h-[840px] w-[840px] lg:block">
          <div className="absolute inset-[220px] rounded-full border border-fresh/70" aria-hidden="true" />
          <div className="absolute left-1/2 top-1/2 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[6px] border-fresh bg-cream">
            <span className="font-display text-3xl text-forest">360°</span>
          </div>
          {pillars.map((pillar, index) => {
            const angle = (index * 60 - 90) * (Math.PI / 180);
            const ringRadius = 200;
            const markerOffset = 18;
            const gap = 20;
            const x = Math.cos(angle) * ringRadius;
            const y = Math.sin(angle) * ringRadius;
            const isTop = index === 0;
            const isBottom = index === 3;
            const isRight = index === 1 || index === 2;
            const textClass = isTop
              ? "absolute w-48 -translate-x-1/2 -translate-y-full text-center"
              : isBottom
                ? "absolute w-48 -translate-x-1/2 text-center"
                : isRight
                  ? "absolute w-48 -translate-y-1/2 text-left"
                  : "absolute w-48 -translate-x-full -translate-y-1/2 text-right";
            const textStyle = isTop
              ? { left: "50%", top: `calc(50% + ${y - markerOffset - gap}px)` }
              : isBottom
                ? { left: "50%", top: `calc(50% + ${y + markerOffset + gap}px)` }
                : isRight
                  ? { left: `calc(50% + ${x + markerOffset + gap}px)`, top: `calc(50% + ${y}px)` }
                  : { left: `calc(50% + ${x - markerOffset - gap}px)`, top: `calc(50% + ${y}px)` };

            return (
              <div key={pillar.title}>
                <span
                  className="absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-fresh bg-cream text-xs font-semibold text-wellness"
                  style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}
                >
                  0{index + 1}
                </span>
                <article className={textClass} style={textStyle}>
                  <h3 className="font-display text-xl text-forest">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{pillarShort[index]}</p>
                </article>
              </div>
            );
          })}
        </div>
        <ol className="space-y-4 lg:hidden">
          {pillars.map((pillar, index) => (
            <li key={pillar.title} className="flex gap-4 rounded-3xl border border-line bg-cream p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-fresh/40 text-forest">
                <LeafIcon />
              </span>
              <div>
                <p className="text-xs font-semibold text-wellness">0{index + 1}</p>
                <h3 className="font-display text-xl text-forest">{pillar.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">{pillarShort[index]}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <section className="bg-forest py-14 text-white sm:py-[4.5rem] lg:py-28">
        <Container>
          <SectionHeading
            light
            eyebrow="Our reach"
            title="Care that shows up in communities"
            description="Camps, check-ups, and gatherings that help people act before a crisis."
          />
          <div className="grid gap-10 md:grid-cols-3">
            {impactStats.map((stat) => (
              <StatRing key={stat.label} value={stat.value} label={stat.label} light />
            ))}
          </div>
          <div className="mt-10">
            <Button href="/impact" variant="inverse">
              See the full record
            </Button>
          </div>
        </Container>
      </section>
      <WaveDivider />

      <Section>
        <SectionHeading
          eyebrow="Take part"
          title="Two ways to begin"
          description="Start with a weekly practice, or bring a camp to your community."
        />
        <div className="space-y-16">
          <ProgramSplit
            title="Regular Yoga Sessions"
            summary="Weekday online Happy Morning Session and Sunday yoga at Blind School, Koregaon Park."
            image={yogaImage}
            facts={[
              { label: "Weekdays", value: "Monday to Friday, 6:00 AM to 7:00 AM, online" },
              { label: "Sunday", value: "Blind School & Home for Blind, Koregaon Park" },
              { label: "Who it is for", value: "People who want a consistent movement practice" },
              { label: "Format", value: "Online on weekdays, in person on Sundays" },
            ]}
            href="/programs/regular-yoga"
            cta="Explore yoga sessions"
            captionPlace="Blind School, Koregaon Park"
            captionDate="Sunday yoga"
          />
          <ProgramSplit
            title="Routine Wellness Camps"
            summary="Health and check-up camps across Pune, Pimpri Chinchwad, Nashik, and partner campuses."
            image={campImage}
            reverse
            facts={[
              { label: "Report total", value: "10 camps and 670+ health check-ups" },
              { label: "Who it is for", value: "Societies, seniors, neighbourhoods, and workplaces" },
              { label: "Format", value: "On-site camps with basic health check-ups" },
              { label: "Next step", value: "Request a camp for your group" },
            ]}
            href="/contact?interest=Wellness%20Camps"
            cta="Request a camp"
            captionPlace="Ruturang Society, Pune"
            captionDate="1 June 2025"
          />
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading
          eyebrow="Community"
          title="Moments from the field"
          description="Celebrations, sport, yoga, and care shared across generations."
        />
        <div className="grid gap-4 lg:grid-cols-4 lg:grid-rows-2">
          <figure className="lg:col-span-2 lg:row-span-2">
            <Photo image={manikarnika} className="h-72 lg:h-full" sizes="(max-width: 1024px) 100vw, 50vw" />
            <PhotoCaption place="Nehru Memorial Hall, Pune" date="22 March 2026" />
          </figure>
          <figure>
            <Photo image={apl} className="h-44" />
            <PhotoCaption place="Pune" date="19 April 2026" />
          </figure>
          <figure>
            <Photo image={yogaDay} className="h-44" />
            <PhotoCaption place="Namdev Mandir Hall, Kasaba Peth" date="21 June 2026" />
          </figure>
          <figure className="lg:col-span-2">
            <Photo image={children} fit={getImageFit(children)} className="h-56 bg-white p-3" />
            <PhotoCaption place="Mahesh Vidyalaya, Kothrud" date="14 November 2025" />
          </figure>
        </div>
        <div className="mt-8">
          <Button href="/events" variant="secondary">
            All events
          </Button>
        </div>
      </Section>

      <section className="bg-maroon py-14 text-white sm:py-20">
        <Container>
          <h2 className="font-display text-3xl sm:text-4xl">{site.communityLine}</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/get-involved" variant="inverse">
              Join the community
            </Button>
            <Button href="/contact" variant="inverseOutline">
              Contact us
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
