import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export function CtaBand({
  title = site.communityLine,
  primaryHref = "/get-involved",
  primaryLabel = "Join Community",
  secondaryHref = "/contact",
  secondaryLabel = "Contact us",
}: {
  title?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="pb-16">
      <Container>
        <div className="rounded-[2rem] bg-forest px-6 py-10 text-white sm:px-10">
          <h2 className="font-display text-3xl">{title}</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={primaryHref} className="bg-white text-forest hover:bg-fresh">
              {primaryLabel}
            </Button>
            <Button href={secondaryHref} variant="secondary" className="border-white bg-transparent text-white hover:bg-white/10">
              {secondaryLabel}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
