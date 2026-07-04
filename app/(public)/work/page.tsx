import { getProjects } from "@/src/libs/getProjects";
import { getGeneralSettings } from "@/src/libs/getGeneralSettings";
import { getFooterServices } from "@/src/libs/getServices";
import { Navbar } from "@/src/components/layout/Navbar";
import { Footer } from "@/src/components/sections/Footer";
import { WhatsAppFloat } from "@/src/components/ui/WhatsAppFloat";
import WorkClient from "@/src/components/sections/WorkClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:       "Our Work — MK Digital",
  description: "Explore our portfolio of websites, SEO campaigns, e-commerce stores, and more.",
};

export default async function WorkPage() {
  const [projects, settings, footerServices] = await Promise.all([getProjects(), getGeneralSettings(), getFooterServices()]);

  const schema = {
    "@context":      "https://schema.org",
    "@type":         "ItemList",
    name:            "MK Digital Portfolio",
    description:     "Portfolio of web design, SEO, and digital marketing projects",
    numberOfItems:   projects.length,
    itemListElement: projects.map((p, i) => ({
      "@type":    "ListItem",
      position:   i + 1,
      name:       p.title,
      description: p.tagline,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar whatsapp={settings.whatsapp} />
      <WorkClient projects={projects} />
      <Footer
        phone={settings.phone} email={settings.email} address={settings.address}
        whatsapp={settings.whatsapp} instagram={settings.instagram}
        linkedin={settings.linkedin} facebook={settings.facebook}
        twitter={settings.twitter} youtube={settings.youtube}
        services={footerServices}
      />
      <WhatsAppFloat href={settings.whatsapp} />
    </>
  );
}
