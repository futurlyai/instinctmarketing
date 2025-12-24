import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import stockTeam from "@assets/stock_images/diverse_professional_de416f6c.jpg";
import { EditableText, EditableImage } from "@/components/editor/editable";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Ambient Glows */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-display tracking-widest uppercase mb-6 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
            <Sparkles className="w-4 h-4" />
            <EditableText id="hero-badge" defaultContent="Next-Gen Marketing" as="span" />
          </div>
          
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-none mb-6 text-white tracking-tight">
            <EditableText id="hero-title-1" defaultContent="We Don’t Guess." as="span" />
            <br />
            <EditableText 
              id="hero-title-2" 
              defaultContent="We Generate Leads." 
              as="span"
              className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary animate-gradient-x caret-white"
            />
          </h1>
          
          <div className="text-xl md:text-2xl text-white/90 font-medium mb-4 max-w-2xl">
             <EditableText 
              id="hero-subheadline" 
              defaultContent="Proven lead generation systems refined over decades—so growth isn’t a gamble." 
            />
          </div>

          <div className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-xl border-l-2 border-secondary/50 pl-6">
            <EditableText 
              id="hero-description" 
              defaultContent="From the early days of digital marketing to today’s AI-powered future, we help businesses move forward—confidently." 
            />
          </div>
          
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white h-16 px-10 text-lg rounded-none skew-x-[-10deg] transition-all hover:skew-x-0 shadow-[0_0_20px_rgba(249,115,22,0.4)]">
              <span className="skew-x-[10deg] group-hover:skew-x-0 flex items-center gap-2">
                See How We Work <ArrowRight className="w-5 h-5" />
              </span>
            </Button>
            <Button variant="outline" size="lg" className="h-16 px-10 text-lg border-primary/30 text-primary hover:bg-primary/10 rounded-none skew-x-[-10deg] transition-all hover:skew-x-0">
              <span className="skew-x-[10deg]">Talk to an Expert</span>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
            <div>
              <div className="text-4xl font-display font-bold text-white mb-1">
                <EditableText id="stat-1-val" defaultContent="100+" />
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">
                <EditableText id="stat-1-label" defaultContent="AI Agents Deployed" />
              </div>
            </div>
            <div>
              <div className="text-4xl font-display font-bold text-white mb-1">
                <EditableText id="stat-2-val" defaultContent="312%" />
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">
                <EditableText id="stat-2-label" defaultContent="Avg. ROI Increase" />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Main Hero Image Frame */}
          <div className="relative z-20">
            {/* Futuristic Border Frame */}
            <div className="absolute -inset-4 border border-primary/30 opacity-50 clip-path-polygon" />
            <div className="absolute -inset-4 border border-secondary/30 opacity-30 rotate-1 clip-path-polygon" />
            
            <div className="relative aspect-[4/3] overflow-hidden bg-card border border-white/10 shadow-2xl clip-path-slant">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-transparent z-10 mix-blend-overlay pointer-events-none" />
              
              <EditableImage 
                id="hero-image" 
                src={stockTeam} 
                alt="Instinct Marketing Team" 
                className="w-full h-full object-cover"
              />
              
              {/* HUD Overlay Elements */}
              <div className="absolute top-4 left-4 z-20 flex gap-2 pointer-events-none">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                <div className="w-2 h-2 bg-green-500 rounded-full" />
              </div>
              
              <div className="absolute bottom-0 right-0 bg-background/90 backdrop-blur border-t border-l border-primary/30 p-6 z-20 pointer-events-none">
                <div className="text-xs text-primary font-mono mb-1">SYSTEM STATUS</div>
                <div className="text-lg font-display font-bold text-white tracking-widest">OPTIMIZED</div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}