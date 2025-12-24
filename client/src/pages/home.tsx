import { Navbar } from "@/components/layout/navbar";
import { Seo } from "@/components/layout/seo";
import { Hero } from "@/components/sections/hero";
import { TheShift } from "@/components/sections/the-shift";
import { AiPositioning } from "@/components/sections/ai-positioning";
import { Experience } from "@/components/sections/experience";
import { DesignedToConvert } from "@/components/sections/designed-to-convert";
import { LongTermSuccess } from "@/components/sections/long-term-success";
import { Team } from "@/components/sections/team";
import { Danger } from "@/components/sections/danger";
import { FinalClose } from "@/components/sections/final-close";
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
        <TheShift />
        <AiPositioning />
        <Experience />
        <DesignedToConvert />
        <LongTermSuccess />
        <Team />
        <Danger />
        <FinalClose />
        <Contact />
      </main>
    </div>
  );
}
