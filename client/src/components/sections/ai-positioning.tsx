import { motion } from "framer-motion";
import { Zap, MessageSquare, TrendingUp, BarChart3 } from "lucide-react";
import { EditableImage } from "@/components/editor/editable";
import aiRobotImage from "@assets/stock_images/advanced_ai_robot_he_16ccf5dd.jpg";

const benefits = [
  { icon: Zap, text: "Capture and qualify leads faster" },
  { icon: MessageSquare, text: "Follow up intelligently across channels" },
  { icon: TrendingUp, text: "Improve conversion rates without increasing ad spend" },
  { icon: BarChart3, text: "Make data-driven decisions instead of emotional ones" },
];

export function AiPositioning() {
  return (
    <section className="py-24 relative bg-black/40">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Side */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 text-white">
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
              
              <div className="space-y-3 py-2">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="flex items-center gap-4 p-3 glass-card rounded-lg border border-white/5"
                  >
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <benefit.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-white">{benefit.text}</span>
                  </motion.div>
                ))}
              </div>
              
              <p className="text-xl text-primary pt-2">
                It's about using technology with purpose.
              </p>
            </motion.div>
          </div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-lg overflow-hidden border border-primary/20">
              <EditableImage
                id="ai-positioning-image"
                src={aiRobotImage}
                alt="AI-powered marketing"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-secondary/20 w-full h-full rounded-lg -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
