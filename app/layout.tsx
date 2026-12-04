import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import { Toaster } from "sonner";
import { getWebsiteSettings } from "@/lib/firebase/firestore-server";
import "./globals.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getWebsiteSettings();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const logoIcon = settings.company.logoUrl || "/images/logo/mithuru-logo.jpg";

  return {
    metadataBase: new URL(siteUrl),
    icons: {
      icon: logoIcon,
      apple: logoIcon,
    },
    title: {
      default: settings.seo.siteTitle,
      template: `%s | ${settings.company.name}`,
    },
    description: settings.seo.metaDescription,
    keywords: settings.seo.keywords,
    openGraph: {
      title: settings.seo.siteTitle,
      description: settings.seo.metaDescription,
      type: "website",
      locale: "en_LK",
      siteName: settings.company.name,
      images: settings.seo.ogImage ? [{ url: settings.seo.ogImage }] : [],
    },
    alternates: {
      canonical: "/",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-ink-main antialiased">
        {children}
        <Toaster
          position="top-right"
          richColors
          toastOptions={{
            className: "font-sans",
          }}
        />
      </body>
    </html>
  );
}
