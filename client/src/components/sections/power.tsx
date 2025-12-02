import { motion } from "framer-motion";
import { EditableText, EditableImage } from "@/components/editor/editable";
import defaultImage from "@assets/notassmartasyou_82330_A_futuristic_digital_security_concept_f__1764691839384.png";

export function Power() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container px-6 mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-white leading-tight">
              <EditableText 
                id="power-heading" 
                defaultContent="Unleash the Power of <span class='text-gradient'>AI Driven Marketing</span>" 
              />
            </h2>
            
            <div className="text-xl text-muted-foreground leading-relaxed border-l-4 border-primary pl-6">
              <EditableText 
                id="power-description" 
                defaultContent="In a world where AI is reshaping industries, your business must adapt or risk obsolescence. Our innovative solutions empower you to harness AI's full potential for unparalleled growth." 
              />
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
              {/* Futuristic corner accents */}
              <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-primary z-20 rounded-tl-2xl" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-secondary z-20 rounded-br-2xl" />
              
              <div className="aspect-square md:aspect-video lg:aspect-square relative bg-card">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10 mix-blend-overlay pointer-events-none" />
                <EditableImage 
                  id="power-image"
                  src={defaultImage}
                  alt="Futuristic Digital Security Concept"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            {/* Background decoration */}
            <div className="absolute -z-10 top-10 -right-10 w-full h-full border border-white/5 rounded-2xl bg-white/5 blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}