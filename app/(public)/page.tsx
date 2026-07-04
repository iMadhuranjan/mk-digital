import { Navbar } from "@/src/components/layout/Navbar";
import { Hero } from "@/src/components/sections/Hero";
import { ClientLogos } from "@/src/components/sections/ClientLogos";
import { About } from "@/src/components/sections/About";
import { Services } from "@/src/components/sections/Services";
import { Process } from "@/src/components/sections/Process";
import { WorldEvolving } from "@/src/components/sections/WorldEvolving";
import { TechStack } from "@/src/components/sections/TechStack";
import { Testimonials } from "@/src/components/sections/Testimonials";
import { FAQ } from "@/src/components/sections/FAQ";
import { Contact } from "@/src/components/sections/Contact";
import { Footer } from "@/src/components/sections/Footer";
import { WhatsAppFloat } from "@/src/components/ui/WhatsAppFloat";
import { getActiveTestimonials } from "@/src/libs/getTestimonials";
import { getActiveFAQs } from "@/src/libs/getFAQs";
import { getActiveServices, getFooterServices } from "@/src/libs/getServices";
import { getActiveProcessSteps } from "@/src/libs/getProcess";
import { getAbout } from "@/src/libs/getAbout";
import { getTechStack } from "@/src/libs/getTechStack";
import { getActiveClientLogos } from "@/src/libs/getClientLogos";
import { getHero } from "@/src/libs/getHero";
import { getGeneralSettings } from "@/src/libs/getGeneralSettings";
import { getProjects } from "@/src/libs/getProjects";
import { WorkSection } from "@/src/components/sections/WorkSection";

export default async function Home() {
  const [testimonials, faqs, services, processSteps, about, techStack, clientLogos, hero, settings, allProjects, footerServices] =
    await Promise.all([
      getActiveTestimonials(),
      getActiveFAQs(),
      getActiveServices(),
      getActiveProcessSteps(),
      getAbout(),
      getTechStack(),
      getActiveClientLogos(),
      getHero(),
      getGeneralSettings(),
      getProjects(),
      getFooterServices(),
    ]);

  const featuredProjects = allProjects.filter((p) => p.is_featured).slice(0, 3);

  return (
    <main className="bg-[#0a0a0a]">
      <Navbar whatsapp={settings.whatsapp} />
      <div id="hero"><Hero hero={hero} whatsapp={settings.whatsapp} /></div>
      <ClientLogos clients={clientLogos} />
      <div id="about"><About about={about} /></div>
      <div id="services"><Services services={services} /></div>
      <div id="work"><WorkSection projects={featuredProjects} /></div>
      <div id="process"><Process steps={processSteps} /></div>
      <div id="worldevolving"><WorldEvolving /></div>
      <div id="techstack"><TechStack row1={techStack.row1} row2={techStack.row2} /></div>
      <div id="testimonials"><Testimonials slides={testimonials} /></div>
      <div id="faq"><FAQ faqs={faqs} /></div>
      <div id="contact"><Contact /></div>
      <Footer
        phone={settings.phone}
        email={settings.email}
        address={settings.address}
        whatsapp={settings.whatsapp}
        instagram={settings.instagram}
        linkedin={settings.linkedin}
        facebook={settings.facebook}
        twitter={settings.twitter}
        youtube={settings.youtube}
        services={footerServices}
      />
      <WhatsAppFloat href={settings.whatsapp || hero.whatsapp_link} />
    </main>
  );
}
