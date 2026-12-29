import Link from "next/link";
import { CampIcon, HeartIcon, LotusIcon, WomenIcon } from "@/components/ui/Icons";

const items = [
  { href: "/programs/regular-yoga", label: "Yoga", icon: LotusIcon },
  { href: "/programs/wellness-camps", label: "Camps", icon: CampIcon },
  { href: "/events/manikarnika-award-2026", label: "Women's empowerment", icon: WomenIcon },
  { href: "/events", label: "Community", icon: HeartIcon },
] as const;

export function FocusBar() {
  return (
    <div className="relative z-10 -mt-8 px-5 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-3 rounded-[2rem] border border-line bg-white p-3 shadow-[0_8px_24px_rgba(15,93,47,0.06)] sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="hover-lift flex items-center gap-3 rounded-2xl px-4 py-3 text-forest hover:bg-fresh/20"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-fresh/40">
                <Icon />
              </span>
              <span className="text-sm font-semibold">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
