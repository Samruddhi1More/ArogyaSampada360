export type EventCategory = "awards" | "sports" | "outreach";
export type EventStatus = "Upcoming" | "Recent" | "Past";

export type CommunityEvent = {
  slug: string;
  title: string;
  category: EventCategory;
  categoryLabel: string;
  dateLabel: string;
  sortDate: string;
  venue: string;
  purpose: string;
  summary: string;
  highlights: string[];
  partners: string[];
  imageKey: "women" | "cricket" | "community" | "seniors" | "children";
};

export const events: CommunityEvent[] = [
  {
    slug: "manikarnika-award-2026",
    title: "Manikarnika Award Distribution Ceremony",
    category: "awards",
    categoryLabel: "Awards and recognition",
    dateLabel: "March 2026",
    sortDate: "2026-03-08",
    venue: "Nehru Memorial Hall, Camp, Pune",
    purpose:
      "International Women's Day ceremony honouring women across healthcare, education, family counseling, elderly care, and entrepreneurship.",
    summary:
      "A women's recognition ceremony held for International Women's Day, featuring a performance by the visually impaired orchestra Sur Surali Sargam.",
    highlights: [
      "Honoured women in healthcare, education, family counseling, elderly care, and entrepreneurship",
      "Performance by visually impaired orchestra Sur Surali Sargam",
      "Held at Nehru Memorial Hall, Camp, Pune",
    ],
    partners: [],
    imageKey: "women",
  },
  {
    slug: "apl-2026",
    title: "APL — Aarogya Premier League",
    category: "sports",
    categoryLabel: "Sports and fitness",
    dateLabel: "April 2026",
    sortDate: "2026-04-15",
    venue: "Green Vibes Turf, Narayan Peth, Pune",
    purpose: "A community fitness and cricket event encouraging people to play and stay fit.",
    summary: 'Community cricket and fitness gathering with the theme "Hit A Six For Your Health – Play, Stay Fit!"',
    highlights: [
      "Community fitness and cricket",
      'Theme: "Hit A Six For Your Health – Play, Stay Fit!"',
      "Held at Green Vibes Turf, Narayan Peth, Pune",
    ],
    partners: [],
    imageKey: "cricket",
  },
  {
    slug: "sahjeevan-gaurav-puraskar-2026",
    title: "Sahjeevan Gaurav Puraskar",
    category: "awards",
    categoryLabel: "Awards and recognition",
    dateLabel: "2026",
    sortDate: "2026-06-01",
    venue: "Venue to be confirmed",
    purpose: "Co-hosted recognition awards celebrating community contribution.",
    summary:
      "Recognition awards co-hosted with Marathwada Mitra Mandal's Shankarrao Chavan Law College.",
    highlights: [
      "Co-hosted recognition awards",
      "Collaboration with Marathwada Mitra Mandal's Shankarrao Chavan Law College",
    ],
    partners: ["Marathwada Mitra Mandal's Shankarrao Chavan Law College"],
    imageKey: "community",
  },
  {
    slug: "senior-citizens-day",
    title: "International Senior Citizens Day",
    category: "outreach",
    categoryLabel: "Generational outreach",
    dateLabel: "Date to be confirmed",
    sortDate: "2026-10-01",
    venue: "Pune",
    purpose: "Honour inspiring elders and celebrate healthy ageing in the community.",
    summary: "Arogya Sampada 360° celebrates International Senior Citizens Day by honouring inspiring elders.",
    highlights: ["Honours inspiring elders", "Celebrates healthy ageing and community respect"],
    partners: [],
    imageKey: "seniors",
  },
  {
    slug: "childrens-day",
    title: "Children's Day activities",
    category: "outreach",
    categoryLabel: "Generational outreach",
    dateLabel: "Date to be confirmed",
    sortDate: "2026-11-14",
    venue: "Mahesh Vidyalaya, Kothrud, as a documented example",
    purpose: "Children's Day activities focused on healthy habits and creativity.",
    summary:
      "Children's Day outreach focused on healthy habits and creativity, including activities at Mahesh Vidyalaya, Kothrud.",
    highlights: [
      "Focus on healthy habits and creativity",
      "Documented activity at Mahesh Vidyalaya, Kothrud",
    ],
    partners: ["Mahesh Vidyalaya, Kothrud"],
    imageKey: "children",
  },
];

const STATUS_AS_OF = "2026-12-24";

export function getEventStatus(sortDate: string, today = STATUS_AS_OF): EventStatus {
  const eventDate = new Date(`${sortDate}T00:00:00`);
  const asOf = new Date(`${today}T00:00:00`);
  const diffDays = (asOf.getTime() - eventDate.getTime()) / (1000 * 60 * 60 * 24);

  if (diffDays < 0) return "Upcoming";
  if (diffDays <= 60) return "Recent";
  return "Past";
}

export function getEventBySlug(slug: string) {
  return events.find((event) => event.slug === slug);
}

export const eventFilters = [
  { id: "all", label: "All" },
  { id: "awards", label: "Awards and recognition" },
  { id: "sports", label: "Sports and fitness" },
  { id: "outreach", label: "Generational outreach" },
] as const;
