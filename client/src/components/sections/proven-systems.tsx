import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const capabilities = [
  "Lead generation systems that deliver predictable results",
  "Multi-channel campaigns optimized for conversion",
  "Data-driven decisions, not emotional guesses",
  "Long-term client relationships averaging 5+ years",
];

export function ProvenSystems() {
  return (
    <section id="how-we-work" className="py-20 relative bg-black/40">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Abstract Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 via-background to-secondary/20 border border-white/10 flex items-center justify-center">
              <div className="relative w-3/4 h-3/4">
                {/* Abstract geometric pattern */}
                <div className="absolute inset-0 border-2 border-primary/30 rounded-full animate-pulse" />
                <div className="absolute inset-4 border-2 border-secondary/30 rounded-full animate-pulse" style={{ animationDelay: "0.5s" }} />
                <div className="absolute inset-8 border-2 border-primary/30 rounded-full animate-pulse" style={{ animationDelay: "1s" }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                    30+
                  </div>
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-muted-foreground text-sm">
                  Years of Experience
                </div>
              </div>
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
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-white">{capability}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
