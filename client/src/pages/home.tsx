import { Navbar } from "@/components/layout/navbar";
import { Seo } from "@/components/layout/seo";
import { Hero } from "@/components/sections/hero";
import { WhyInstinct } from "@/components/sections/why-instinct";
import { ProvenSystems } from "@/components/sections/proven-systems";
import { Team } from "@/components/sections/team";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Seo 
        title="Instinct Marketing | We Don't Guess. We Generate Leads."
        description="Proven lead generation systems refined over decades—so growth isn't a gamble. From the early days of digital marketing to today's AI-powered future."
      />
      <Navbar />
      <main>
        <Hero />
        <WhyInstinct />
        <ProvenSystems />
        <Team />
        <Contact />
      </main>
    </div>
  );
}
