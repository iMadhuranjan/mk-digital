import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getServicePage } from "@/src/libs/getServicePage";
import { getGeneralSettings } from "@/src/libs/getGeneralSettings";
import { getFooterServices } from "@/src/libs/getServices";
import { getHero } from "@/src/libs/getHero";
import { Navbar } from "@/src/components/layout/Navbar";
import { Footer } from "@/src/components/sections/Footer";
import { ChatWidget } from "@/src/components/ui/ChatWidget";
import { ServicePageClient } from "@/src/components/sections/ServicePageClient";

// Every data fetcher this page uses (getServicePage, getGeneralSettings,
// getHero, getFooterServices) calls noStore() — content is always fetched
// fresh per request. Forcing dynamic here avoids Next trying to statically
// optimize this route via generateStaticParams-style inference, which is
// fragile in this project's Docker build (the build stage has no DB access,
// since .env.production is only supplied at container runtime) and can
// misclassify the route as static, causing a DYNAMIC_SERVER_USAGE error at
// actual request time.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = await getServicePage(slug);
  if (!page) return {};
  return {
    title:       page.meta_title       || page.hero_heading,
    description: page.meta_description || page.hero_subtext,
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [page, settings, hero, footerServices] = await Promise.all([
    getServicePage(slug),
    getGeneralSettings(),
    getHero(),
    getFooterServices(),
  ]);
  if (!page) notFound();

  return (
    <main className="bg-[#0a0a0a]">
      <Navbar whatsapp={settings.whatsapp} />
      <ServicePageClient page={page} settings={settings} stats={hero.stats} />
      <Footer
        phone={settings.phone} email={settings.email} address={settings.address}
        whatsapp={settings.whatsapp} instagram={settings.instagram}
        linkedin={settings.linkedin} facebook={settings.facebook}
        twitter={settings.twitter} youtube={settings.youtube}
        services={footerServices}
      />
      <ChatWidget whatsapp={settings.whatsapp} />
    </main>
  );
}
