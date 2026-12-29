export const site = {
  name: "Aarogya Sampada 360°",
  shortName: "Aarogya Sampada",
  motto: "To be FIT is a new RICH...!",
  mottoPlain: "To be FIT is a new RICH",
  supportingLine: "Prevention before the crisis.",
  communityLine: "Healthier Community. A Stronger Tomorrow.",
  description:
    "Aarogya Sampada 360° is a Pune-based registered trust that builds everyday health awareness so individuals and families can stay healthy long before a crisis begins.",
  location: "Pune, Maharashtra",
  address: "C-7 Mantri Manor, Koregaon Park Lane No. 5, Pune 411001, Maharashtra",
  phones: ["8806307070", "7756892775"],
  emails: ["team@aarogyasampada360.com", "sanjay@aarogyasampada360.com"],
  website: "https://www.aarogyasampada360.com",
  registration: "3991/2026",
  ngoDarpan: "MH/2026/1111929",
  instagramHandle: "@aarogyasampada360",
  instagramUrl: "https://www.instagram.com/aarogyasampada360/",
  youtubeName: "Aarogya Sampada 360°",
  youtubeUrl: "https://www.youtube.com/results?search_query=Aarogya+Sampada+360",
  youtubeLabel: "Watch on YouTube",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=C-7+Mantri+Manor+Koregaon+Park+Lane+No.+5+Pune+411001",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=C-7%20Mantri%20Manor%2C%20Koregaon%20Park%20Lane%20No.%205%2C%20Pune%20411001&output=embed",
  marathiName: "आरोग्य संपदा ३६०°",
  tagline: "Health · Harmony · Empowerment",
  disclaimer:
    "Aarogya Sampada 360° builds awareness, habits, and community support. This website is not a substitute for medical advice, diagnosis, or treatment. The trust does not step into clinical or emergency care. Speak with a qualified health professional for personal medical concerns.",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/events", label: "Events" },
  { href: "/impact", label: "Impact" },
  { href: "/resources", label: "Resources" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerLinks = [
  { href: "/about", label: "About" },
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
  "Regular Yoga",
  "Wellness Camps",
  "Events",
  "Partnership",
  "Volunteer",
  "General inquiry",
  "Other",
] as const;

export type InterestOption = (typeof interestOptions)[number];
