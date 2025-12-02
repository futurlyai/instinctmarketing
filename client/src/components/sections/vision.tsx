import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp, Shield, Zap } from "lucide-react";
import dashboardImg from "@assets/generated_images/modern_analytics_dashboard_ui.png";
import { EditableText, EditableImage } from "@/components/editor/editable";

export function Vision() {
  return (
    <section id="vision" className="py-24 relative overflow-hidden bg-background">
      <div className="container px-6 mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold tracking-wide uppercase mb-6">
              <TrendingUp className="w-3 h-3" />
              <EditableText id="vision-badge" defaultContent="Proven Results" />
            </div>

            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 leading-tight text-white">
              <EditableText 
                id="vision-title" 
                defaultContent='Seamless Integration, <br /> <span class="text-gradient">Zero Operational Risk</span>' 
              />
            </h2>
            <div className="text-lg text-muted-foreground mb-8 leading-relaxed">
              <EditableText 
                id="vision-desc" 
                defaultContent="We bridge the gap between traditional marketing excellence and the new frontier of artificial intelligence. Our experts ensure your transition to AI is smooth, secure, and immediately profitable." 
              />
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { id: "vision-feat-1", text: "Automated Lead Qualification", icon: Zap },
                { id: "vision-feat-2", text: "Predictive Sales Modeling", icon: TrendingUp },
                { id: "vision-feat-3", text: "24/7 Customer Engagement", icon: CheckCircle2 },
                { id: "vision-feat-4", text: "Enterprise-Grade Security", icon: Shield }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-1 min-w-5 min-h-5 rounded bg-primary/10 flex items-center justify-center text-primary">
                    <item.icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-foreground/90 font-medium text-sm">
                    <EditableText id={item.id} defaultContent={item.text} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-card/50">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent z-10 pointer-events-none" />
              
              {/* Dashboard Image */}
              <EditableImage 
                id="vision-image"
                src={dashboardImg} 
                alt="Analytics Dashboard" 
                className="w-full h-auto object-cover"
              />

              {/* Floating Stats Card */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-6 -left-6 bg-card border border-white/10 p-6 rounded-lg shadow-xl hidden md:block"
              >
                <div className="text-sm text-muted-foreground mb-1">
                  <EditableText id="vision-stat-label" defaultContent="Efficiency Increase" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">
                  <EditableText id="vision-stat-val" defaultContent="+300%" />
                </div>
                <div className="flex items-center gap-2 text-xs text-green-400">
                  <TrendingUp className="w-3 h-3" />
                  <span>Year over Year</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}