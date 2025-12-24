import { motion } from "framer-motion";
import { Check } from "lucide-react";

const achievements = [
  "Transition from desktop to mobile-first audiences",
  "Adapt messaging as attention spans changed",
  "Rebuild systems as platforms evolved",
  "Integrate AI without losing the human element",
];

export function LongTermSuccess() {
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
            We Measure Success in Decades—
            <span className="text-primary">Not Campaigns.</span>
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
            Some of our best clients have been with us for over 20 years.
          </p>
          
          <p>
            Not because marketing stayed the same—but because we evolved together.
          </p>
          
          <p className="text-white font-semibold pt-4">
            We've helped businesses:
          </p>
          
          <div className="py-6 space-y-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex items-center gap-4 p-4 glass-card rounded-lg border border-white/5"
              >
                <div className="p-1 bg-primary/20 rounded-full">
                  <Check className="w-4 h-4 text-primary" />
                </div>
                <span className="text-white">{achievement}</span>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center pt-6 border-t border-white/10 mt-8">
            <p className="text-xl text-white">
              When you work with us, you're not hiring a vendor.
            </p>
            <p className="text-xl text-primary mt-2">
              You're gaining a partner who understands how growth actually happens over time.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
