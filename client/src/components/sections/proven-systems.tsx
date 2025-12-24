import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const capabilities = [
  "Lead generation systems that deliver predictable results",
  "Multi-channel campaigns optimized for conversion",
  "Data-driven decisions, not emotional guesses",
  "Long-term client relationships averaging 5+ years",
];

function DataOrbit() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Outer rotating ring */}
      <motion.div
        className="absolute w-full h-full border border-primary/20 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-primary rounded-full shadow-[0_0_10px_hsl(var(--primary))]" />
      </motion.div>
      
      {/* Middle rotating ring */}
      <motion.div
        className="absolute w-3/4 h-3/4 border border-secondary/20 rounded-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-secondary rounded-full shadow-[0_0_10px_hsl(var(--secondary))]" />
      </motion.div>
      
      {/* Inner pulsing ring */}
      <motion.div
        className="absolute w-1/2 h-1/2 border border-primary/30 rounded-full"
        animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      
      {/* Center content */}
      <div className="relative z-10 text-center">
        <motion.div 
          className="text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          30+
        </motion.div>
        <div className="text-muted-foreground text-sm mt-1">
          Years of Experience
        </div>
      </div>
    </div>
  );
}

export function ProvenSystems() {
  return (
    <section id="how-we-work" className="py-20 relative bg-black/40">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Animated Orbit Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 border border-white/10">
              <DataOrbit />
            </div>
          </motion.div>

          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
                Designed to{" "}
                <span className="text-secondary">Convert.</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We build systems, not campaigns. The difference? Systems compound. 
                Campaigns end.
              </p>
            </motion.div>

            <div className="space-y-4">
              {capabilities.map((capability, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3 group cursor-default"
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 group-hover:drop-shadow-[0_0_6px_hsl(var(--primary))] transition-all" />
                  <span className="text-white group-hover:text-primary transition-colors">{capability}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
