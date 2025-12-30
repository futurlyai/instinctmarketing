import { motion } from "framer-motion";
import { Brain, Smartphone, AlignLeft, Gauge } from "lucide-react";
import channelsImg from "@assets/notassmartasyou_82330_An_interface_showing_phone_email_SMS_ch__1767059126651.png";

const approaches = [
  { icon: Brain, label: "Conversion psychology" },
  { icon: Smartphone, label: "Mobile-first behavior" },
  { icon: AlignLeft, label: "Clear messaging hierarchy" },
  { icon: Gauge, label: "Speed, clarity, and intent" },
];

export function DesignedToConvert() {
  return (
    <section className="py-24 relative bg-black/40 overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 text-white">
              Designed to Convert—
              <span className="text-primary">Not Just to Impress.</span>
            </h2>

            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p className="text-xl text-white">
                A beautiful website that doesn't convert is just expensive decoration.
              </p>
              
              <p>
                We design with one priority: <span className="text-secondary font-semibold">results</span>.
              </p>
              
              <p>
                Every page, layout, and interaction is built to guide users toward action—whether that's calling, booking, opting in, or buying.
              </p>
              
              <div className="grid grid-cols-2 gap-3 pt-4">
                {approaches.map((approach, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="flex items-center gap-2"
                  >
                    <div className="p-1.5 bg-secondary/10 rounded">
                      <approach.icon className="w-4 h-4 text-secondary" />
                    </div>
                    <span className="text-sm text-white">{approach.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur-3xl" />
            <img 
              src={channelsImg} 
              alt="Multi-channel communication" 
              className="relative rounded-2xl shadow-2xl border border-white/10"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
