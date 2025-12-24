import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "wouter";
import { EditableText, EditableImage } from "@/components/editor/editable";
import heroBackground from "@assets/generated_images/futuristic_digital_network_background.png";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <EditableImage
          id="hero-background"
          src={heroBackground}
          alt="Futuristic digital network"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Ambient Glows */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />

      <div className="container mx-auto px-6 text-center relative z-10 max-w-5xl">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 text-white tracking-tight">
            <EditableText 
              id="hero-headline-1" 
              defaultContent="We Don't Guess." 
              as="span"
            />
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary">
              <EditableText 
                id="hero-headline-2" 
                defaultContent="We Generate Leads." 
                as="span"
              />
            </span>
          </h1>
          
          <div className="text-xl md:text-2xl text-muted-foreground mb-6 leading-relaxed max-w-3xl mx-auto">
            <EditableText 
              id="hero-subheadline" 
              defaultContent="Proven lead generation systems refined over decades—so growth isn't a gamble." 
            />
          </div>
          
          <div className="text-lg text-muted-foreground/80 mb-12 max-w-2xl mx-auto">
            <EditableText 
              id="hero-support" 
              defaultContent="From the early days of digital marketing to today's AI-powered future, we help businesses move forward—confidently." 
            />
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-secondary hover:bg-secondary/90 text-white h-14 px-8 text-lg rounded-none shadow-[0_0_20px_rgba(249,115,22,0.4)]"
              asChild
            >
              <a href="#how-we-work">
                See How We Work <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="h-14 px-8 text-lg border-primary/30 text-primary hover:bg-primary/10 rounded-none"
              asChild
            >
              <Link href="/initiate">
                <Play className="w-4 h-4 mr-2" /> Talk to an Expert
              </Link>
            </Button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
