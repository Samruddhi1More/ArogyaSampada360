import Image from "next/image";
import { site } from "@/content/site";

export function BrandMark({
  compact = false,
  light = false,
}: {
  compact?: boolean;
  light?: boolean;
}) {
  return (
    <span className={`flex items-center gap-3 ${light ? "md:max-lg:gap-2" : ""}`}>
      <Image
        src="/logo.svg"
        alt=""
        width={48}
        height={48}
        className={`h-12 w-12 shrink-0 object-contain ${light ? "md:max-lg:h-10 md:max-lg:w-10" : ""}`}
      />
      <span className="leading-tight">
        <span className={`block whitespace-nowrap font-display text-base sm:text-lg ${light ? "text-white md:max-lg:text-base" : "text-forest"}`}>
          {site.shortName}{" "}
          <span className={`font-sans text-sm font-semibold ${light ? "text-fresh md:max-lg:text-xs" : "text-wellness"}`}>360°</span>
        </span>
        {compact ? null : (
          <span className={`mt-0.5 hidden text-[10px] uppercase tracking-[0.16em] sm:block ${light ? "text-white/70" : "text-muted lg:max-xl:tracking-[0.1em]"}`}>
            {site.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
