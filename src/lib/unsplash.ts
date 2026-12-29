import "server-only";

import { cacheLife } from "next/cache";
import { getReportImage, type ReportImageKey, type SiteImage } from "@/lib/images";

export type { SiteImage };

export type ImageKey =
  | "hero"
  | "food"
  | "portrait"
  | "leaves"
  | "community"
  | "cricket"
  | "seniors"
  | "children"
  | "women"
  | "workshop"
  | "meditation"
  | "yoga";

const reportFallback: Partial<Record<ImageKey, ReportImageKey>> = {
  hero: "team",
  community: "team",
  cricket: "apl2026",
  seniors: "seniors2026",
  children: "children2026",
  women: "womensDay2025",
  yoga: "yogaDay2026",
  meditation: "yogaBlindSchool",
};

const photoMap: Record<ImageKey, { id: string; alt: string }> = {
  hero: {
    id: "tIdLmxa3Rt8",
    alt: "Person meditating on a rock overlooking a mountain valley",
  },
  food: {
    id: "IGfIGP5ONV0",
    alt: "Bowl of fresh vegetable salad",
  },
  portrait: {
    id: "1AhGNGKuhR0",
    alt: "Smiling woman in a wellness portrait",
  },
  leaves: {
    id: "uTdHg4_sZYo",
    alt: "Garden filled with green plants",
  },
  community: {
    id: "WXtsfJbIf90",
    alt: "Community gathering in a park",
  },
  cricket: {
    id: "oDs_AxeR5g4",
    alt: "Cricket ball on a sports field",
  },
  seniors: {
    id: "1SkHVkJV3Gk",
    alt: "Elderly couple smiling together",
  },
  children: {
    id: "FxzoAr9QBKw",
    alt: "Children learning and creating in a classroom",
  },
  women: {
    id: "VrW_EgqwOUo",
    alt: "Group of women standing together",
  },
  workshop: {
    id: "XH8chLuj02g",
    alt: "Facilitator speaking with a group in a workshop",
  },
  meditation: {
    id: "HS5CLnQbCOc",
    alt: "Woman sitting quietly and looking toward the mountains",
  },
  yoga: {
    id: "F2qh3yjz6Jk",
    alt: "Silhouette of a person practicing yoga",
  },
};

function placeholderImage(alt: string): SiteImage {
  return {
    src: "/placeholders/wellness.svg",
    alt,
    width: 1200,
    height: 800,
    source: "placeholder",
  };
}

async function fetchUnsplashPhoto(id: string, fallbackAlt: string): Promise<SiteImage> {
  "use cache";
  cacheLife("days");

  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) {
    return placeholderImage(fallbackAlt);
  }

  try {
    const response = await fetch(`https://api.unsplash.com/photos/${id}`, {
      headers: {
        Authorization: `Client-ID ${accessKey}`,
        "Accept-Version": "v1",
      },
    });

    if (!response.ok) {
      return placeholderImage(fallbackAlt);
    }

    const photo = (await response.json()) as {
      alt_description?: string | null;
      urls?: { regular?: string };
      user?: { name?: string; links?: { html?: string } };
      width?: number;
      height?: number;
    };

    if (!photo.urls?.regular) {
      return placeholderImage(fallbackAlt);
    }

    const photographer = photo.user?.name ?? "Unsplash photographer";
    const profile = photo.user?.links?.html
      ? `${photo.user.links.html}?utm_source=arogya_sampada_360&utm_medium=referral`
      : "https://unsplash.com/?utm_source=arogya_sampada_360&utm_medium=referral";

    return {
      src: photo.urls.regular,
      alt: photo.alt_description || fallbackAlt,
      width: photo.width ?? 1200,
      height: photo.height ?? 800,
      creditName: photographer,
      creditUrl: profile,
      source: "unsplash",
    };
  } catch {
    return placeholderImage(fallbackAlt);
  }
}

export async function getImage(key: ImageKey): Promise<SiteImage> {
  const reportKey = reportFallback[key];
  if (reportKey) {
    return getReportImage(reportKey);
  }
  const photo = photoMap[key];
  return fetchUnsplashPhoto(photo.id, photo.alt);
}

export async function getImages(keys: ImageKey[]): Promise<Record<ImageKey, SiteImage>> {
  const unique = [...new Set(keys)];
  const entries = await Promise.all(
    unique.map(async (key) => [key, await getImage(key)] as const),
  );

  return Object.fromEntries(entries) as Record<ImageKey, SiteImage>;
}
