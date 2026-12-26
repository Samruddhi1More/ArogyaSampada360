export const programs = [
  {
    slug: "weight-metabolic-health",
    href: "/programs/weight-metabolic-health",
    title: "Weight & Metabolic Health",
    summary:
      "Education, motivation, and community support for sustainable weight management, with a focus on gut health, liver health, and insulin sensitivity.",
    audience:
      "People seeking sustainable weight management and metabolic-health support.",
    interest: "Weight & Metabolic Health",
    imageKey: "food" as const,
  },
  {
    slug: "health-coach-training",
    href: "/programs/health-coach-training",
    title: "Health Coach Training",
    summary:
      "Multi-day training workshops in Pune to mentor and certify new health coaches.",
    audience: "People who want to learn to guide others toward healthier habits.",
    interest: "Health Coach Training",
    imageKey: "workshop" as const,
  },
] as const;

export type Program = (typeof programs)[number];
