import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { HeartIcon, IconCircle, LeafIcon, LotusIcon, PeopleIcon, ArrowIcon } from "@/components/ui/Icons";
import { Photo, PhotoCredit } from "@/components/ui/Photo";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { events, getEventStatus } from "@/content/events";
import { impactSource, impactStats } from "@/content/impact";
import { programs } from "@/content/programs";
import { planner } from "@/content/resources";
import { site } from "@/content/site";
import { getImages } from "@/lib/unsplash";
import Link from "next/link";

export default async function HomePage() {
  const images = await getImages([
    "hero",
    "food",
    "workshop",
    "women",
    "cricket",
    "portrait",
    "leaves",
  ]);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Photo image={images.hero} priority className="h-full min-h-[560px]" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/70 to-transparent" />
        </div>
        <Container className="relative grid min-h-[560px] items-center py-16 lg:grid-cols-2">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-wellness">
              {site.name}
            </p>
            <h1 className="mt-4 font-display text-5xl leading-tight text-forest sm:text-6xl">
              To be FIT is a <span className="italic">new RICH...!</span>
            </h1>
            <p className="mt-5 text-lg text-muted">{site.supportingLine}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/programs">
                Explore Our Programs <ArrowIcon />
              </Button>
              <Button href="/events" variant="secondary">
                See Events
              </Button>
              <Button href="/resources" variant="secondary">
                Start Learning
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Container className="-mt-10 relative z-10">
        <div className="grid gap-4 rounded-[2rem] border border-line bg-white p-5 shadow-[0_16px_40px_rgba(15,93,47,0.08)] sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <HeartIcon />, label: "Health & Weight Coaching" },
            { icon: <LotusIcon />, label: "Women's Empowerment" },
            { icon: <PeopleIcon />, label: "Community Events" },
            { icon: <LeafIcon />, label: "Holistic Wellness" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3 rounded-2xl px-3 py-2">
              <IconCircle>{item.icon}</IconCircle>
              <p className="text-sm font-semibold text-forest">{item.label}</p>
            </div>
          ))}
        </div>
      </Container>

      <Section>
        <SectionHeading
          eyebrow="About the trust"
          title="A wellness community in Pune"
          description={site.description}
        />
        <Button href="/about" variant="secondary">
          Learn more about us
        </Button>
      </Section>

      <Section className="bg-white/60">
        <SectionHeading
          eyebrow="Programs"
          title="Support for your health, and training to guide others"
          description="Two core programs sit at the heart of the community: personal metabolic-health coaching and health coach training."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {programs.map((program) => (
            <Card key={program.slug} className="overflow-hidden p-0">
              <Photo
                image={program.imageKey === "food" ? images.food : images.workshop}
                className="h-52"
              />
              <div className="p-6">
                <h3 className="font-display text-2xl text-forest">{program.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{program.summary}</p>
                <Link href={program.href} className="mt-5 inline-flex text-sm font-semibold text-forest">
                  Explore this program →
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Events"
          title="Community events across Pune"
          description="Awards, sports, and generational outreach bring the wellness message into public life. Follow Instagram for registration links and announcements."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {events.slice(0, 3).map((event) => (
            <Card key={event.slug}>
              <Chip>{getEventStatus(event.sortDate)}</Chip>
              <h3 className="mt-4 font-display text-2xl text-forest">{event.title}</h3>
              <p className="mt-2 text-sm text-muted">{event.dateLabel}</p>
              <p className="mt-1 text-sm text-muted">{event.venue}</p>
              <Link href={`/events/${event.slug}`} className="mt-4 inline-flex text-sm font-semibold text-forest">
                View event →
              </Link>
            </Card>
          ))}
        </div>
        <div className="mt-8">
          <Button href="/events" variant="secondary">
            See all events
          </Button>
        </div>
      </Section>

      <Section className="bg-white/60">
        <SectionHeading
          eyebrow="Impact"
          title="Reported community reach"
          description={impactSource}
        />
        <div className="grid gap-6 md:grid-cols-2">
          {impactStats.map((stat) => (
            <Card key={stat.value}>
              <p className="font-display text-5xl text-forest">{stat.value}</p>
              <p className="mt-3 text-muted">{stat.label}</p>
            </Card>
          ))}
        </div>
        <div className="mt-8">
          <Button href="/impact" variant="secondary">
            See our impact
          </Button>
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Resources"
              title="Learn with us"
              description="Educational videos on weight loss, nutrition, and metabolic health, plus the Women's Health Planner for daily habits."
            />
            <div className="flex flex-wrap gap-3">
              <Button href="/resources">Start Learning</Button>
              <Button href="/resources/womens-health-planner" variant="secondary">
                {planner.title}
              </Button>
            </div>
          </div>
          <div>
            <Photo image={images.portrait} className="h-80 rounded-[2rem]" />
            <PhotoCredit image={images.portrait} />
          </div>
        </div>
      </Section>

      <Section className="bg-white/60">
        <SectionHeading
          eyebrow="Community"
          title="Women, elders, children, and local partners"
          description="The trust honours women, celebrates inspiring elders, and hosts children's activities focused on healthy habits and creativity. Stories and testimonials will be added as they are collected."
        />
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <Photo image={images.women} className="mb-4 h-40 rounded-2xl" />
            <h3 className="font-display text-xl text-forest">Women&apos;s recognition</h3>
            <p className="mt-2 text-sm text-muted">Manikarnika Award and community honours.</p>
          </Card>
          <Card>
            <Photo image={images.cricket} className="mb-4 h-40 rounded-2xl" />
            <h3 className="font-display text-xl text-forest">Fitness events</h3>
            <p className="mt-2 text-sm text-muted">APL brings play and health together.</p>
          </Card>
          <Card>
            <Photo image={images.leaves} className="mb-4 h-40 rounded-2xl" />
            <h3 className="font-display text-xl text-forest">Stay connected</h3>
            <p className="mt-2 text-sm text-muted">
              Instagram {site.instagramHandle} is the live hub for announcements.
            </p>
          </Card>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
