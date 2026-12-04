import { revalidatePath, revalidateTag } from "next/cache";

export const CACHE_TAGS = [
  "public-data",
  "website-settings",
  "products",
  "services",
  "gallery",
  "journey",
] as const;

export function revalidatePublicPages(extraPaths: string[] = []) {
  for (const tag of CACHE_TAGS) {
    try {
      revalidateTag(tag);
    } catch {
      // Ignore revalidation errors outside request context (e.g., CLI scripts)
    }
  }

  try {
    revalidatePath("/", "layout");
    revalidatePath("/admin", "layout");
  } catch {
    // Ignore revalidation errors outside request context
  }

  const basePaths = [
    "/",
    "/about",
    "/products",
    "/services",
    "/gallery",
    "/contact",
    "/quote",
    "/sitemap.xml",
  ];

  for (const path of [...basePaths, ...extraPaths]) {
    try {
      revalidatePath(path);
    } catch {
      // Ignore revalidation errors outside request context (e.g., CLI scripts)
    }
  }
}
