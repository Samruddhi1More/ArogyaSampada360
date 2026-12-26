import { Container } from "@/components/ui/Container";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <section className="border-b border-line bg-white/70 py-16">
      <Container>
        {eyebrow ? (
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-wellness">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="max-w-3xl font-display text-4xl text-forest sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-muted">{description}</p>
      </Container>
    </section>
  );
}
