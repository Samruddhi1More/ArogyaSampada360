import { Container } from "@/components/ui/Container";

export function CeremonyBand({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-maroon py-14 text-white sm:py-[4.5rem] lg:py-28">
      <Container>
        {eyebrow ? (
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-fresh">{eyebrow}</p>
        ) : null}
        <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}
