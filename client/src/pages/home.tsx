import { Navbar } from "@/components/layout/navbar";
import { Seo } from "@/components/layout/seo";
import { Hero } from "@/components/sections/hero";
import { Team } from "@/components/sections/team";
import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Zap, ShieldAlert, BarChart3, Smartphone, Layers, Search, Clock, Target, Database } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white overflow-x-hidden">
      <Seo />
      <Navbar />
      <main>
        <Hero />
        
        {/* SECTION: THE SHIFT (Technology as an Advantage) */}
        <section className="py-24 relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
          
          <div className="container px-6 mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary text-xs font-mono tracking-widest uppercase mb-6">
                  <Clock className="w-3 h-3" /> System Evolution
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">
                  The Future Isn’t Scary. <br /><span className="text-muted-foreground">Standing Still Is.</span>
                </h2>
                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                  <p>Technology has never stopped moving—and neither have we.</p>
                  <p>Every major shift in marketing has created winners and losers. Not because the tools were complicated, but because some businesses hesitated while others adapted.</p>
                  <p className="text-white font-medium border-l-2 border-primary pl-4">
                    The real risk isn’t artificial intelligence. The real risk is watching it happen from the sidelines.
                  </p>
                  <p>We use modern technology to give our clients an advantage—automating what should be automated, optimizing what should be optimized, and amplifying what already works.</p>
                </div>
              </div>
              
              <div className="relative">
                <div className="glass-card p-8 md:p-12 relative z-10 border-primary/20">
                  <div className="absolute top-0 right-0 p-4 opacity-20">
                    <Zap className="w-24 h-24 text-primary" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-4">Adaptation Protocol</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/5">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                      <span className="text-sm font-mono text-muted-foreground">DETECT MARKET SHIFT</span>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/5">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                      <span className="text-sm font-mono text-muted-foreground">ANALYZE NEW VECTORS</span>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-primary/10 rounded-lg border border-primary/30">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span className="text-sm font-mono text-white font-bold">INTEGRATE & DOMINATE</span>
                    </div>
                  </div>
                </div>
                {/* Decorative Elements */}
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-secondary/20 rounded-full blur-[80px]" />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: AI POSITIONING (Active vs Passive) */}
        <section className="py-24 relative bg-white/5 border-y border-white/5">
          <div className="container px-6 mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
                Don’t Be a Spectator. <span className="text-secondary">Be a Participant.</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                AI isn’t replacing businesses. It’s replacing businesses that refuse to evolve.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Target, title: "Capture & Qualify", desc: "Identify high-value leads instantly with automated protocols." },
                { icon: Layers, title: "Intelligent Follow-up", desc: "Omnichannel engagement sequences that never sleep." },
                { icon: BarChart3, title: "Conversion Lift", desc: "Improve rates without increasing ad spend." },
                { icon: Brain, title: "Data Decisions", desc: "Move from emotional guesses to algorithmic certainty." }
              ].map((item, i) => (
                <div key={i} className="glass-card p-6 group hover:border-primary/50 transition-colors">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <p className="text-lg font-bold text-white max-w-2xl mx-auto">
                The companies winning right now aren’t chasing every new tool—they’re integrating AI intentionally into proven systems.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION: EXPERIENCE & ADAPTATION */}
        <section className="py-24 relative">
          <div className="container px-6 mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="relative order-2 lg:order-1">
                <div className="absolute left-8 top-0 bottom-0 w-[1px] bg-gradient-to-b from-primary/50 via-secondary/50 to-transparent" />
                <div className="space-y-12 relative z-10">
                  {[
                    "Print & Desktop Websites",
                    "Search Engines & Paid Media",
                    "Social Platforms",
                    "Mobile-First Experiences",
                    "AI-Powered Marketing Systems"
                  ].map((step, i) => (
                    <div key={i} className="flex items-center gap-6 group">
                      <div className="w-16 h-16 rounded-full bg-background border border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-colors shadow-lg z-10">
                        <span className="font-mono text-muted-foreground group-hover:text-primary transition-colors">0{i+1}</span>
                      </div>
                      <div className="flex-1 glass-card p-4 group-hover:translate-x-2 transition-transform">
                        <span className="font-display font-bold text-white">{step}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="order-1 lg:order-2 lg:sticky lg:top-24">
                <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">
                  Experience Isn’t Old-School. <br /><span className="text-primary">It’s an Advantage.</span>
                </h2>
                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                  <p>We didn’t discover digital marketing last year.</p>
                  <p>We were building lead generation systems in the mid-90s—when digital marketing was experimental, desktop-only, and anything but predictable.</p>
                  <p className="text-white font-medium">
                    Because we’ve lived through these shifts, we don’t chase patterns. We recognize them.
                  </p>
                  <p>That experience allows us to see what lasts, what fades, and what actually drives growth.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: DESIGNED TO CONVERT */}
        <section className="py-24 relative bg-black/40">
          <div className="container px-6 mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
                  Designed to Convert. <br /><span className="text-muted-foreground">Not Just to Impress.</span>
                </h2>
                <div className="space-y-6 text-lg text-muted-foreground">
                  <p>A beautiful website that doesn’t convert is just expensive decoration.</p>
                  <p className="text-white font-bold text-xl">We design with one priority: results.</p>
                  <p>Every page, layout, and interaction is built to guide users toward action—whether that’s calling, booking, opting in, or buying.</p>
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "Conversion Psychology", icon: Brain },
                  { title: "Mobile-First Behavior", icon: Smartphone },
                  { title: "Clear Hierarchy", icon: Layers },
                  { title: "Speed & Intent", icon: Zap }
                ].map((item, i) => (
                  <div key={i} className="bg-white/5 border border-white/5 p-6 rounded-xl hover:bg-white/10 transition-colors flex flex-col gap-4">
                    <item.icon className="w-8 h-8 text-secondary" />
                    <span className="font-display font-bold text-white text-lg">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: LONG-TERM CLIENT SUCCESS */}
        <section className="py-24 relative overflow-hidden">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
           <div className="container px-6 mx-auto text-center relative z-10">
             <div className="max-w-4xl mx-auto glass-card p-12 border-primary/20">
                <h2 className="font-display text-3xl md:text-5xl font-bold mb-8 text-white">
                  We Measure Success in <span className="text-primary">Decades</span>.
                </h2>
                <div className="grid md:grid-cols-2 gap-8 text-left mb-10">
                   <div className="space-y-4">
                     <p className="text-muted-foreground">Some of our best clients have been with us for over 20 years. Not because marketing stayed the same—but because we evolved together.</p>
                     <p className="text-muted-foreground">We’ve helped businesses transition from desktop to mobile, adapt to new attention spans, and now integrate AI.</p>
                   </div>
                   <div className="bg-black/40 p-6 rounded-lg border border-white/10">
                      <div className="flex items-center gap-3 mb-4 text-white font-bold">
                        <Database className="w-5 h-5 text-secondary" /> system_log: CLIENT_RETENTION
                      </div>
                      <div className="space-y-2 font-mono text-sm text-primary">
                        <div>&gt; INITIALIZING PARTNERSHIP...</div>
                        <div>&gt; ADAPTING PROTOCOLS...</div>
                        <div>&gt; OPTIMIZING FOR AI...</div>
                        <div className="text-green-400">&gt; STATUS: ACTIVE (20+ YEARS)</div>
                      </div>
                   </div>
                </div>
                <p className="font-bold text-white text-lg">
                  When you work with us, you’re not hiring a vendor. You’re gaining a partner who understands how growth actually happens over time.
                </p>
             </div>
           </div>
        </section>

        {/* SECTION: OUR TEAM */}
        <Team />

        {/* SECTION: THE DANGER OF GOING IT ALONE */}
        <section className="py-24 relative bg-red-950/10 border-y border-red-500/10">
          <div className="container px-6 mx-auto">
             <div className="grid lg:grid-cols-2 gap-12 items-center">
               <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono tracking-widest uppercase mb-6">
                    <ShieldAlert className="w-3 h-3" /> System Warning
                  </div>
                  <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
                    Marketing Is Too Complex to <span className="text-red-400">Learn the Hard Way.</span>
                  </h2>
                  <p className="text-xl text-muted-foreground mb-6">
                    Trying to navigate all of this without experience is expensive—and usually unnecessary.
                  </p>
                  <p className="text-white font-bold text-lg">
                    We’ve already adapted through the hardest transitions. You don’t have to learn them twice.
                  </p>
               </div>
               
               <div className="grid grid-cols-2 gap-3">
                 {[
                   "Multi-device behavior", "Conversion-centric design", 
                   "Funnel architecture", "Data interpretation",
                   "Automation logic", "Platform compliance"
                 ].map((item, i) => (
                   <div key={i} className="bg-black/40 border border-red-500/10 p-4 rounded-lg flex items-center gap-3">
                     <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                     <span className="text-sm font-mono text-red-200/70">{item}</span>
                   </div>
                 ))}
               </div>
             </div>
          </div>
        </section>

        {/* FINAL CLOSE */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-secondary/5" />
          <div className="container px-6 mx-auto text-center relative z-10">
            <h2 className="font-display text-5xl md:text-7xl font-bold mb-8 text-white tracking-tight">
              Guided by Experience. <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Powered by Technology.</span>
            </h2>
            <div className="max-w-2xl mx-auto text-xl text-muted-foreground mb-12 space-y-4">
              <p>Marketing will continue to evolve. Tools will change. Platforms will rise and fall.</p>
              <p className="font-bold text-white">We help businesses move forward—without panic, without guesswork, and without standing still.</p>
            </div>
            
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white h-16 px-12 text-xl rounded-none font-bold tracking-wide shadow-[0_0_40px_rgba(56,189,248,0.3)] hover:shadow-[0_0_60px_rgba(56,189,248,0.5)] transition-shadow">
              <Link href="/initiate">
                Let’s Build What’s Next <ArrowRight className="ml-2 w-6 h-6" />
              </Link>
            </Button>
          </div>
        </section>

      </main>
    </div>
  );
}