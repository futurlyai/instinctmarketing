import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "wouter";
import { EditableText } from "@/components/editor/editable";
import { useEffect, useState, useRef } from "react";

function ParticleNetwork() {
  const [particles] = useState(() => 
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      vx: (Math.random() - 0.5) * 0.02,
      vy: (Math.random() - 0.5) * 0.02,
      size: Math.random() * 3 + 1,
    }))
  );

  const [positions, setPositions] = useState(particles.map(p => ({ x: p.x, y: p.y })));

  useEffect(() => {
    const interval = setInterval(() => {
      setPositions(prev => prev.map((pos, i) => {
        let newX = pos.x + particles[i].vx;
        let newY = pos.y + particles[i].vy;
        if (newX < 0 || newX > 100) particles[i].vx *= -1;
        if (newY < 0 || newY > 100) particles[i].vy *= -1;
        return { x: Math.max(0, Math.min(100, newX)), y: Math.max(0, Math.min(100, newY)) };
      }));
    }, 50);
    return () => clearInterval(interval);
  }, [particles]);

  const connections: { x1: number; y1: number; x2: number; y2: number; opacity: number }[] = [];
  positions.forEach((p1, i) => {
    positions.forEach((p2, j) => {
      if (i < j) {
        const dist = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
        if (dist < 25) {
          connections.push({ x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, opacity: 1 - dist / 25 });
        }
      }
    });
  });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="w-full h-full">
        {connections.map((conn, i) => (
          <line
            key={i}
            x1={`${conn.x1}%`} y1={`${conn.y1}%`}
            x2={`${conn.x2}%`} y2={`${conn.y2}%`}
            stroke="hsl(var(--primary))"
            strokeWidth="0.5"
            opacity={conn.opacity * 0.3}
          />
        ))}
        {positions.map((pos, i) => (
          <circle
            key={i}
            cx={`${pos.x}%`} cy={`${pos.y}%`}
            r={particles[i].size}
            fill="hsl(var(--primary))"
            opacity={0.6}
          />
        ))}
      </svg>
    </div>
  );
}

function FloatingOrbs() {
  return (
    <>
      <motion.div 
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsla(var(--primary), 0.15) 0%, transparent 70%)",
          top: "10%",
          left: "20%",
        }}
        animate={{ 
          x: [0, 80, 0], 
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsla(var(--secondary), 0.15) 0%, transparent 70%)",
          bottom: "10%",
          right: "20%",
        }}
        animate={{ 
          x: [0, -60, 0], 
          y: [0, 40, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsla(var(--primary), 0.1) 0%, transparent 70%)",
          top: "50%",
          right: "30%",
        }}
        animate={{ 
          x: [0, 40, 0], 
          y: [0, -30, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </>
  );
}

function HexagonGrid() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.04]">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="hexagons" width="56" height="100" patternUnits="userSpaceOnUse" patternTransform="scale(1.5)">
            <path 
              d="M28 0 L56 16 L56 48 L28 64 L0 48 L0 16 Z M28 36 L56 52 L56 84 L28 100 L0 84 L0 52 Z" 
              fill="none" 
              stroke="hsl(var(--primary))" 
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hexagons)" />
      </svg>
    </div>
  );
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [2, -2]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-2, 2]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section ref={containerRef} className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      <ParticleNetwork />
      <FloatingOrbs />
      <HexagonGrid />

      <div className="container mx-auto px-6 text-center relative z-10 max-w-5xl">
        <motion.div
          style={{ rotateX, rotateY, transformPerspective: 1000 }}
          className="will-change-transform"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm"
            >
              <motion.span 
                className="w-2 h-2 rounded-full bg-primary"
                animate={{ 
                  boxShadow: ["0 0 0px hsl(var(--primary))", "0 0 15px hsl(var(--primary))", "0 0 0px hsl(var(--primary))"]
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-sm font-mono text-primary tracking-wider">SYSTEMS ONLINE</span>
            </motion.div>

            <motion.h1 
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 text-white tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <EditableText id="hero-headline-1" defaultContent="We Don't Guess." as="span" />
              <br />
              <motion.span 
                className="relative inline-block"
                animate={{ 
                  textShadow: [
                    "0 0 0px rgba(59,130,246,0)",
                    "0 0 30px rgba(59,130,246,0.5)",
                    "0 0 0px rgba(59,130,246,0)"
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-secondary">
                  <EditableText id="hero-headline-2" defaultContent="We Generate Leads." as="span" />
                </span>
              </motion.span>
            </motion.h1>
            
            <motion.div 
              className="text-xl md:text-2xl text-muted-foreground mb-6 leading-relaxed max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <EditableText 
                id="hero-subheadline" 
                defaultContent="Proven lead generation systems refined over decades—so growth isn't a gamble." 
              />
            </motion.div>
            
            <motion.div 
              className="text-lg text-muted-foreground/80 mb-12 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <EditableText 
                id="hero-support" 
                defaultContent="From the early days of digital marketing to today's AI-powered future, we help businesses move forward—confidently." 
              />
            </motion.div>
            
            <motion.div 
              className="flex flex-wrap justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Button 
                size="lg" 
                className="relative bg-secondary hover:bg-secondary text-white h-14 px-8 text-lg rounded-none overflow-hidden group"
                style={{ boxShadow: "0 0 30px rgba(249,115,22,0.5)" }}
                asChild
              >
                <a href="#how-we-work">
                  <span className="relative z-10 flex items-center">
                    See How We Work <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-secondary via-orange-400 to-secondary"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    style={{ opacity: 0.3 }}
                  />
                </a>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="h-14 px-8 text-lg border-primary/40 text-primary hover:bg-primary/10 hover:border-primary hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] rounded-none transition-all duration-300"
                asChild
              >
                <Link href="/initiate">
                  <Play className="w-4 h-4 mr-2" /> Talk to an Expert
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
