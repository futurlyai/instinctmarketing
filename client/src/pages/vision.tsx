import { Navbar } from "@/components/layout/navbar";
import { Seo } from "@/components/layout/seo";
import { Vision as VisionSection } from "@/components/sections/vision";
import { Capabilities } from "@/components/sections/capabilities";
import { Contact } from "@/components/sections/contact";
import { motion } from "framer-motion";
import futuristicImg from "@assets/stock_images/futuristic_technolog_ca53d550.jpg";

export default function Vision() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Seo title="Our Vision | Instinct Marketing" description="Shaping the future where technology and human ingenuity converge." />
      <Navbar />
      <main className="pt-10">
        <div className="container px-6 mx-auto pt-16 pb-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-7xl font-bold mb-6 text-white"
          >
            OUR <span className="text-primary">VISION</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12"
          >
            Shaping the future where technology and human ingenuity converge.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto mb-8 rounded-2xl overflow-hidden border border-white/10"
          >
            <img 
              src={futuristicImg} 
              alt="Futuristic technology vision" 
              className="w-full h-64 md:h-80 object-cover"
            />
          </motion.div>
        </div>
        <Capabilities />
        <VisionSection />
        <Contact />
      </main>
    </div>
  );
}
