export const yogaSessions = [
  {
    title: "Happy Morning Session",
    detail: "Online Zoom session, Monday to Friday, 6:00 AM to 7:00 AM.",
    audience: "People who want a regular weekday movement practice from home.",
    imageKey: "yogaMorning" as const,
    imageFit: "contain" as const,
  },
  {
    title: "Sunday yoga at Blind School",
    detail:
      "Started on 29 November 2026, every Sunday at Blind School & Home for Blind, Koregaon Park, Pune.",
    audience: "Community members joining an in-person Sunday practice in Koregaon Park.",
    imageKey: "yogaBlindSchool" as const,
    imageFit: "cover" as const,
  },
] as const;

export const yogaIntro = {
  who: "Regular yoga is for people who want a consistent movement practice, including those joining from home and those attending the Sunday community session.",
};
