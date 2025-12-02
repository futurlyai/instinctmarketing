import { Navbar } from "@/components/layout/navbar";
import { Seo } from "@/components/layout/seo";
import { Vision as VisionSection } from "@/components/sections/vision";
import { Capabilities } from "@/components/sections/capabilities";
import { Contact } from "@/components/sections/contact";

export default function Vision() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Seo title="Our Vision | Instinct Marketing" description="Shaping the future where technology and human ingenuity converge." />
      <Navbar />
      <main className="pt-10">
        <div className="container px-6 mx-auto pt-16 pb-8 text-center">
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 text-white">
            OUR <span className="text-primary">VISION</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Shaping the future where technology and human ingenuity converge.
          </p>
        </div>
        <Capabilities />
        <VisionSection />
        <Contact />
      </main>
    </div>
  );
}