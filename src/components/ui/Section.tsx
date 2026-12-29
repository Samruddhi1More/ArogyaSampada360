import { Container } from "@/components/ui/Container";

export function Section({
  children,
  className = "",
  id,
  bleed = false,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  bleed?: boolean;
}) {
  return (
    <section id={id} className={`py-14 sm:py-[4.5rem] lg:py-28 ${className}`}>
      {bleed ? children : <Container>{children}</Container>}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  compact = false,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  compact?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`${compact ? "mb-4" : "mb-10"} max-w-3xl`}>
      {eyebrow ? (
        <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.18em] ${light ? "text-fresh" : "text-wellness"}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`font-display ${light ? "text-white" : "text-forest"} ${compact ? "text-2xl" : "text-3xl sm:text-4xl"}`}>
        {title}
      </h2>
      {description ? (
        <p className={`${compact ? "mt-2 text-sm leading-6" : "mt-4 text-base leading-7 sm:text-lg"} ${light ? "text-white/80" : "text-muted"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
