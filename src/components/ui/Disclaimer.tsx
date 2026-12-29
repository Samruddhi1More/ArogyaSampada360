import { site } from "@/content/site";

export function Disclaimer({ className = "" }: { className?: string }) {
  return (
    <p className={`border-l-2 border-line pl-4 text-sm leading-6 text-muted ${className}`}>
      {site.disclaimer}
    </p>
  );
}
