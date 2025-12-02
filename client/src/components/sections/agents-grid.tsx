import { motion } from "framer-motion";
import { EditableText, EditableImage } from "@/components/editor/editable";
import { Cpu, Zap, Activity, Lock } from "lucide-react";

// Import the stock images for default content
import agent1 from "@assets/stock_images/advanced_ai_robot_he_16ccf5dd.jpg";
import agent2 from "@assets/stock_images/futuristic_robot_por_02edbf8d.jpg";
import agent3 from "@assets/stock_images/futuristic_robot_por_0d4080d2.jpg";
import agent4 from "@assets/stock_images/futuristic_robot_por_45b8d164.jpg";
import agent5 from "@assets/stock_images/futuristic_robot_ana_8ea6be56.jpg";
import agent6 from "@assets/stock_images/cyborg_connecting_di_34a3ff10.jpg";
import agent7 from "@assets/stock_images/futuristic_cyberneti_743ebc12.jpg";
import agent8 from "@assets/stock_images/friendly_ai_robot_as_04717b6a.jpg";
import agent9 from "@assets/stock_images/creative_artistic_ai_d6115a3c.jpg";

const agents = [
  {
    id: "agent-1",
    name: "NEXUS",
    role: "Lead Architect",
    desc: "Orchestrates multi-channel acquisition funnels with predictive modeling.",
    image: agent1,
    specs: ["Conversion Optimization", "Funnel Logic", "Behavior Analysis"]
  },
  {
    id: "agent-2",
    name: "VORTEX",
    role: "Data Synthesizer",
    desc: "Processes market signals in real-time to adjust bidding strategies.",
    image: agent2,
    specs: ["Real-time Analytics", "Pattern Recognition", "Bid Management"]
  },
  {
    id: "agent-3",
    name: "CIPHER",
    role: "SEO Specialist",
    desc: "Analyzes search algorithms to secure dominant organic positioning.",
    image: agent3,
    specs: ["Keyword Topology", "SERP Domination", "Content Structure"]
  },
  {
    id: "agent-4",
    name: "PULSE",
    role: "Engagement Core",
    desc: "Manages social interactions and community growth vectors.",
    image: agent4,
    specs: ["Sentiment Analysis", "Viral Mechanics", "Audience Growth"]
  },
  {
    id: "agent-5",
    name: "AdVenger",
    role: "Paid Ads Strategist",
    desc: "Builds, optimizes, and scales Google, Meta, and YouTube campaigns for maximum ROI.",
    image: agent5,
    specs: ["Campaign Scaling", "ROI Maximization", "Multi-Channel Optimization"]
  },
  {
    id: "agent-6",
    name: "FlowForge",
    role: "Workflow Automation Engineer",
    desc: "Builds sequences, follow-up systems, triggers, routing, and logic flows.",
    image: agent6,
    specs: ["Sequence Building", "Logic Routing", "Trigger Systems"]
  },
  {
    id: "agent-7",
    name: "SERPIENT",
    role: "SERP Monitoring Agent",
    desc: "Tracks keyword movements, competitor shifts, and algorithm trends in real time.",
    image: agent7,
    specs: ["Keyword Topology", "Competitor Shifts", "Algorithm Trends"]
  },
  {
    id: "agent-8",
    name: "Conversa",
    role: "Sales Assistant",
    desc: "Human-like chat and SMS sales assistant that qualifies leads, answers questions, and books appointments 24/7.",
    image: agent8,
    specs: ["Lead Qualification", "Conversational AI", "Appointment Setting"]
  },
  {
    id: "agent-9",
    name: "BrandBotix",
    role: "Brand Strategist",
    desc: "Builds messaging, tone, taglines, positioning, and identity frameworks.",
    image: agent9,
    specs: ["Identity Frameworks", "Tone Analysis", "Positioning Strategy"]
  }
];

export function AgentsGrid() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Digital Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)]" />
      
      <div className="container px-6 mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
            <EditableText 
              id="agents-title" 
              defaultContent="THE <span class='text-primary'>DIGITAL</span> WORKFORCE" 
            />
          </h2>
          <div className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            <p>
              <EditableText 
                id="agents-intro" 
                defaultContent="Our autonomous agents operate 24/7, executing complex marketing protocols with superhuman precision and speed." 
              />
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {agents.map((agent, index) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-card/20 border border-white/10 hover:border-primary/50 transition-all duration-500 overflow-hidden rounded-xl"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="flex flex-col md:flex-row h-full">
                {/* Image Section */}
                <div className="w-full md:w-2/5 relative aspect-square md:aspect-auto overflow-hidden">
                  <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />
                  <EditableImage
                    id={`${agent.id}-img`}
                    src={agent.image}
                    alt={agent.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  />
                  
                  {/* Digital Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent z-20">
                    <div className="flex items-center gap-2 text-xs font-mono text-primary mb-1">
                      <Activity className="w-3 h-3 animate-pulse" />
                      <span>ONLINE</span>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="flex-1 p-6 md:p-8 flex flex-col justify-center relative">
                  {/* Decorative corner accents */}
                  <div className="absolute top-0 right-0 p-3">
                    <div className="w-16 h-16 border-t-2 border-r-2 border-primary/20 rounded-tr-xl" />
                  </div>

                  <h3 className="font-display font-bold text-3xl text-white mb-1 tracking-wider">
                    <EditableText id={`${agent.id}-name`} defaultContent={agent.name} />
                  </h3>
                  
                  <div className="text-sm font-mono text-primary mb-4 uppercase tracking-widest flex items-center gap-2">
                    <Cpu className="w-4 h-4" />
                    <EditableText id={`${agent.id}-role`} defaultContent={agent.role} />
                  </div>
                  
                  <div className="text-muted-foreground mb-6 leading-relaxed">
                    <EditableText id={`${agent.id}-desc`} defaultContent={agent.desc} />
                  </div>

                  {/* Specs Grid */}
                  <div className="grid grid-cols-1 gap-2 mt-auto">
                    {agent.specs.map((spec, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs font-mono text-white/70 bg-white/5 px-3 py-2 rounded border border-white/5">
                        <Zap className="w-3 h-3 text-secondary" />
                        <EditableText id={`${agent.id}-spec-${i}`} defaultContent={spec} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}