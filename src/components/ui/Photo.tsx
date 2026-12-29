import Image from "next/image";
import type { SiteImage } from "@/lib/images";

export function Photo({
  image,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  fit = "cover",
  objectPosition,
}: {
  image: SiteImage;
  className?: string;
  priority?: boolean;
  sizes?: string;
  fit?: "cover" | "contain";
  objectPosition?: string;
}) {
  return (
    <figure className={`photo-fade overflow-hidden bg-cream ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes={sizes}
        className={`h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"}`}
        style={objectPosition ? { objectPosition } : undefined}
      />
    </figure>
  );
}

export function EmptyPhoto({
  className = "",
  label = "Camp photograph coming soon",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center bg-fresh/20 text-center text-sm text-muted ${className}`}
    >
      <p className="px-4">{label}</p>
    </div>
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
      on Unsplash
    </p>
  );
}

export function FounderPortrait({
  image,
  className = "",
}: {
  image: SiteImage;
  className?: string;
}) {
  return (
    <div className={`relative mx-auto overflow-hidden rounded-full bg-cream ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}

export function Monogram({
  initials,
  className = "",
}: {
  initials: string;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto flex items-center justify-center rounded-full bg-forest font-display text-3xl text-white ${className}`}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}
