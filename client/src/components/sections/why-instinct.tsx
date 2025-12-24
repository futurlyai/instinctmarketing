import { motion } from "framer-motion";
import { Zap, TrendingUp, Shield, Target } from "lucide-react";

const points = [
  { icon: Zap, title: "AI-Powered Execution", desc: "We integrate AI into proven systems—not chase trends" },
  { icon: TrendingUp, title: "Decades of Adaptation", desc: "From the 90s to today, we've navigated every major shift" },
  { icon: Shield, title: "Risk Mitigation", desc: "Experience means we avoid the mistakes others learn the hard way" },
  { icon: Target, title: "Conversion Focus", desc: "Every strategy is built to turn attention into action" },
];

export function WhyInstinct() {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
            Technology Changes.{" "}
            <span className="text-primary">Strategy Endures.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            AI isn't replacing businesses—it's replacing businesses that refuse to evolve. 
            We help you participate, not spectate.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 rounded-lg border border-white/5 hover:border-primary/30 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                  <point.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">
                    {point.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {point.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
