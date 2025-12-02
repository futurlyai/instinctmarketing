import { motion } from "framer-motion";
import { Search, Brain, BarChart3, Users, Target, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const services = [
  {
    title: "Hybrid Intelligence",
    description: "Merging top-tier human strategy with autonomous AI agents.",
    icon: Users,
    color: "text-secondary", // Orange
  },
  {
    title: "Search Wisdom",
    description: "Guaranteed traffic and lead targets powered by predictive algorithms.",
    icon: Search,
    color: "text-primary", // Blue
  },
  {
    title: "PredictNet AI",
    description: "Neural networks that forecast market trends before they happen.",
    icon: Brain,
    color: "text-purple-400",
  },
  {
    title: "Zero-Risk Onboarding",
    description: "Seamless 30-day integration protocol. Full system sync.",
    icon: ShieldCheck,
    color: "text-emerald-400",
  },
  {
    title: "Campaign Ops",
    description: "Automated execution with human creative oversight.",
    icon: Target,
    color: "text-orange-400",
  },
  {
    title: "Real-Time Data",
    description: "Live dashboards and instant pivot capabilities.",
    icon: BarChart3,
    color: "text-blue-400",
  },
];

export function Services() {
  return (
    <section id="solutions" className="py-24 relative">
      <div className="container px-6 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-white">
              SYSTEM <span className="text-secondary">CAPABILITIES</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              Deploying advanced marketing protocols to accelerate business growth.
            </p>
          </div>
          <div className="hidden md:block text-right">
             <div className="text-xs font-mono text-primary mb-1">SYSTEM VERSION</div>
             <div className="text-xl font-display font-bold">v2.5.0-LIVE</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card h-full group hover:-translate-y-1 transition-transform duration-300 bg-transparent">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-none border border-white/10 bg-white/5 ${service.color}`}>
                      <service.icon className="w-6 h-6" />
                    </div>
                    <div className="h-[1px] flex-1 bg-white/10 mx-4 group-hover:bg-primary/50 transition-colors" />
                    <div className="w-2 h-2 bg-white/20 rounded-full group-hover:bg-primary transition-colors" />
                  </div>
                  <CardTitle className="font-display text-2xl text-white uppercase tracking-wide">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground/80">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}