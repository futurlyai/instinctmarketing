import { Navbar } from "@/components/layout/navbar";
import { Seo } from "@/components/layout/seo";
import { Vision as VisionSection } from "@/components/sections/vision";
import { Capabilities } from "@/components/sections/capabilities";
import { Contact } from "@/components/sections/contact";
import { motion } from "framer-motion";
import heroImg from "@assets/DALL·E_2025-05-06_18.20.12_-_A_minimalist_and_realistic_futur_1767058921288.webp";

export default function Vision() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Seo title="Our Vision | Instinct Marketing" description="Shaping the future where technology and human ingenuity converge." />
      <Navbar />
      <main className="pt-20">
        <section className="relative overflow-hidden min-h-[50vh] flex items-center justify-center">
          <div className="absolute inset-0">
            <img 
              src={heroImg} 
              alt="Futuristic cityscape" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/70 to-background" />
          </div>
          
          <div className="container px-6 mx-auto text-center relative z-10 py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-display text-6xl md:text-8xl font-bold mb-6 text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
                OUR <span className="text-primary drop-shadow-[0_0_30px_hsl(var(--primary))]">VISION</span>
              </h1>
              <p className="text-xl md:text-2xl text-white max-w-2xl mx-auto drop-shadow-lg">
                Shaping the future where technology and human ingenuity converge.
              </p>
            </motion.div>
          </div>
        </section>
        <Capabilities />
        <VisionSection />
        <Contact />
      </main>
    </div>
  );
}
