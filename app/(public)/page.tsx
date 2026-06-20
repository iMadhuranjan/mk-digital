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

export default async function Home() {
  const [testimonials, faqs, services, processSteps, about] = await Promise.all([
    getActiveTestimonials(),
    getActiveFAQs(),
    getActiveServices(),
    getActiveProcessSteps(),
    getAbout(),
  ]);

  return (
    <main className="bg-[#0a0a0a]">
      <Navbar />
      <div id="hero"><Hero /></div>
      <ClientLogos />
      <div id="about"><About about={about} /></div>
      <div id="services"><Services services={services} /></div>
      <div id="process"><Process steps={processSteps} /></div>
      <div id="worldevolving"><WorldEvolving /></div>
      <div id="techstack"><TechStack /></div>
      <div id="testimonials"><Testimonials slides={testimonials} /></div>
      <div id="faq"><FAQ faqs={faqs} /></div>
      <div id="contact"><Contact /></div>
      <Footer />
    </main>
  );
}
