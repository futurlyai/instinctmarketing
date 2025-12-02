import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import man from "@assets/stock_images/confident_business_m_7a0bc3d2.jpg";
import woman from "@assets/stock_images/creative_business_wo_03952674.jpg";

const team = [
  {
    name: "Bill Broadbent",
    role: "CEO & Founder",
    image: man,
  },
  {
    name: "Alice Johnson",
    role: "Chief Strategist",
    image: woman,
  },
  {
    name: "Sarah Lee",
    role: "Client Success",
    image: null, // Placeholder
  },
  {
    name: "James Wilson",
    role: "Tech Lead",
    image: null, // Placeholder
  }
];

export function Team() {
  return (
    <section id="team" className="py-24 bg-black/20">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-white">
            THE <span className="text-primary">ARCHITECTS</span>
          </h2>
          <p className="text-muted-foreground">
            Visionaries driving the next evolution of marketing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* Image Frame */}
              <div className="aspect-[3/4] bg-card border border-white/10 relative overflow-hidden">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover filter sepia-[20%] contrast-125 group-hover:sepia-0 transition-all duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-white/5 group-hover:bg-white/10 transition-colors">
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center mx-auto mb-2">
                        <Plus className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <span className="text-xs text-muted-foreground uppercase tracking-widest">Upload Photo</span>
                    </div>
                  </div>
                )}
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-80" />
                
                {/* Hover Border Effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 transition-colors duration-300" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 w-full p-6">
                <div className="border-l-2 border-secondary pl-4">
                  <h3 className="font-display font-bold text-xl text-white uppercase tracking-wide">{member.name}</h3>
                  <p className="text-primary font-mono text-sm">{member.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}