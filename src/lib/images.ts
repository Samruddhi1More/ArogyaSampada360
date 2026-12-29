export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  creditName?: string;
  creditUrl?: string;
  source: "report" | "unsplash" | "placeholder";
  fit?: "cover" | "contain";
};

const reportImages = {
  team: {
    src: "/report/team.jpg",
    alt: "Aarogya Sampada 360° team in white polo shirts",
    width: 1479,
    height: 980,
  },
  founder: {
    src: "/report/founder.png",
    alt: "Sanjay Shelar, Founder of Aarogya Sampada 360°",
    width: 288,
    height: 384,
    fit: "cover" as const,
  },
  womensDay2025: {
    src: "/report/womens-day-2025.jpg",
    alt: "Women's Day 2025 celebration with award recipients",
    width: 986,
    height: 653,
  },
  manikarnika2026: {
    src: "/report/manikarnika-2026.jpg",
    alt: "Manikarnika Award 2026 group on stage",
    width: 896,
    height: 593,
  },
  apl2026: {
    src: "/report/apl-2026.jpg",
    alt: "APL 2026 community cricket group",
    width: 896,
    height: 593,
  },
  yogaDay2026: {
    src: "/report/yoga-day-2026.jpg",
    alt: "International Yoga Day 2026 session in Pune",
    width: 800,
    height: 450,
  },
  yogaDayGroup: {
    src: "/report/yoga-day-group.jpg",
    alt: "Yoga Sangam session with Aarogya Sampada 360° facilitators",
    width: 960,
    height: 540,
  },
  seniors2025: {
    src: "/report/seniors-2025.jpg",
    alt: "Senior Citizen Day 2025 celebration collage",
    width: 358,
    height: 506,
    fit: "contain" as const,
  },
  seniors2026: {
    src: "/report/seniors-2026.jpg",
    alt: "Sahajeevan Gaurav Award 2026 with senior citizens",
    width: 800,
    height: 600,
  },
  children2025: {
    src: "/report/children-2025.jpg",
    alt: "Children's Day 2025 poster from Mahesh Vidyalaya Kothrud",
    width: 846,
    height: 1200,
    fit: "contain" as const,
  },
  children2026: {
    src: "/report/children-2026.jpg",
    alt: "Children's Day 2026 at Bal Vikas Kendra Kothrud",
    width: 768,
    height: 432,
  },
  yogaMorning: {
    src: "/report/yoga-morning.jpg",
    alt: "Happy Morning Session online yoga poster",
    width: 1013,
    height: 1266,
    fit: "contain" as const,
  },
  yogaBlindSchool: {
    src: "/report/yoga-blind-school.jpg",
    alt: "Sunday yoga session at Blind School Koregaon Park",
    width: 1200,
    height: 676,
  },
  campRuturang: {
    src: "/report/camp-ruturang.jpg",
    alt: "Health camp at Ruturang Society Pune",
    width: 800,
    height: 600,
  },
  campSanctuary: {
    src: "/report/camp-sanctuary.jpg",
    alt: "Health camp at Sanctuary Society Pimpri Chinchwad",
    width: 768,
    height: 576,
  },
  campDalvi: {
    src: "/report/camp-dalvi.jpg",
    alt: "Health camp at Dalvi Hospital Shivajinagar",
    width: 960,
    height: 540,
  },
  campPmc: {
    src: "/report/camp-pmc.jpg",
    alt: "Pune Municipal Corporation wellness camp infographic",
    width: 2829,
    height: 1415,
    fit: "contain" as const,
  },
  campKharadi: {
    src: "/report/camp-kharadi.jpg",
    alt: "Health camp in Kharadi Pune",
    width: 800,
    height: 600,
  },
  campBhawani: {
    src: "/report/camp-bhawani.jpg",
    alt: "Health camp in Bhawani Peth Pune",
    width: 800,
    height: 600,
  },
  campNashik: {
    src: "/report/camp-nashik.jpg",
    alt: "Health camp in Nashik",
    width: 728,
    height: 546,
  },
  campHcl: {
    src: "/report/camp-hcl.jpg",
    alt: "HCLTech Amberfort wellness camp with Uday by HCLFoundation",
    width: 1920,
    height: 1080,
    fit: "contain" as const,
  },
  campSukhwani: {
    src: "/report/camp-sukhwani.jpg",
    alt: "Health camp at Sukhwani Capital Pimpri Chinchwad",
    width: 800,
    height: 600,
  },
  campAlephata: {
    src: "/report/camp-alephata.jpg",
    alt: "Health camp at Shubham Tarangan Society Alephata",
    width: 800,
    height: 600,
  },
  guestTalwalkar: {
    src: "/report/guest-talwalkar.jpg",
    alt: "Senior Citizen Day 2025 group with Hon. Madhukar Talwalkar",
    width: 358,
    height: 506,
    fit: "contain" as const,
  },
} as const;

export type ReportImageKey = keyof typeof reportImages;

export function getReportImage(key: ReportImageKey): SiteImage {
  const image = reportImages[key];
  return { ...image, source: "report" };
}

export function getImageFit(image: SiteImage): "cover" | "contain" {
  return image.fit ?? "cover";
}
