import { motion } from "framer-motion";
import { EditableText } from "@/components/editor/editable";
import { Cpu, Globe, BarChart3, PenTool, Layers, Target, Users, Database, Share2 } from "lucide-react";

const capabilities = [
  {
    icon: Cpu,
    title: "AI Systems & Automation",
    desc: "Constructing sentient operational fabrics that drive conversion velocity 24/7."
  },
  {
    icon: Target,
    title: "High-Frequency Acquisition",
    desc: "Precision targeting across Google, Meta, and programmatic networks."
  },
  {
    icon: Globe,
    title: "Organic Dominance",
    desc: "Elevating digital presence to the apex of search rankings."
  },
  {
    icon: PenTool,
    title: "Visual Narrative Engineering",
    desc: "Crafting immersive signals that cut through the noise."
  },
  {
    icon: Layers,
    title: "Identity Synthesis",
    desc: "Forging long-term competitive sovereignty and positioning."
  },
  {
    icon: Database,
    title: "Conversion Architecture",
    desc: "Designing funnels that systematically transmute intent into revenue."
  },
  {
    icon: BarChart3,
    title: "Predictive Analytics",
    desc: "Deciphering metrics to fuel prescient decision-making."
  },
  {
    icon: Share2,
    title: "Community Resonance",
    desc: "Amplifying presence and deepening audience synchronization."
  }
];

export function Capabilities() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />
      
      <div className="container px-6 mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
            <EditableText 
              id="cap-title" 
              defaultContent="The <span class='text-primary'>Convergence</span> of Intelligence" 
            />
          </h2>
          <div className="text-lg text-muted-foreground leading-relaxed space-y-6">
            <p>
              <EditableText 
                id="cap-intro-1" 
                defaultContent="We are the architects of the post-digital era. A convergence of full-spectrum marketing and sovereign AI innovation, engineered to accelerate business velocity beyond conventional limits." 
              />
            </p>
            <p>
              <EditableText 
                id="cap-intro-2" 
                defaultContent="Instinct Marketing unites a syndicate of elite operatives—strategists, visionaries, data architects, and neural engineers—synchronized under a singular directive: to transmute your enterprise into an autonomous growth engine." 
              />
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((cap, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group p-6 border border-white/5 rounded-xl bg-card/30 hover:bg-card/50 hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <cap.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-bold text-white text-lg mb-2">
                <EditableText id={`cap-item-title-${index}`} defaultContent={cap.title} />
              </h3>
              <div className="text-sm text-muted-foreground">
                <EditableText id={`cap-item-desc-${index}`} defaultContent={cap.desc} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center max-w-3xl mx-auto">
          <div className="p-8 border border-secondary/30 rounded-2xl bg-secondary/5 backdrop-blur-sm">
            <div className="text-lg text-white font-medium">
              <EditableText 
                id="cap-outro" 
                defaultContent="Whether forging a new identity or scaling revenue vectors, our unit integrates seamlessly with yours—aligned, accountable, and relentlessly calibrated for results." 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}