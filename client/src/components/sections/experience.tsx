import { motion } from "framer-motion";
import experienceImg from "@assets/notassmartasyou_82330_A_futuristic_digital_security_concept_f__1767058741483.png";

const shifts = [
  "From print and desktop websites",
  "To search engines and paid media",
  "To social platforms",
  "To mobile-first experiences driven by smartphones",
  "And now, to AI-powered marketing systems",
];

export function Experience() {
  return (
    <section id="how-we-work" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
              Experience Isn't Old-School.{" "}
              <span className="text-secondary">It's an Advantage.</span>
            </h2>

            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>We didn't discover digital marketing last year.</p>
              
              <p className="text-white">
                We were building lead generation systems in the mid-90s—when digital marketing was experimental, desktop-only, and anything but predictable.
              </p>
              
              <p>Since then, we've adapted through every major shift:</p>
              
              <div className="py-2 space-y-2">
                {shifts.map((shift, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-3 group cursor-default"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 group-hover:shadow-[0_0_8px_hsl(var(--primary))] transition-all" />
                    <span className="text-white group-hover:text-primary transition-colors">{shift}</span>
                  </motion.div>
                ))}
              </div>
              
              <p className="text-primary font-semibold pt-2">
                We recognize patterns. That experience allows us to see what lasts, what fades, and what actually drives growth.
              </p>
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
              src={experienceImg} 
              alt="Futuristic digital interface" 
              className="relative rounded-2xl shadow-2xl border border-white/10"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
