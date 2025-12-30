import { motion } from "framer-motion";
import { Zap, MessageSquare, TrendingUp, BarChart3 } from "lucide-react";
import robotImg from "@assets/notassmartasyou_82330_A_highly-detailed_humanoid_robot_sits_a__1767058854295.png";

const benefits = [
  { icon: Zap, text: "Capture and qualify leads faster" },
  { icon: MessageSquare, text: "Follow up intelligently across channels" },
  { icon: TrendingUp, text: "Improve conversion rates without increasing ad spend" },
  { icon: BarChart3, text: "Make data-driven decisions instead of emotional ones" },
];

export function AiPositioning() {
  return (
    <section className="py-20 relative bg-black/40 overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative order-2 md:order-1"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-2xl blur-3xl" />
            <img 
              src={robotImg} 
              alt="AI-powered automation" 
              className="relative rounded-2xl shadow-2xl border border-white/10"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
              Don't Be a Spectator.{" "}
              <span className="text-primary">Be a Participant.</span>
            </h2>

            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>
                AI isn't replacing businesses.
                <br />
                <span className="text-white">It's replacing businesses that refuse to evolve.</span>
              </p>
              
              <p>
                The companies winning right now aren't chasing every new tool—they're integrating AI intentionally into proven systems.
              </p>
              
              <p className="text-white font-semibold">We help our clients:</p>
              
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="flex items-center gap-3 group"
                  >
                    <div className="p-1.5 bg-primary/10 rounded group-hover:bg-primary/20 transition-colors">
                      <benefit.icon className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-white">{benefit.text}</span>
                  </motion.div>
                ))}
              </div>
              
              <p className="pt-2">
                <span className="text-primary font-semibold">It's about using technology with purpose.</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
