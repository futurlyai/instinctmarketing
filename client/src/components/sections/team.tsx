import { motion } from "framer-motion";
import man from "@assets/stock_images/confident_business_m_7a0bc3d2.jpg";
import woman from "@assets/stock_images/creative_business_wo_03952674.jpg";

const team = [
  {
    name: "Bill Broadbent",
    role: "CEO & Founder",
    bio: "Visionary leader with over 20 years of experience in marketing and technology.",
    image: man,
  },
  {
    name: "Alice Johnson",
    role: "Chief Strategist",
    bio: "Specializes in integrating AI with human-centric marketing strategies.",
    image: woman,
  },
  {
    name: "Sarah Lee",
    role: "Director of Client Success",
    bio: "Ensures every partner receives personalized guidance and support.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop", // Fallback consistent with theme
  },
  {
    name: "James Wilson",
    role: "Tech Lead",
    bio: "Manages our technology stack, ensuring seamless integration of AI tools.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop", // Fallback
  }
];

export function Team() {
  return (
    <section id="team" className="py-24 border-t border-white/5">
      <div className="container px-6 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-white">
              From Visionaries to Innovators
            </h2>
            <p className="text-muted-foreground text-lg">
              Founded by a team of marketing pioneers, we have evolved over two decades to stay ahead of industry trends. Meet the experts driving our success.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-lg aspect-[3/4] mb-4 bg-card">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 p-4">
                  <h3 className="font-display font-bold text-xl text-white">{member.name}</h3>
                  <p className="text-primary font-medium text-sm">{member.role}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}