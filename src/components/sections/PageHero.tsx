import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { PhotoCaption } from "@/components/ui/PhotoCaption";
import type { SiteImage } from "@/lib/images";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageFit = "cover",
  variant = "split",
  captionPlace,
  captionDate,
  objectPosition,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: SiteImage;
  imageFit?: "cover" | "contain";
  variant?: "split" | "full" | "legal";
  captionPlace?: string;
  captionDate?: string;
  objectPosition?: string;
}) {
  if (variant === "legal") {
    return (
      <section className="border-b border-line bg-white py-12 sm:py-16">
        <Container className="max-w-3xl">
          {eyebrow ? (
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-wellness">{eyebrow}</p>
          ) : null}
          <h1 className="font-display text-4xl text-forest sm:text-5xl">{title}</h1>
          {description ? <p className="mt-5 text-base leading-7 text-muted">{description}</p> : null}
        </Container>
      </section>
    );
  }

  if (variant === "full" && image) {
    return (
      <section className="relative min-h-[52vh] overflow-hidden">
        <Photo
          image={image}
          fit={imageFit}
          priority
          className="absolute inset-0 h-full"
          sizes="100vw"
          objectPosition={objectPosition}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/95 via-forest/75 to-forest/45" />
        <Container className="relative flex min-h-[52vh] flex-col justify-end py-12 text-white">
          {eyebrow ? (
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-white">{eyebrow}</p>
          ) : null}
          <h1 className="max-w-3xl font-display text-4xl text-white sm:text-5xl">{title}</h1>
          {description ? (
            <p className="mt-4 max-w-2xl text-base leading-7 text-white">{description}</p>
          ) : null}
          {captionPlace ? (
            <PhotoCaption place={captionPlace} date={captionDate} className="text-white" />
          ) : null}
        </Container>
      </section>
    );
  }

  return (
    <section className="border-b border-line bg-white py-12 sm:py-16">
      <Container className={image ? "grid items-center gap-8 lg:grid-cols-2" : ""}>
        <div>
          {eyebrow ? (
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-wellness">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="max-w-3xl font-display text-4xl text-forest sm:text-5xl">{title}</h1>
          {description ? (
            <p className="mt-5 max-w-3xl text-base leading-7 text-muted">{description}</p>
          ) : null}
        </div>
        {image ? (
          <div>
            <Photo
              image={image}
              fit={imageFit}
              priority
              className={`h-64 sm:h-80 ${imageFit === "contain" ? "rounded-[2rem] bg-cream p-3" : "rounded-[2rem]"}`}
              sizes="(max-width: 1024px) 100vw, 50vw"
              objectPosition={objectPosition}
            />
            {captionPlace ? <PhotoCaption place={captionPlace} date={captionDate} /> : null}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
