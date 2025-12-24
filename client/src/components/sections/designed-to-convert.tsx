import { motion } from "framer-motion";
import { Brain, Smartphone, AlignLeft, Gauge } from "lucide-react";

const approaches = [
  { icon: Brain, label: "Conversion psychology" },
  { icon: Smartphone, label: "Mobile-first behavior" },
  { icon: AlignLeft, label: "Clear messaging hierarchy" },
  { icon: Gauge, label: "Speed, clarity, and intent" },
];

export function DesignedToConvert() {
  return (
    <section className="py-24 relative bg-black/40">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 text-white">
            Designed to Convert—
            <span className="text-primary">Not Just to Impress.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="space-y-6 text-lg text-muted-foreground leading-relaxed"
        >
          <p className="text-xl text-white">
            A beautiful website that doesn't convert is just expensive decoration.
          </p>
          
          <p>
            We design with one priority: <span className="text-secondary font-semibold">results</span>.
          </p>
          
          <p>
            Every page, layout, and interaction is built to guide users toward action—whether that's calling, booking, opting in, or buying.
          </p>
          
          <p className="text-white font-semibold pt-4">
            Our approach combines:
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6">
            {approaches.map((approach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex flex-col items-center gap-3 p-4 glass-card rounded-lg border border-white/5 text-center"
              >
                <div className="p-3 bg-secondary/10 rounded-lg">
                  <approach.icon className="w-6 h-6 text-secondary" />
                </div>
                <span className="text-sm text-white">{approach.label}</span>
              </motion.div>
            ))}
          </div>
          
          <p className="text-center text-xl text-white pt-4">
            Looking good matters.
            <br />
            <span className="text-secondary">But converting matters more.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
