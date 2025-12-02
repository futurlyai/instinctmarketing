import { motion } from "framer-motion";
import { Search, Brain, BarChart3, Users, Target, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const services = [
  {
    title: "Human-AI Hybrid Strategy",
    description: "Our dedicated human experts translate AI insights into actionable strategies for success, ensuring technology serves your business goals.",
    icon: Users,
    color: "text-accent",
  },
  {
    title: "Search Wisdom",
    description: "Guaranteed results for every advertising investment. We develop customized solutions to achieve high-quality visitors and leads.",
    icon: Search,
    color: "text-primary",
  },
  {
    title: "PredictNet Response+Plus",
    description: "Harness predictive analytics to foresee market trends. Lead nurturing that converts prospects into loyal customers automatically.",
    icon: Brain,
    color: "text-purple-400",
  },
  {
    title: "Zero-Risk Onboarding",
    description: "Experience a hassle-free onboarding process that integrates our systems in under 30 days with zero operational risk.",
    icon: ShieldCheck,
    color: "text-emerald-400",
  },
  {
    title: "Campaign Management",
    description: "Seamlessly blend AI capabilities with human creativity. Our experts ensure every campaign resonates with your target audience.",
    icon: Target,
    color: "text-orange-400",
  },
  {
    title: "Data-Driven Optimization",
    description: "Continuous optimization for maximum ROI. Real-time analysis allows for immediate decision-making and pivots.",
    icon: BarChart3,
    color: "text-blue-400",
  },
];

export function Services() {
  return (
    <section id="solutions" className="py-24 bg-card/30 relative">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-white">
            Custom Solutions, <span className="text-gradient-gold">Powered by People & AI</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            We don't just give you tools; we give you a partnership. Our innovative solutions empower you to harness AI's full potential with expert human guidance.
          </p>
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
              <Card className="glass-card hover:border-primary/30 transition-all duration-300 h-full group bg-card/50">
                <CardHeader>
                  <div className={`w-10 h-10 rounded-md bg-background/50 flex items-center justify-center mb-2 border border-white/5 ${service.color}`}>
                    <service.icon className="w-5 h-5" />
                  </div>
                  <CardTitle className="font-display text-xl text-white group-hover:text-primary transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground leading-relaxed">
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