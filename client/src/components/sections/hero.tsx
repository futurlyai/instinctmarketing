import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "wouter";
import { EditableText } from "@/components/editor/editable";
import { useEffect, useState, useRef } from "react";

function ParticleNetwork() {
  const [particles] = useState(() => 
    Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      vx: (Math.random() - 0.5) * 0.08,
      vy: (Math.random() - 0.5) * 0.08,
      size: Math.random() * 4 + 2,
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
    }, 30);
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
      <svg className="w-full h-full" style={{ filter: "drop-shadow(0 0 8px hsl(var(--primary)))" }}>
        {connections.map((conn, i) => (
          <motion.line
            key={i}
            x1={`${conn.x1}%`} y1={`${conn.y1}%`}
            x2={`${conn.x2}%`} y2={`${conn.y2}%`}
            stroke="hsl(var(--primary))"
            strokeWidth="1"
            initial={{ opacity: 0 }}
            animate={{ opacity: conn.opacity * 0.7 }}
            transition={{ duration: 0.2 }}
          />
        ))}
        {positions.map((pos, i) => (
          <motion.circle
            key={i}
            cx={`${pos.x}%`} cy={`${pos.y}%`}
            r={particles[i].size}
            fill="hsl(var(--primary))"
            animate={{ 
              opacity: [0.6, 1, 0.6],
              scale: [1, 1.5, 1],
            }}
            transition={{ 
              duration: 1.5 + Math.random() * 1.5, 
              repeat: Infinity,
              delay: Math.random() * 1,
            }}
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
        className="absolute w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsla(var(--primary), 0.35) 0%, transparent 60%)",
          top: "5%",
          left: "10%",
          filter: "blur(40px)",
        }}
        animate={{ 
          x: [0, 150, 0], 
          y: [0, -100, 0],
          scale: [1, 1.5, 1],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsla(var(--secondary), 0.35) 0%, transparent 60%)",
          bottom: "5%",
          right: "10%",
          filter: "blur(40px)",
        }}
        animate={{ 
          x: [0, -120, 0], 
          y: [0, 80, 0],
          scale: [1, 1.6, 1],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsla(var(--primary), 0.25) 0%, transparent 70%)",
          top: "40%",
          right: "30%",
          filter: "blur(30px)",
        }}
        animate={{ 
          x: [0, 80, -40, 0], 
          y: [0, -40, 60, 0],
          scale: [1, 1.3, 0.9, 1],
          opacity: [0.4, 0.8, 0.5, 0.4],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </>
  );
}

function AnimatedText({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <motion.span className={className}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.4, 
            delay: delay + i * 0.03,
            ease: "easeOut"
          }}
          style={{ display: "inline-block" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
}

function PulsingRing() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {[1, 2, 3, 4, 5].map((ring) => (
        <motion.div
          key={ring}
          className="absolute rounded-full border-2 border-primary/40"
          style={{ width: "30%", height: "30%", boxShadow: "0 0 20px hsl(var(--primary) / 0.3)" }}
          animate={{
            scale: [1, 3, 4],
            opacity: [0.5, 0.2, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: ring * 0.8,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3, 3]);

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
      <PulsingRing />

      <div className="container mx-auto px-6 text-center relative z-10 max-w-5xl">
        <motion.div
          style={{ rotateX, rotateY, transformPerspective: 1000 }}
          className="will-change-transform"
        >
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm"
          >
            <motion.span 
              className="w-2 h-2 rounded-full bg-primary"
              animate={{ 
                scale: [1, 1.3, 1],
                boxShadow: ["0 0 0px hsl(var(--primary))", "0 0 20px hsl(var(--primary))", "0 0 0px hsl(var(--primary))"]
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <motion.span 
              className="text-sm font-mono text-primary tracking-wider"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              SYSTEMS ONLINE
            </motion.span>
          </motion.div>

          {/* Main Headline with letter-by-letter animation */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 text-white tracking-tight">
            <span className="block">
              <AnimatedText text="We Don't Guess." delay={0.4} />
            </span>
            <motion.span 
              className="relative inline-block mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <motion.span
                className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-secondary block"
                animate={{ 
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 5, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              >
                <AnimatedText text="We Generate Leads." delay={0.9} />
              </motion.span>
              <motion.span
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary rounded-full hidden sm:block"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.8, duration: 0.8, ease: "easeOut" }}
              />
            </motion.span>
          </h1>
          
          {/* Subheadline with fade up */}
          <motion.div 
            className="text-xl md:text-2xl text-muted-foreground mb-6 leading-relaxed max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
          >
            <EditableText 
              id="hero-subheadline" 
              defaultContent="Proven lead generation systems refined over decades—so growth isn't a gamble." 
            />
          </motion.div>
          
          {/* Support text */}
          <motion.div 
            className="text-lg text-muted-foreground/80 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
          >
            <EditableText 
              id="hero-support" 
              defaultContent="From the early days of digital marketing to today's AI-powered future, we help businesses move forward—confidently." 
            />
          </motion.div>
          
          {/* CTA Buttons with stagger */}
          <motion.div 
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button 
                size="lg" 
                className="relative bg-secondary hover:bg-secondary text-white h-14 px-8 text-lg rounded-none overflow-hidden group"
                style={{ boxShadow: "0 0 30px rgba(249,115,22,0.5)" }}
                asChild
              >
                <a href="#how-we-work">
                  <span className="relative z-10 flex items-center">
                    See How We Work 
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </motion.span>
                  </span>
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                  />
                </a>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button 
                variant="outline" 
                size="lg" 
                className="h-14 px-8 text-lg border-primary/40 text-primary hover:bg-primary/10 hover:border-primary hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] rounded-none transition-all duration-300"
                asChild
              >
                <Link href="/initiate">
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Play className="w-4 h-4 mr-2" />
                  </motion.span>
                  Talk to an Expert
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
