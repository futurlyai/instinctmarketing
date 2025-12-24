import { motion } from "framer-motion";
import { Zap, TrendingUp, Shield, Target } from "lucide-react";

const points = [
  { icon: Zap, title: "AI-Powered Execution", desc: "We integrate AI into proven systems—not chase trends", metric: "40%" , metricLabel: "faster lead response" },
  { icon: TrendingUp, title: "Decades of Adaptation", desc: "From the 90s to today, we've navigated every major shift", metric: "30+", metricLabel: "years experience" },
  { icon: Shield, title: "Risk Mitigation", desc: "Experience means we avoid the mistakes others learn the hard way", metric: "5+", metricLabel: "year avg. client relationship" },
  { icon: Target, title: "Conversion Focus", desc: "Every strategy is built to turn attention into action", metric: "3x", metricLabel: "avg. ROI increase" },
];

export function WhyInstinct() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Connecting lines decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--secondary))" />
            </linearGradient>
          </defs>
          <line x1="10%" y1="30%" x2="90%" y2="70%" stroke="url(#lineGrad)" strokeWidth="1" />
          <line x1="20%" y1="80%" x2="80%" y2="20%" stroke="url(#lineGrad)" strokeWidth="1" />
        </svg>
      </div>

      <div className="container mx-auto px-6 max-w-5xl relative">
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
              whileHover={{ scale: 1.02, y: -4 }}
              className="glass-card p-6 rounded-lg border border-white/5 hover:border-primary/40 transition-all duration-300 group cursor-default"
            >
              <div className="flex items-start gap-4">
                <motion.div 
                  className="p-3 bg-primary/10 rounded-lg flex-shrink-0 group-hover:bg-primary/20 transition-colors"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <point.icon className="w-6 h-6 text-primary group-hover:drop-shadow-[0_0_8px_hsl(var(--primary))] transition-all" />
                </motion.div>
                <div className="flex-1">
                  <h3 className="font-display text-xl font-bold text-white mb-2">
                    {point.title}
                  </h3>
                  <p className="text-muted-foreground mb-3">
                    {point.desc}
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                      {point.metric}
                    </span>
                    <span className="text-sm text-muted-foreground">{point.metricLabel}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
