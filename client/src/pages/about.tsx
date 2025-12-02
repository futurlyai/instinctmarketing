import { Navbar } from "@/components/layout/navbar";
import { Team } from "@/components/sections/team";
import { Vision } from "@/components/sections/vision";
import { Contact } from "@/components/sections/contact";

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main className="pt-10">
        <div className="container px-6 mx-auto pt-16 pb-8 text-center">
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 text-white">
            ABOUT <span className="text-primary">US</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We are the bridge between human expertise and artificial intelligence.
          </p>
        </div>
        <Team />
        <Vision />
        <Contact />
      </main>
    </div>
  );
}