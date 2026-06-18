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

export default function Home() {
  return (
    <main className="bg-[#0a0a0a]">
      <Navbar />
      <Hero />
      <ClientLogos />
      <About />
      <Services />
      <Process />
      <WorldEvolving />
      <TechStack />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
