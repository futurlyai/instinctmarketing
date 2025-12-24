import { motion } from "framer-motion";
import { Zap, MessageSquare, TrendingUp, BarChart3 } from "lucide-react";

const benefits = [
  { icon: Zap, text: "Capture and qualify leads faster" },
  { icon: MessageSquare, text: "Follow up intelligently across channels" },
  { icon: TrendingUp, text: "Improve conversion rates without increasing ad spend" },
  { icon: BarChart3, text: "Make data-driven decisions instead of emotional ones" },
];

export function AiPositioning() {
  return (
    <section className="py-20 relative bg-black/40">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
            Don't Be a Spectator.{" "}
            <span className="text-primary">Be a Participant.</span>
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
            AI isn't replacing businesses.
            <br />
            <span className="text-white">It's replacing businesses that refuse to evolve.</span>
          </p>
          
          <p>
            The companies winning right now aren't chasing every new tool—they're integrating AI intentionally into proven systems.
          </p>
          
          <p className="text-white font-semibold pt-2">
            We help our clients:
          </p>
          
          <div className="grid md:grid-cols-2 gap-4 py-4">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.02, x: 4 }}
                className="flex items-center gap-4 p-4 glass-card rounded-lg border border-white/5 hover:border-primary/30 transition-all cursor-default group"
              >
                <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <benefit.icon className="w-5 h-5 text-primary group-hover:drop-shadow-[0_0_6px_hsl(var(--primary))] transition-all" />
                </div>
                <span className="text-white">{benefit.text}</span>
              </motion.div>
            ))}
          </div>
          
          <p className="text-center text-xl pt-4">
            This isn't about jumping on trends.
            <br />
            <span className="text-primary font-semibold">It's about using technology with purpose.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
