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
    <section className="py-24 relative bg-gradient-to-b from-black/40 to-background overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Glowing orbs */}
      <motion.div 
        className="absolute top-1/2 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.div 
        className="absolute top-1/2 right-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-[100px] pointer-events-none"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />

      <div className="container mx-auto px-6 max-w-4xl text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 text-white">
            Guided by Experience.{" "}
            <motion.span 
              className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"
              animate={{ 
                textShadow: [
                  "0 0 20px rgba(59,130,246,0.5)",
                  "0 0 40px rgba(249,115,22,0.5)",
                  "0 0 20px rgba(59,130,246,0.5)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Powered by Technology.
            </motion.span>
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
                whileHover={{ scale: 1.05, y: -2 }}
                className="flex items-center gap-3 p-4 glass-card rounded-lg border border-primary/20 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all cursor-default group"
              >
                <pillar.icon className="w-5 h-5 text-primary flex-shrink-0 group-hover:drop-shadow-[0_0_8px_hsl(var(--primary))] transition-all" />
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
            className="relative bg-secondary hover:bg-secondary/90 text-white h-16 px-12 text-xl rounded-none shadow-[0_0_40px_rgba(249,115,22,0.6)] hover:shadow-[0_0_60px_rgba(249,115,22,0.8)] transition-all duration-300 overflow-hidden group"
            asChild
          >
            <Link href="/initiate">
              <span className="relative z-10 flex items-center">
                Let's Build What's Next <ArrowRight className="w-6 h-6 ml-3" />
              </span>
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
