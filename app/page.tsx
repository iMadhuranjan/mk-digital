import { Navbar } from "@/src/components/layout/Navbar";
import { Hero } from "@/src/components/sections/Hero";
import { ClientLogos } from "@/src/components/sections/ClientLogos";
import { Services } from "@/src/components/sections/Services";
import { About } from "@/src/components/sections/About";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a]">
      <Navbar />
      <Hero />
      <ClientLogos />
      <About />
      <Services />

    </main>
  );
}
