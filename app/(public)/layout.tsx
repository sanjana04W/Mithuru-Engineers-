import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import {
  getPublishedServices,
  getWebsiteSettings,
} from "@/lib/firebase/firestore-server";
import { resolveCompanyLogoUrl } from "@/lib/utils/logo";

export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, services] = await Promise.all([
    getWebsiteSettings(),
    getPublishedServices(),
  ]);
  const logoUrl = resolveCompanyLogoUrl(settings.company.logoUrl);

  return (
    <div className="flex min-h-screen flex-col bg-white text-ink-main">
      <Navbar settings={settings} logoUrl={logoUrl} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} logoUrl={logoUrl} services={services} />
      <FloatingWhatsApp
        whatsappInternational={settings.company.whatsappInternational}
      />
    </div>
  );
}
