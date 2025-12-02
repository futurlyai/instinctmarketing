import { Navbar } from "@/components/layout/navbar";
import { Seo } from "@/components/layout/seo";
import { Hero } from "@/components/sections/hero";
import { Recognition } from "@/components/sections/recognition";
import { Power } from "@/components/sections/power";
import { Services } from "@/components/sections/services";
import { Vision } from "@/components/sections/vision";
import { Journey } from "@/components/sections/journey";
import { Testimonials } from "@/components/sections/testimonials";
import { Team } from "@/components/sections/team";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Seo />
      <Navbar />
      <main>
        <Hero />
        <Recognition />
        <Power />
        <Services />
        <Journey />
        <Testimonials />
        <Contact />
      </main>
    </div>
  );
}