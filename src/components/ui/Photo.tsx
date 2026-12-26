import Image from "next/image";
import type { SiteImage } from "@/lib/unsplash";

export function Photo({
  image,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  image: SiteImage;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <figure className={`overflow-hidden ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes={sizes}
        className="h-full w-full object-cover"
      />
      {image.source === "unsplash" && image.creditName && image.creditUrl ? (
        <figcaption className="sr-only">
          Photo by {image.creditName} on Unsplash
        </figcaption>
      ) : null}
    </figure>
  );
}

export function PhotoCredit({ image }: { image: SiteImage }) {
  if (image.source !== "unsplash" || !image.creditName || !image.creditUrl) {
    return null;
  }

  return (
    <p className="mt-2 text-xs text-muted">
      Photo by{" "}
      <a href={image.creditUrl} className="underline" target="_blank" rel="noreferrer">
        {image.creditName}
      </a>{" "}
      on{" "}
      <a
        href="https://unsplash.com/?utm_source=arogya_sampada_360&utm_medium=referral"
        className="underline"
        target="_blank"
        rel="noreferrer"
      >
        Unsplash
      </a>
    </p>
  );
}
