import type { ReportImageKey } from "@/lib/images";

export type EventCategory = "awards" | "sports" | "outreach" | "yoga";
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
  story: string;
  participants: string;
  highlights: { title: string; text: string }[];
  partners: string[];
  chiefGuest?: string;
  imageKey: ReportImageKey;
  imageFit?: "cover" | "contain";
  galleryKeys?: ReportImageKey[];
};

export const events: CommunityEvent[] = [
  {
    slug: "womens-day-2025",
    title: "International Women's Day 2025",
    category: "awards",
    categoryLabel: "Awards and recognition",
    dateLabel: "9 March 2025",
    sortDate: "2025-03-09",
    venue: "Pune",
    purpose: "Celebration of International Women's Day with community recognition of women.",
    summary:
      "Women's Day celebration in Pune with Hon. Medha Kulkarni, Member of Parliament, Rajya Sabha, as chief guest.",
    story:
      "The trust held this gathering to mark International Women's Day and recognise women in the community. The report records Pune as the place and names Hon. Medha Kulkarni as chief guest.",
    participants:
      "Women from the community took part in the celebration and recognition. The published record focuses on the Women's Day gathering and the chief guest.",
    highlights: [
      { title: "International Women's Day", text: "Celebrated on 9 March 2025." },
      { title: "Pune", text: "The gathering was held in Pune." },
      { title: "Hon. Medha Kulkarni", text: "Chief guest and Member of Parliament, Rajya Sabha." },
      { title: "Community recognition", text: "Women from the community took part in the celebration and recognition." },
    ],
    partners: [],
    chiefGuest: "Hon. Medha Kulkarni",
    imageKey: "womensDay2025",
  },
  {
    slug: "senior-citizen-day-2025",
    title: "International Senior Citizen Day 2025",
    category: "outreach",
    categoryLabel: "Generational outreach",
    dateLabel: "21 August 2025",
    sortDate: "2025-08-21",
    venue: "Pune",
    purpose: "Honour elders and celebrate active, dignified ageing.",
    summary:
      "Senior Citizen Day celebration in Pune with Hon. Madhukar Talwalkar, Founder of Talwalkars Gym, as chief guest.",
    story:
      "The trust marked International Senior Citizen Day to honour elders and keep attention on active, dignified ageing. The report records the Pune celebration and names Hon. Madhukar Talwalkar as chief guest.",
    participants:
      "Senior citizens and community members took part in the celebration and recognition. The published photographs show the gathering, movement, and felicitation.",
    highlights: [
      { title: "International Senior Citizen Day", text: "Celebrated on 21 August 2025." },
      { title: "Pune", text: "The celebration was held in Pune." },
      { title: "Hon. Madhukar Talwalkar", text: "Chief guest and Founder of Talwalkars Gym." },
      { title: "Honouring elders", text: "Recognition of senior citizens and a focus on active, dignified ageing." },
    ],
    partners: [],
    chiefGuest: "Hon. Madhukar Talwalkar",
    imageKey: "seniors2025",
    imageFit: "contain",
    galleryKeys: ["seniors2025", "guestTalwalkar"],
  },
  {
    slug: "childrens-day-2025",
    title: "Children's Day 2025",
    category: "outreach",
    categoryLabel: "Generational outreach",
    dateLabel: "14 November 2025",
    sortDate: "2025-11-14",
    venue: "Mahesh Vidyalaya, Kothrud, Pune",
    purpose: "Children's Day activities on healthy food versus junk food.",
    summary:
      "Children showcased creativity on Healthy Food vs Junk Food. Prize-winning drawings became greeting cards with health messages for families and schools.",
    story:
      "On Children's Day, children showed their creativity on the theme Healthy Food vs Junk Food. The trust awarded prizes and turned selected drawings into greeting cards with simple health messages.",
    participants:
      "Children at Mahesh Vidyalaya, Kothrud, took part through drawing. Families and schools later received the greeting cards, carrying the nutrition message beyond the event.",
    highlights: [
      { title: "Healthy Food vs Junk Food", text: "Children showed their creativity on this theme through drawing." },
      { title: "Kothrud, Pune", text: "Held at Mahesh Vidyalaya." },
      { title: "Prizes", text: "The trust awarded prizes for the best entries." },
      { title: "Greeting cards", text: "Selected drawings became greeting cards with simple health messages." },
      { title: "Families and schools", text: "The cards were shared with families and schools." },
    ],
    partners: ["Mahesh Vidyalaya, Kothrud"],
    imageKey: "children2025",
    imageFit: "contain",
  },
  {
    slug: "manikarnika-award-2026",
    title: "Manikarnika Award 2026",
    category: "awards",
    categoryLabel: "Awards and recognition",
    dateLabel: "22 March 2026",
    sortDate: "2026-03-22",
    venue: "Nehru Memorial Hall, Pune",
    purpose: "International Women's Day award distribution as a Fit India partner initiative.",
    summary:
      "Manikarnika Award 2026 distribution at Nehru Memorial Hall, with Hon. Aruna Farswani as chief guest.",
    story:
      "The Manikarnika Award marked Women's Day 2026 as a Fit India partner initiative. The report records the distribution at Nehru Memorial Hall and names Hon. Aruna Farswani as chief guest.",
    participants:
      "Women were recognised through the award gathering. The event connected the trust's women's work with the Fit India partnership.",
    highlights: [
      { title: "Fit India", text: "Held as a Fit India partner initiative." },
      { title: "Nehru Memorial Hall", text: "The awards were distributed in Pune on 22 March 2026." },
      { title: "Hon. Aruna Farswani", text: "Chief guest and Former Principal Judge, Family Court Pune." },
      { title: "Women's Day 2026", text: "Women were recognised through the award gathering." },
    ],
    partners: ["Fit India"],
    chiefGuest: "Hon. Aruna Farswani",
    imageKey: "manikarnika2026",
  },
  {
    slug: "apl-2026",
    title: "APL 2026 — Aarogya Premier Cricket League",
    category: "sports",
    categoryLabel: "Sports and fitness",
    dateLabel: "19 April 2026",
    sortDate: "2026-04-19",
    venue: "Pune",
    purpose: "World Health Day community cricket event.",
    summary: 'APL 2026 celebrated World Health Day with the theme "Hit a Six for Your Health!!!"',
    story:
      "Aarogya Premier Cricket League 2026 used community cricket to mark World Health Day. The theme, Hit a Six for Your Health, linked sport with a public health message.",
    participants:
      "Community members took part in the cricket gathering in Pune. The event used sport as a shared way to talk about health and fitness.",
    highlights: [
      { title: "World Health Day 2026", text: "The league marked World Health Day with community cricket." },
      { title: "Pune", text: "Held in Pune on 19 April 2026." },
      { title: "Hit a Six for Your Health!!!", text: "The theme linked sport with a public health message." },
      { title: "Cricket and fitness", text: "Community members took part in the cricket gathering." },
    ],
    partners: [],
    imageKey: "apl2026",
  },
  {
    slug: "yoga-day-2026",
    title: "International Yoga Day 2026",
    category: "yoga",
    categoryLabel: "Yoga and wellness",
    dateLabel: "21 June 2026",
    sortDate: "2026-06-21",
    venue: "Namdev Mandir Hall, Kasaba Peth, Pune",
    purpose: "Yoga Sangam event in collaboration with the Ministry of Ayush.",
    summary:
      "International Yoga Day celebration aligned with the national Yoga Sangam observance, with recognition by the Government of India.",
    story:
      "The trust organised International Yoga Day as a Yoga Sangam event in collaboration with the Ministry of Ayush. The report also records Government of India recognition for this national health advocacy work in Pune.",
    participants:
      "Participants joined a group yoga session at Namdev Mandir Hall, Kasaba Peth. The public celebration sits alongside the trust's regular yoga sessions.",
    highlights: [
      { title: "Ministry of Ayush", text: "Organised in collaboration with the Ministry of Ayush." },
      { title: "Yoga Sangam", text: "Aligned with the national Yoga Sangam observance." },
      { title: "Kasaba Peth, Pune", text: "Held at Namdev Mandir Hall." },
      { title: "National recognition", text: "Recognised by the Government of India for national health advocacy in Pune." },
    ],
    partners: ["Ministry of Ayush"],
    imageKey: "yogaDay2026",
    galleryKeys: ["yogaDay2026", "yogaDayGroup"],
  },
  {
    slug: "sahajeevan-gaurav-2026",
    title: "Sahajeevan Gaurav Award 2026",
    category: "awards",
    categoryLabel: "Awards and recognition",
    dateLabel: "29 August 2026",
    sortDate: "2026-08-29",
    venue: "MM Shankarrao Chavan Law College, Pune",
    purpose: "International Senior Citizen Day celebration and award felicitation.",
    summary:
      "Senior Citizen Day and Sahajeevan Gaurav Award 2026 with Padma Shri Dr. Prakash and Dr. Mandakini Amte as chief guests.",
    story:
      "The trust partnered with MM Shankarrao Chavan Law College for Senior Citizen Day and the Sahajeevan Gaurav Award. The gathering brought students, senior citizens, and social leaders together around active, dignified ageing.",
    participants:
      "Senior citizens were felicitated, and the college community joined the celebration. For the wider community, the event kept attention on respect for elders and healthy ageing.",
    highlights: [
      { title: "College partnership", text: "Held with MM Shankarrao Chavan Law College." },
      { title: "29 August 2026", text: "The celebration took place in Pune." },
      { title: "Chief guests", text: "Padma Shri Dr. Prakash and Dr. Mandakini Amte." },
      { title: "Active, dignified ageing", text: "Students, senior citizens, and social leaders came together around healthy ageing." },
    ],
    partners: ["MM Shankarrao Chavan Law College"],
    chiefGuest: "Padma Shri Dr. Prakash and Dr. Mandakini Amte",
    imageKey: "seniors2026",
  },
  {
    slug: "childrens-day-2026",
    title: "Children's Day 2026",
    category: "outreach",
    categoryLabel: "Generational outreach",
    dateLabel: "27 November 2026",
    sortDate: "2026-11-27",
    venue: "Bal Vikas Kendra, Kothrud, Pune",
    purpose: "Children's Day drawing and fancy dress competition on healthy habits.",
    summary:
      "Children's Day with 4Cs Counselling Centre, featuring Healthy Habit vs Bad Habit drawing and fancy dress.",
    story:
      "Children's Day 2026 was held with 4Cs Counselling Centre at Bal Vikas Kendra, Kothrud. Children took part in a Healthy Habit vs Bad Habit drawing and fancy dress competition.",
    participants:
      "Children joined the drawing and fancy dress activities. The event used a youth setting to talk about healthy daily habits early in life.",
    highlights: [
      { title: "4Cs Counselling Centre", text: "Organised in collaboration with 4Cs Counselling Centre." },
      { title: "Kothrud, Pune", text: "Held at Bal Vikas Kendra." },
      { title: "Healthy Habit vs Bad Habit", text: "Children took part in a drawing and fancy dress competition." },
    ],
    partners: ["4Cs Counselling Centre", "Bal Vikas Kendra, Kothrud"],
    imageKey: "children2026",
  },
];

const STATUS_AS_OF = "2026-12-26";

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
  { id: "yoga", label: "Yoga and wellness" },
] as const;
