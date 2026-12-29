import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export function CtaBand({
  title = site.communityLine,
  primaryHref = "/get-involved",
  primaryLabel = "Join Community",
  secondaryHref = "/contact",
  secondaryLabel = "Contact us",
  tone = "forest",
}: {
  title?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  tone?: "forest" | "maroon";
}) {
  return (
    <section className="pb-16 pt-4">
      <Container>
        <div className={`rounded-[2rem] px-6 py-10 text-white sm:px-10 ${tone === "maroon" ? "bg-maroon" : "bg-forest"}`}>
          <h2 className="font-display text-3xl">{title}</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={primaryHref} variant="inverse">
              {primaryLabel}
            </Button>
            <Button href={secondaryHref} variant="inverseOutline">
              {secondaryLabel}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
