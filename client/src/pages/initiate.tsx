import { Navbar } from "@/components/layout/navbar";
import { Seo } from "@/components/layout/seo";
import { Contact } from "@/components/sections/contact";
import { EditableText } from "@/components/editor/editable";
import { motion } from "framer-motion";

export default function Initiate() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Seo title="Initiate Transformation | Instinct Marketing" description="Begin the transformation. Tell us your objectives, and we will architect the path to dominance." />
      <Navbar />
      <main className="pt-20">
        <section className="py-24 relative overflow-hidden">
          {/* Background Ambience */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full opacity-30 pointer-events-none">
            <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px]" />
          </div>

          <div className="container px-6 mx-auto relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-8 text-white leading-tight tracking-tight">
                <EditableText 
                  id="initiate-title" 
                  defaultContent="FIND OUT WHAT WE<br/><span class='text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary'>CAN DO FOR YOU</span>" 
                />
              </h1>
              
              <div className="text-xl text-muted-foreground max-w-2xl mx-auto mb-16 leading-relaxed">
                <EditableText 
                  id="initiate-subtitle" 
                  defaultContent="Begin the transformation. Our protocols are ready to deploy. Tell us your objectives, and we will architect the path to dominance." 
                />
              </div>
            </motion.div>
          </div>
        </section>
        
        <Contact />
      </main>
    </div>
  );
}