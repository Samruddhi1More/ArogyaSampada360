export const site = {
  name: "Arogya Sampada 360°",
  shortName: "Arogya Sampada",
  motto: "To be FIT is a new RICH...!",
  mottoPlain: "To be FIT is a new RICH",
  supportingLine: "Healthier Choices. Happier You.",
  communityLine: "Healthier Community. A Stronger Tomorrow.",
  description:
    "Arogya Sampada 360° is a Pune-based registered trust and wellness community focused on health coaching, weight management, women's empowerment, and community events.",
  location: "Pune, Maharashtra",
  instagramHandle: "@aarogyasampada360",
  instagramUrl: "https://www.instagram.com/aarogyasampada360/",
  youtubeName: "Aarogya Sampada 360",
  youtubeUrl: "https://www.youtube.com/results?search_query=Aarogya+Sampada+360",
  disclaimer:
    "Arogya Sampada 360° offers education, motivation, and community support for healthier habits. This website is not a substitute for medical advice, diagnosis, or treatment. Speak with a qualified health professional for personal medical concerns.",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/events", label: "Events" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerLinks = [
  { href: "/programs", label: "Programs" },
  { href: "/events", label: "Events" },
  { href: "/resources", label: "Resources" },
  { href: "/impact", label: "Impact" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
] as const;

export const interestOptions = [
  "Weight & Metabolic Health",
  "Health Coach Training",
  "Events",
  "Women's Health Planner",
  "Volunteer",
  "Partnership",
  "General inquiry",
] as const;

export type InterestOption = (typeof interestOptions)[number];
