import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Target, Cog, Zap, Users } from "lucide-react";
import { Link } from "wouter";

const pillars = [
  { icon: Target, label: "Clear strategy" },
  { icon: Cog, label: "Proven systems" },
  { icon: Zap, label: "Smart execution" },
  { icon: Users, label: "Partners who understand both the past and the future" },
];

export function FinalClose() {
  return (
    <section className="py-24 relative bg-gradient-to-b from-black/40 to-background">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 text-white">
            Guided by Experience.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Powered by Technology.
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="space-y-6 text-lg text-muted-foreground leading-relaxed mb-12"
        >
          <p>
            Marketing will continue to evolve. Tools will change. Platforms will rise and fall.
          </p>
          
          <p className="text-white font-semibold">
            What won't change is the need for:
          </p>
          
          <div className="grid md:grid-cols-2 gap-4 py-6 max-w-2xl mx-auto">
            {pillars.map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex items-center gap-3 p-4 glass-card rounded-lg border border-primary/20"
              >
                <pillar.icon className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-white text-left">{pillar.label}</span>
              </motion.div>
            ))}
          </div>
          
          <p className="text-xl text-white">
            We help businesses move forward—without panic, without guesswork, and without standing still.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Button 
            size="lg" 
            className="bg-secondary hover:bg-secondary/90 text-white h-16 px-12 text-xl rounded-none shadow-[0_0_30px_rgba(249,115,22,0.5)]"
            asChild
          >
            <Link href="/initiate">
              Let's Build What's Next <ArrowRight className="w-6 h-6 ml-3" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
