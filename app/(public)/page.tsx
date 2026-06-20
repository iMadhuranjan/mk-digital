import React from "react";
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
import { getActiveTestimonials } from "@/src/libs/getTestimonials";
import { getActiveFAQs } from "@/src/libs/getFAQs";
import { getActiveServices } from "@/src/libs/getServices";
import { getActiveProcessSteps } from "@/src/libs/getProcess";
import { getAbout } from "@/src/libs/getAbout";
import { getTechStack } from "@/src/libs/getTechStack";
import { getActiveClientLogos } from "@/src/libs/getClientLogos";
import { getHero } from "@/src/libs/getHero";
import { getPageOrder } from "@/src/libs/getPageOrder";
import { WhatsAppFloat } from "@/src/components/ui/WhatsAppFloat";

export default async function Home() {
  const [testimonials, faqs, services, processSteps, about, techStack, clientLogos, hero, sectionOrder] =
    await Promise.all([
      getActiveTestimonials(),
      getActiveFAQs(),
      getActiveServices(),
      getActiveProcessSteps(),
      getAbout(),
      getTechStack(),
      getActiveClientLogos(),
      getHero(),
      getPageOrder(),
    ]);

  const SECTIONS: Record<string, React.ReactNode> = {
    hero:          <div id="hero"><Hero hero={hero} /></div>,
    clients:       <ClientLogos clients={clientLogos} />,
    about:         <div id="about"><About about={about} /></div>,
    services:      <div id="services"><Services services={services} /></div>,
    process:       <div id="process"><Process steps={processSteps} /></div>,
    world_evolving:<div id="worldevolving"><WorldEvolving /></div>,
    techstack:     <div id="techstack"><TechStack row1={techStack.row1} row2={techStack.row2} /></div>,
    testimonials:  <div id="testimonials"><Testimonials slides={testimonials} /></div>,
    faq:           <div id="faq"><FAQ faqs={faqs} /></div>,
    contact:       <div id="contact"><Contact /></div>,
  };

  return (
    <>
      <main className="bg-[#0a0a0a]">
        <Navbar />
        {sectionOrder.map((key) =>
          SECTIONS[key] ? <React.Fragment key={key}>{SECTIONS[key]}</React.Fragment> : null
        )}
        <Footer />
      </main>
      <WhatsAppFloat href={hero.whatsapp_link} />
    </>
  );
}
