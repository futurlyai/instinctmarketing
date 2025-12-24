import { motion } from "framer-motion";

const complexities = [
  "Multi-device behavior",
  "Conversion-centric design",
  "Funnel architecture",
  "Data interpretation",
  "Automation logic",
  "And knowing where not to overcomplicate things",
];

export function Danger() {
  return (
    <section className="py-24 relative border-t border-white/5">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 text-white">
            Marketing Is Too Complex to{" "}
            <span className="text-secondary">Learn the Hard Way.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="space-y-6 text-lg text-muted-foreground leading-relaxed"
        >
          <p>
            Modern marketing isn't just ads and clicks.
          </p>
          
          <p className="text-white font-semibold">
            It's:
          </p>
          
          <div className="grid md:grid-cols-2 gap-3 py-4">
            {complexities.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.05 }}
                className="flex items-center gap-3 p-3 glass-card rounded-lg border border-white/5"
              >
                <div className="w-2 h-2 bg-secondary rounded-full flex-shrink-0" />
                <span className="text-white">{item}</span>
              </motion.div>
            ))}
          </div>
          
          <p className="pt-4">
            Trying to navigate all of this without experience is expensive—and usually unnecessary.
          </p>
          
          <p className="text-xl text-white text-center pt-6">
            We've already adapted through the hardest transitions.
            <br />
            <span className="text-primary">You don't have to learn them twice.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
