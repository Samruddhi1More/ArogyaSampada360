import type { ReportImageKey } from "@/lib/images";

export const credentials = [
  {
    title: "Trust registration",
    text: "Legal standing as a registered trust, Reg. No. 3991/2026. This confirms the organisation as a formally registered entity able to carry out charitable work with accountability.",
  },
  {
    title: "NGO Darpan",
    text: "Government validation on the NITI Aayog portal: MH/2026/1111929. This listing shows the trust's verified presence for government-linked and institutional collaboration.",
  },
  {
    title: "12A registered",
    text: "Registered under Section 12A of the Income Tax Act as a charitable organisation. This supports the trust's status as a genuine charitable body.",
  },
  {
    title: "Fit India Partner",
    text: "Partner of the Fit India movement, including the Manikarnika Awards collaboration. Visitors can see this partnership in the trust's women's award work.",
  },
  {
    title: "Ministry of Ayush",
    text: "Yoga Sangam 2026 certification for national health advocacy in Pune. This is tied to the International Yoga Day observance organised with the Ministry of Ayush.",
  },
] as const;

export const partners = [
  {
    name: "Pune Municipal Corporation",
    text: "Neighbourhood wellness camps, free HPV cervical cancer vaccinations for adolescent girls, and ABHA health card registrations. This partnership is recorded with the Hari Ganga Society camp in Yerwada.",
  },
  {
    name: "MM Shankarrao Chavan Law College",
    text: "International Senior Citizen Day celebration and Sahajeevan Gaurav Award 2026. The event brought students, senior citizens, and social leaders together around active, dignified ageing.",
  },
  {
    name: "Dr. Lal PathLabs",
    text: "Diagnostic partner for preventive screenings. 100% of applicable promotional discounts are passed to participants, with no commission retained by the trust.",
  },
  {
    name: "Vridhhamitra Plus",
    text: "Preventive check-up camps and wellness screenings for senior citizens in Pune, including the Dalvi Hospital camp in Shivajinagar.",
  },
  {
    name: "4Cs Counselling Centre",
    text: "Youth initiatives that build healthy daily habits and emotional awareness, including Children's Day 2026 at Bal Vikas Kendra, Kothrud.",
  },
  {
    name: "Uday by HCLFoundation",
    text: "On-site preventive screening and wellness consultation camps for support staff at the HCLTech campus in Hinjewadi.",
  },
] as const;

export const guests: {
  name: string;
  role: string;
  event: string;
  eventHref: string;
  imageKey?: ReportImageKey;
  imageFit?: "cover" | "contain";
}[] = [
  {
    name: "Hon. Medha Kulkarni",
    role: "Member of Parliament, Rajya Sabha",
    event: "International Women's Day 2025, 9 March 2025, Pune",
    eventHref: "/events/womens-day-2025",
  },
  {
    name: "Hon. Aruna Farswani",
    role: "Former Principal Judge, Family Court Pune",
    event: "Manikarnika Award 2026, 22 March 2026, Nehru Memorial Hall",
    eventHref: "/events/manikarnika-award-2026",
  },
  {
    name: "Padma Shri Dr. Prakash and Dr. Mandakini Amte",
    role: "Social workers and wildlife conservationists",
    event: "Sahajeevan Gaurav Award 2026, 29 August 2026, MM Shankarrao Chavan Law College",
    eventHref: "/events/sahajeevan-gaurav-2026",
  },
  {
    name: "Hon. Madhukar Talwalkar",
    role: "Founder of Talwalkars Gym",
    event: "International Senior Citizen Day 2025, 21 August 2025, Pune",
    eventHref: "/events/senior-citizen-day-2025",
    imageKey: "guestTalwalkar",
    imageFit: "contain",
  },
];

export const impactStats = [
  {
    value: "10",
    label: "Health camps listed in the 2025-26 report",
    detail: "This count is the number of routine wellness camps named in the Impact Report 2025-26.",
  },
  {
    value: "670+",
    label: "Health check-ups across those camps",
    detail: "This figure is the sum of the check-up counts published for those 10 listed camps.",
  },
  {
    value: "8",
    label: "Spotlight events from Women's Day 2025 to Children's Day 2026",
    detail: "These are the dated spotlight events recorded from March 2025 through November 2026.",
  },
] as const;

export const impactSource = "Figures are taken from the Aarogya Sampada 360° Impact Report 2025-26.";
