export const programs = [
  {
    slug: "regular-yoga",
    href: "/programs/regular-yoga",
    title: "Regular Yoga Sessions",
    summary:
      "Weekday online Happy Morning Session from 6:00 AM to 7:00 AM, and Sunday yoga at Blind School & Home for Blind, Koregaon Park.",
    audience: "People who want a consistent movement practice, including community sessions.",
    format: "Online on weekdays, and in person on Sundays at Blind School, Koregaon Park.",
    whoShouldJoin: "Anyone looking for a regular yoga habit, including community participants.",
    interest: "Regular Yoga",
    imageKey: "yogaBlindSchool" as const,
  },
  {
    slug: "wellness-camps",
    href: "/programs/wellness-camps",
    title: "Routine Wellness Camps",
    summary:
      "Health and check-up camps across Pune, Pimpri Chinchwad, Nashik, and partner campuses.",
    audience: "Communities, societies, senior citizens, and workplaces seeking preventive screenings.",
    format: "On-site camps with health check-ups, and partner work such as PMC vaccination and ABHA registration where listed.",
    whoShouldJoin: "Societies, neighbourhood groups, senior citizens, and workplaces that want a preventive camp.",
    interest: "Wellness Camps",
    imageKey: "campRuturang" as const,
  },
] as const;

export type Program = (typeof programs)[number];
