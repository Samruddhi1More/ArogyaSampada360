import { site } from "@/content/site";

const items = [
  `Trust Reg. No. ${site.registration}`,
  `NGO Darpan ${site.ngoDarpan}`,
  "12A registered",
  "Fit India Partner",
  "Ministry of Ayush",
];

export function TrustStrip() {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-forest">
          {item}
        </li>
      ))}
    </ul>
  );
}
