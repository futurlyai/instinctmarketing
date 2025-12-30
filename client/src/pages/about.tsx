import { Navbar } from "@/components/layout/navbar";
import { Seo } from "@/components/layout/seo";
import { Team } from "@/components/sections/team";
import { Contact } from "@/components/sections/contact";

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Seo title="About Us | Instinct Marketing" description="Meet the team bridging human expertise and artificial intelligence." />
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
        <Contact />
      </main>
    </div>
  );
}