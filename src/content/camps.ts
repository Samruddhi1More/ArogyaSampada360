import type { ReportImageKey } from "@/lib/images";

export type HealthCamp = {
  dateLabel: string;
  sortDate: string;
  place: string;
  checkups: string;
  partner?: string;
  context: string;
  imageKey?: ReportImageKey;
  imageFit?: "cover" | "contain";
};

export const campIntro = {
  what: "Our wellness camps bring basic health check-ups to the places where people live and work. Some camps also include partner services such as vaccination and ABHA registration with Pune Municipal Corporation.",
};

export const campAudiences = [
  { title: "Housing societies", text: "Check-up camps held inside residential societies for their residents." },
  { title: "Neighbourhoods", text: "Community camps in local areas across Pune and beyond." },
  { title: "Senior citizens", text: "Check-up camps for senior citizens, including work with Vridhhamitra Plus." },
  { title: "Workplaces", text: "On-site preventive screening and wellness consultation at workplaces." },
] as const;

export const campRequestSteps = [
  { title: "Get in touch", text: "Reach us through the contact form, phone, or Instagram." },
  { title: "Share your details", text: "Tell us about your group and where you would like the camp." },
  { title: "Hear back from us", text: "The trust confirms whether a camp can be arranged." },
] as const;

export const camps: HealthCamp[] = [
  {
    dateLabel: "1 June 2025",
    sortDate: "2025-06-01",
    place: "Ruturang Society, Pune",
    checkups: "50+",
    context: "A society health camp bringing check-ups to residents in Pune.",
    imageKey: "campRuturang",
  },
  {
    dateLabel: "22 June 2025",
    sortDate: "2025-06-22",
    place: "Sanctuary Society, Pimpri Chinchwad, Pune",
    checkups: "100+",
    context: "A society health camp for residents in Pimpri Chinchwad.",
    imageKey: "campSanctuary",
  },
  {
    dateLabel: "23 May 2026",
    sortDate: "2026-05-23",
    place: "Dalvi Hospital, Shivajinagar, Pune",
    checkups: "50+",
    partner: "Vridhhamitra Plus",
    context: "A senior-citizen check-up camp at Dalvi Hospital with Vridhhamitra Plus.",
    imageKey: "campDalvi",
  },
  {
    dateLabel: "6 June 2026",
    sortDate: "2026-06-06",
    place: "Hari Ganga Society, Yerwada, Pune",
    checkups: "50+",
    partner: "Pune Municipal Corporation",
    context:
      "A neighbourhood camp with Pune Municipal Corporation, including free HPV vaccination for adolescent girls and ABHA health card registration.",
    imageKey: "campPmc",
    imageFit: "contain",
  },
  {
    dateLabel: "23 August 2026",
    sortDate: "2026-08-23",
    place: "Kharadi, Pune",
    checkups: "70+",
    partner: "Padmashali Yuvajan Sangam",
    context: "A community camp in Kharadi with Padmashali Yuvajan Sangam.",
    imageKey: "campKharadi",
  },
  {
    dateLabel: "23 August 2026",
    sortDate: "2026-08-23",
    place: "Bhawani Peth, Pune",
    checkups: "70+",
    partner: "Padmashali Yuvajan Sangam",
    context: "A community camp in Bhawani Peth with Padmashali Yuvajan Sangam.",
    imageKey: "campBhawani",
  },
  {
    dateLabel: "17 September 2026",
    sortDate: "2026-09-17",
    place: "HCLTech Amberfort, Hinjewadi Phase 1",
    checkups: "70+",
    partner: "Uday by HCLFoundation",
    context:
      "An on-site preventive screening and wellness consultation camp for support staff at the HCLTech campus.",
    imageKey: "campHcl",
    imageFit: "contain",
  },
  {
    dateLabel: "20 September 2026",
    sortDate: "2026-09-20",
    place: "Nashik",
    checkups: "70+",
    context: "A community health camp taking check-ups to families in Nashik.",
    imageKey: "campNashik",
  },
  {
    dateLabel: "27 September 2026",
    sortDate: "2026-09-27",
    place: "Sukhwani Capital, Pimpri Chinchwad, Pune",
    checkups: "70+",
    context: "A health check-up camp held at Sukhwani Capital in Pimpri Chinchwad.",
    imageKey: "campSukhwani",
  },
  {
    dateLabel: "29 November 2026",
    sortDate: "2026-11-29",
    place: "Shubham Tarangan Society, Alephata, Pune",
    checkups: "70+",
    context: "A society health camp bringing check-ups to residents in Alephata.",
    imageKey: "campAlephata",
  },
];
