import { Button } from "@/components/ui/Button";
import { FactRow } from "@/components/ui/FactRow";
import { Photo } from "@/components/ui/Photo";
import { PhotoCaption } from "@/components/ui/PhotoCaption";
import type { SiteImage } from "@/lib/images";

export function ProgramSplit({
  title,
  summary,
  image,
  imageFit = "cover",
  facts,
  href,
  cta,
  reverse = false,
  captionPlace,
  captionDate,
}: {
  title: string;
  summary: string;
  image: SiteImage;
  imageFit?: "cover" | "contain";
  facts: { label: string; value: string }[];
  href: string;
  cta: string;
  reverse?: boolean;
  captionPlace?: string;
  captionDate?: string;
}) {
  return (
    <article className={`grid items-center gap-8 lg:grid-cols-2 ${reverse ? "lg:[&>div:first-child]:order-2" : ""}`}>
      <div>
        <Photo
          image={image}
          fit={imageFit}
          className={`h-72 sm:h-96 ${imageFit === "contain" ? "rounded-[2rem] bg-white p-4" : ""}`}
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        {captionPlace ? <PhotoCaption place={captionPlace} date={captionDate} /> : null}
      </div>
      <div>
        <h2 className="font-display text-3xl text-forest sm:text-4xl">{title}</h2>
        <p className="mt-4 text-muted">{summary}</p>
        <div className="mt-6">
          <FactRow items={facts} />
        </div>
        <Button href={href} className="mt-6">
          {cta}
        </Button>
      </div>
    </article>
  );
}
