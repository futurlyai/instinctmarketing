import { Navbar } from "@/components/layout/navbar";
import { Seo } from "@/components/layout/seo";
import { Contact } from "@/components/sections/contact";
import { motion } from "framer-motion";
import { CheckCircle, Zap, Target, TrendingUp, BarChart3, Cog, Users, Shield } from "lucide-react";
import channelsImg from "@assets/notassmartasyou_82330_An_interface_showing_phone_email_SMS_ch__1767059126651.png";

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
        <section className="py-24 relative overflow-hidden">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="container px-6 mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 text-white">
                OUR <span className="text-primary">SYSTEMS</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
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

        {/* Multi-Channel Section */}
        <section className="py-20">
          <div className="container px-6 mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-2xl blur-3xl" />
                <img 
                  src={channelsImg} 
                  alt="Multi-channel communication" 
                  className="relative rounded-2xl shadow-2xl border border-white/10"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
                  Connected <span className="text-secondary">Everywhere</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Your leads don't live on one channel. Neither should your follow-up. We build integrated systems that reach prospects through phone, email, SMS, and more—automatically.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-white">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    Automated multi-channel sequences
                  </li>
                  <li className="flex items-center gap-3 text-white">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    Behavior-triggered messaging
                  </li>
                  <li className="flex items-center gap-3 text-white">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    Real-time lead notifications
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-20 bg-black/40">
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
