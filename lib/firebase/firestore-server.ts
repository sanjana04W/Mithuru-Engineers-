import { cache } from "react";
import { unstable_cache } from "next/cache";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { DEFAULT_WEBSITE_SETTINGS } from "@/lib/constants/defaults";
import { DEFAULT_JOURNEY_MILESTONES } from "@/lib/constants/default-journey";
import { DEFAULT_SERVICES } from "@/lib/constants/default-services";
import { LOCAL_GALLERY_ITEMS } from "@/lib/constants/local-gallery";
import type {
  GalleryItem,
  Inquiry,
  JourneyMilestone,
  Product,
  Quotation,
  ServiceItem,
  WebsiteSettings,
} from "@/types";

const PUBLIC_CACHE_TTL_SECONDS = 60;

function serializeDoc<T>(id: string, data: Record<string, unknown>): T {
  const result: Record<string, unknown> = { id };
  for (const [key, value] of Object.entries(data)) {
    if (
      value &&
      typeof value === "object" &&
      "toDate" in value &&
      typeof (value as { toDate: () => Date }).toDate === "function"
    ) {
      result[key] = (value as { toDate: () => Date }).toDate().toISOString();
    } else {
      result[key] = value;
    }
  }
  return result as T;
}

export function mergeWebsiteSettings(
  base: WebsiteSettings,
  incoming?: Partial<WebsiteSettings> | null
): WebsiteSettings {
  const data = incoming ?? {};
  return {
    company: {
      ...base.company,
      ...(data.company ?? {}),
      phones:
        data.company?.phones && data.company.phones.length > 0
          ? data.company.phones
          : base.company.phones,
    },
    homepage: {
      ...base.homepage,
      ...(data.homepage ?? {}),
      aboutHighlights:
        data.homepage?.aboutHighlights ?? base.homepage.aboutHighlights,
      whyChoosePoints:
        data.homepage?.whyChoosePoints ?? base.homepage.whyChoosePoints,
    },
    aboutPage: {
      ...base.aboutPage,
      ...(data.aboutPage ?? {}),
      storyHighlights:
        data.aboutPage?.storyHighlights ?? base.aboutPage.storyHighlights,
      storyImages: data.aboutPage?.storyImages ?? base.aboutPage.storyImages,
      coreValues: data.aboutPage?.coreValues ?? base.aboutPage.coreValues,
      historyTimeline:
        data.aboutPage?.historyTimeline ?? base.aboutPage.historyTimeline,
      teamMembers: data.aboutPage?.teamMembers ?? base.aboutPage.teamMembers,
      manufacturingCapabilities:
        data.aboutPage?.manufacturingCapabilities ??
        base.aboutPage.manufacturingCapabilities,
      whyChoosePoints:
        data.aboutPage?.whyChoosePoints ?? base.aboutPage.whyChoosePoints,
    },
    servicesPage: {
      ...base.servicesPage,
      ...(data.servicesPage ?? {}),
      repairHighlights:
        data.servicesPage?.repairHighlights ?? base.servicesPage.repairHighlights,
      repairImages:
        data.servicesPage?.repairImages ?? base.servicesPage.repairImages,
      hydraulicItems:
        data.servicesPage?.hydraulicItems ?? base.servicesPage.hydraulicItems,
      hydraulicImages:
        data.servicesPage?.hydraulicImages ?? base.servicesPage.hydraulicImages,
      capabilities:
        data.servicesPage?.capabilities ?? base.servicesPage.capabilities,
      whyChoosePoints:
        data.servicesPage?.whyChoosePoints ??
        base.servicesPage.whyChoosePoints,
      processSteps:
        data.servicesPage?.processSteps ?? base.servicesPage.processSteps,
    },
    productsPage: {
      ...base.productsPage,
      ...(data.productsPage ?? {}),
    },
    galleryPage: {
      ...base.galleryPage,
      ...(data.galleryPage ?? {}),
    },
    contactPage: {
      ...base.contactPage,
      ...(data.contactPage ?? {}),
    },
    quotePage: {
      ...base.quotePage,
      ...(data.quotePage ?? {}),
    },
    footer: {
      ...base.footer,
      ...(data.footer ?? {}),
    },
    seo: {
      ...base.seo,
      ...(data.seo ?? {}),
      keywords: data.seo?.keywords ?? base.seo.keywords,
    },
    updatedAt:
      typeof data.updatedAt === "string" ? data.updatedAt : base.updatedAt,
  };
}

const getCachedWebsiteSettings = unstable_cache(
  async (): Promise<WebsiteSettings> => {
    if (!isFirebaseAdminConfigured()) {
      return DEFAULT_WEBSITE_SETTINGS;
    }

    try {
      const db = getAdminDb();
      if (!db) return DEFAULT_WEBSITE_SETTINGS;

      const snap = await db.collection("websiteSettings").doc("main").get();
      if (!snap.exists) {
        return DEFAULT_WEBSITE_SETTINGS;
      }

      const data = snap.data() as Partial<WebsiteSettings>;
      return mergeWebsiteSettings(DEFAULT_WEBSITE_SETTINGS, data);
    } catch {
      return DEFAULT_WEBSITE_SETTINGS;
    }
  },
  ["website-settings-main"],
  {
    revalidate: PUBLIC_CACHE_TTL_SECONDS,
    tags: ["website-settings", "public-data"],
  }
);

export const getWebsiteSettings = cache(async (): Promise<WebsiteSettings> => {
  return getCachedWebsiteSettings();
});

const getCachedActiveProducts = unstable_cache(
  async (): Promise<Product[]> => {
    if (!isFirebaseAdminConfigured()) return [];

    try {
      const db = getAdminDb();
      if (!db) return [];

      const snapshot = await db
        .collection("products")
        .where("status", "==", "Active")
        .get();

      const items = snapshot.docs.map((doc) =>
        serializeDoc<Product>(doc.id, doc.data())
      );
      items.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
      return items;
    } catch {
      return [];
    }
  },
  ["published-products"],
  {
    revalidate: PUBLIC_CACHE_TTL_SECONDS,
    tags: ["products", "public-data"],
  }
);

const getAllActiveProductsDeduped = cache(async (): Promise<Product[]> => {
  return getCachedActiveProducts();
});

export async function getPublishedProducts(options?: {
  featuredOnly?: boolean;
  category?: string;
  limit?: number;
}): Promise<Product[]> {
  let items = await getAllActiveProductsDeduped();

  if (options?.featuredOnly) {
    items = items.filter((p) => p.featured);
  }
  if (options?.category && options.category !== "All") {
    items = items.filter((p) => p.category === options.category);
  }
  if (options?.limit && options.limit > 0) {
    items = items.slice(0, options.limit);
  }

  return items;
}

export const getProductBySlug = cache(
  async (slug: string): Promise<Product | null> => {
    const all = await getAllActiveProductsDeduped();
    const fromActiveList = all.find((p) => p.slug === slug);
    if (fromActiveList) return fromActiveList;

    if (!isFirebaseAdminConfigured()) return null;

    try {
      const db = getAdminDb();
      if (!db) return null;

      const snapshot = await db
        .collection("products")
        .where("slug", "==", slug)
        .where("status", "==", "Active")
        .limit(1)
        .get();

      if (snapshot.empty) return null;
      const doc = snapshot.docs[0]!;
      return serializeDoc<Product>(doc.id, doc.data());
    } catch {
      return null;
    }
  }
);

export async function getRelatedProducts(
  currentProductId: string,
  category: string,
  limit = 3
): Promise<Product[]> {
  const all = await getAllActiveProductsDeduped();
  const sameCategory = all.filter(
    (p) => p.id !== currentProductId && p.category === category
  );
  const others = all.filter(
    (p) => p.id !== currentProductId && p.category !== category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

const getCachedPublishedServices = unstable_cache(
  async (): Promise<ServiceItem[]> => {
    if (!isFirebaseAdminConfigured()) return DEFAULT_SERVICES;

    try {
      const db = getAdminDb();
      if (!db) return DEFAULT_SERVICES;

      const anyDoc = await db.collection("services").limit(1).get();
      if (anyDoc.empty) {
        return DEFAULT_SERVICES;
      }

      const snapshot = await db
        .collection("services")
        .where("status", "==", "Active")
        .get();

      const items = snapshot.docs.map((doc) =>
        serializeDoc<ServiceItem>(doc.id, doc.data())
      );
      items.sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
      return items;
    } catch {
      return DEFAULT_SERVICES;
    }
  },
  ["published-services"],
  {
    revalidate: PUBLIC_CACHE_TTL_SECONDS,
    tags: ["services", "public-data"],
  }
);

export const getPublishedServices = cache(async (): Promise<ServiceItem[]> => {
  return getCachedPublishedServices();
});

const getCachedPublishedGallery = unstable_cache(
  async (): Promise<GalleryItem[]> => {
    if (!isFirebaseAdminConfigured()) return LOCAL_GALLERY_ITEMS;

    try {
      const db = getAdminDb();
      if (!db) return LOCAL_GALLERY_ITEMS;

      const anyDoc = await db.collection("gallery").limit(1).get();
      if (anyDoc.empty) {
        return LOCAL_GALLERY_ITEMS;
      }

      const snapshot = await db
        .collection("gallery")
        .where("status", "==", "Active")
        .get();

      const items = snapshot.docs.map((doc) =>
        serializeDoc<GalleryItem>(doc.id, doc.data())
      );
      items.sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
      return items;
    } catch {
      return LOCAL_GALLERY_ITEMS;
    }
  },
  ["published-gallery"],
  {
    revalidate: PUBLIC_CACHE_TTL_SECONDS,
    tags: ["gallery", "public-data"],
  }
);

const getAllPublishedGalleryDeduped = cache(async (): Promise<GalleryItem[]> => {
  return getCachedPublishedGallery();
});

export async function getPublishedGallery(limit?: number): Promise<GalleryItem[]> {
  const items = await getAllPublishedGalleryDeduped();
  if (limit && limit > 0) {
    return items.slice(0, limit);
  }
  return items;
}

const getCachedPublishedJourney = unstable_cache(
  async (): Promise<JourneyMilestone[]> => {
    if (!isFirebaseAdminConfigured()) return DEFAULT_JOURNEY_MILESTONES;

    try {
      const db = getAdminDb();
      if (!db) return DEFAULT_JOURNEY_MILESTONES;

      const anyDoc = await db.collection("journey").limit(1).get();
      if (anyDoc.empty) {
        return DEFAULT_JOURNEY_MILESTONES;
      }

      const snapshot = await db
        .collection("journey")
        .where("status", "==", "Active")
        .get();

      const items = snapshot.docs.map((doc) =>
        serializeDoc<JourneyMilestone>(doc.id, doc.data())
      );
      items.sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
      return items;
    } catch {
      return DEFAULT_JOURNEY_MILESTONES;
    }
  },
  ["published-journey"],
  {
    revalidate: PUBLIC_CACHE_TTL_SECONDS,
    tags: ["journey", "public-data"],
  }
);

export const getPublishedJourneyMilestones = cache(
  async (): Promise<JourneyMilestone[]> => {
    return getCachedPublishedJourney();
  }
);

export async function getAllCollectionItems<T>(
  collectionName:
    | "products"
    | "services"
    | "gallery"
    | "journey"
    | "inquiries"
    | "quotations"
): Promise<T[]> {
  const db = getAdminDb();
  if (!db) return [];

  const snapshot = await db.collection(collectionName).get();
  const items = snapshot.docs.map((doc) => serializeDoc<T>(doc.id, doc.data()));
  return items;
}

export function sortByCreatedDesc<T extends { createdAt?: string }>(items: T[]): T[] {
  return [...items].sort((a, b) =>
    (b.createdAt || "").localeCompare(a.createdAt || "")
  );
}

export function sortByOrderAsc<T extends { displayOrder?: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
}

export type { Inquiry, Quotation };
