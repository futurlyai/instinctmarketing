import { Navbar } from "@/components/layout/navbar";
import { Seo } from "@/components/layout/seo";
import { AgentsGrid } from "@/components/sections/agents-grid";
import { Contact } from "@/components/sections/contact";

export default function Agents() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Seo 
        title="Our Agents | Instinct Marketing" 
        description="Meet our autonomous digital workforce. AI agents designed to execute marketing protocols 24/7." 
      />
      <Navbar />
      <main className="pt-10">
        <div className="container px-6 mx-auto pt-16 pb-8 text-center">
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 text-white">
            AI <span className="text-primary">AGENTS</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The synthetic intelligence powering our growth engines.
          </p>
        </div>
        <AgentsGrid />
        <Contact />
      </main>
    </div>
  );
}