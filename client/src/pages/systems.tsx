import { Navbar } from "@/components/layout/navbar";
import { Seo } from "@/components/layout/seo";
import { Contact } from "@/components/sections/contact";
import { motion } from "framer-motion";
import { CheckCircle, Zap, Target, TrendingUp, BarChart3, Cog, Users, Shield } from "lucide-react";
import heroImg from "@assets/DALL·E_2025-05-06_18.20.12_-_A_minimalist_and_realistic_futur_1767058921288.webp";

const systems = [
  {
    icon: Target,
    title: "Lead Generation Engine",
    desc: "Multi-channel acquisition systems that deliver qualified leads consistently—not randomly.",
    features: ["Paid media optimization", "Landing page conversion", "Lead scoring automation"]
  },
  {
    icon: Zap,
    title: "AI-Powered Automation",
    desc: "Intelligent workflows that respond to prospects 24/7, nurturing them toward conversion.",
    features: ["Automated follow-up sequences", "Smart lead routing", "Behavior-triggered messaging"]
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    desc: "Real-time dashboards and reporting that show exactly what's working and what needs adjustment.",
    features: ["Conversion tracking", "ROI attribution", "Performance forecasting"]
  },
  {
    icon: Cog,
    title: "Funnel Architecture",
    desc: "End-to-end sales funnels designed to systematically turn attention into revenue.",
    features: ["Multi-step funnels", "A/B testing frameworks", "Conversion optimization"]
  },
];

const process = [
  { step: "01", title: "Discovery", desc: "We analyze your market, audience, and current performance to identify opportunities." },
  { step: "02", title: "Strategy", desc: "Custom roadmap built around your specific goals, timeline, and budget." },
  { step: "03", title: "Build", desc: "We construct your lead generation systems—ads, funnels, automation, tracking." },
  { step: "04", title: "Launch", desc: "Campaigns go live with real-time monitoring and rapid optimization." },
  { step: "05", title: "Scale", desc: "As results come in, we double down on what works and expand your reach." },
];

export default function Systems() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Seo 
        title="Our Systems | Instinct Marketing" 
        description="Proven lead generation systems built to deliver consistent, scalable growth." 
      />
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative overflow-hidden min-h-[60vh] flex items-center justify-center">
          <div className="absolute inset-0">
            <img 
              src={heroImg} 
              alt="Futuristic cityscape" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
          </div>
          
          <div className="container px-6 mx-auto text-center relative z-10 py-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-display text-6xl md:text-8xl font-bold mb-6 text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
                OUR <span className="text-primary drop-shadow-[0_0_30px_hsl(var(--primary))]">SYSTEMS</span>
              </h1>
              <p className="text-xl md:text-2xl text-white max-w-2xl mx-auto mb-8 drop-shadow-lg">
                We build marketing systems, not campaigns. The difference? Systems compound. Campaigns end.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Systems Grid */}
        <section className="py-20 bg-black/40">
          <div className="container px-6 mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
                Built for <span className="text-secondary">Results</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Every component of our approach is designed with one goal: predictable, scalable growth.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {systems.map((system, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                  className="glass-card p-8 rounded-lg border border-white/5 hover:border-primary/30 transition-all group"
                >
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <system.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white mb-2">
                        {system.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {system.desc}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2 pl-16">
                    {system.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-white/80">{feature}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-20">
          <div className="container px-6 mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
                How We <span className="text-primary">Work</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A proven process refined over decades of building growth systems.
              </p>
            </motion.div>

            <div className="space-y-6">
              {process.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6 items-start group"
                >
                  <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-display font-bold text-white text-xl group-hover:scale-110 transition-transform">
                    {item.step}
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="font-display text-xl font-bold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-black/40">
          <div className="container px-6 mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-white">
                Ready to Build Your Growth System?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Let's talk about how we can create a lead generation engine tailored to your business.
              </p>
            </motion.div>
          </div>
        </section>

        <Contact />
      </main>
    </div>
  );
}
