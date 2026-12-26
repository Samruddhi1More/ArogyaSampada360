import { site } from "@/content/site";

export function Disclaimer({ className = "" }: { className?: string }) {
  return (
    <p className={`rounded-2xl border border-line bg-white px-4 py-3 text-sm leading-6 text-muted ${className}`}>
      {site.disclaimer}
    </p>
  );
}
