import { revalidatePath } from "next/cache";

export function revalidatePublicPages(extraPaths: string[] = []) {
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
