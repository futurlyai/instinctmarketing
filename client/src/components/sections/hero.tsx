import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, BrainCircuit } from "lucide-react";
import stockTeam from "@assets/stock_images/diverse_professional_de416f6c.jpg";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wide uppercase mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Human Expertise + AI Power
          </div>
          
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-white">
            Unleash the Power of <span className="text-gradient">AI</span> with Human Insight.
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
            We blend decades of marketing leadership with cutting-edge AI custom agents. 
            Transform your business with our human-AI hybrid approach that ensures no lead slips through the cracks.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-8 text-base rounded-md">
              Start Your Transformation
            </Button>
            <Button variant="outline" size="lg" className="h-14 px-8 text-base border-white/10 hover:bg-white/5 rounded-md">
              Explore Solutions
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-8 text-sm text-muted-foreground font-medium">
            <div className="flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-primary" />
              <span>100+ Custom Agents</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-accent" />
              <span>Dedicated Experts</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Image Container with Modern Shape */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10 mix-blend-overlay" />
            <img
              src={stockTeam}
              alt="Instinct Marketing Team"
              className="w-full h-auto object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
            />
            
            {/* Floating UI Element */}
            <div className="absolute bottom-6 left-6 right-6 bg-background/90 backdrop-blur-md p-4 rounded-lg border border-white/10 z-20 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-white">Lead Conversion</span>
                <span className="text-green-400 text-sm font-bold">+312%</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[75%]" />
              </div>
            </div>
          </div>
          
          {/* Decorative background element */}
          <div className="absolute -z-10 top-10 -right-10 w-full h-full border border-primary/20 rounded-2xl" />
        </motion.div>

      </div>
    </section>
  );
}