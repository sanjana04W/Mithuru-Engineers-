import fs from "fs";
import path from "path";

const CANDIDATE_LOGO_FILES = [
  "mithuru-logo.png",
  "mithuru-logo.jpg",
  "mithuru-logo.jpeg",
  "mithuru-logo.webp",
  "mithuru-logo.svg",
  "logo.png",
  "logo.jpg",
  "logo.webp",
  "logo.svg",
];

/**
 * Checks if the official Mithuru Engineers logo file has been placed in public/images/logo/
 * or configured via CMS settings. Prevents 404 requests when no file is present yet.
 */
export function resolveCompanyLogoUrl(cmsLogoUrl?: string): string | null {
  if (cmsLogoUrl && cmsLogoUrl.trim().length > 0) {
    return cmsLogoUrl.trim();
  }

  const logoDir = path.join(process.cwd(), "public", "images", "logo");
  for (const filename of CANDIDATE_LOGO_FILES) {
    if (fs.existsSync(path.join(logoDir, filename))) {
      return `/images/logo/${filename}`;
    }
  }

  return null;
}
