import { motion } from "framer-motion";
import man from "@assets/stock_images/confident_business_m_7a0bc3d2.jpg";
import woman from "@assets/stock_images/creative_business_wo_03952674.jpg";
import angelina from "@/angelina.jpg";
import { EditableText, EditableImage } from "@/components/editor/editable";

const team = [
  {
    id: "member-1",
    defaultName: "Bill Broadbent",
    defaultRole: "CEO & Founder",
    defaultBio: "Visionary leader with over 20 years of experience in marketing and technology. Bill has spent his entire career turning bold ideas into breakthrough results. Long before he became a pioneer in performance marketing, he was demonstrating the instincts that would define his future.",
    defaultImage: man,
  },
  {
    id: "member-2",
    defaultName: "Angelina",
    defaultRole: "Chief Strategist",
    defaultBio: "Specializes in integrating AI with human-centric marketing strategies. She brings a wealth of knowledge helping every client reach their fullest potential. Her understanding of both the technical landscape and the business side allows her to craft branding, content, and experiences that connect authentically.",
    defaultImage: angelina,
  },
  {
    id: "member-3",
    defaultName: "Sarah Lee",
    defaultRole: "Client Success",
    defaultBio: "Ensures every partner receives personalized guidance and support. Driven, dedicated, and passionate about innovation, she plays a key role in shaping the vision and direction of client relationships.",
    defaultImage: "", // Placeholder
  },
  {
    id: "member-4",
    defaultName: "James Wilson",
    defaultRole: "Tech Lead",
    defaultBio: "Manages our technology stack, ensuring seamless integration of AI tools. He builds the strong foundation in marketing technology and business development that gives Instinct Marketing its unique ability to blend creativity with strategy.",
    defaultImage: "", // Placeholder
  }
];

export function Team() {
  return (
    <section id="team" className="py-24 bg-black/40">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-white">
            <EditableText id="team-title" defaultContent='THE <span class="text-primary">ARCHITECTS</span>' />
          </h2>
          <div className="text-muted-foreground">
            <EditableText id="team-subtitle" defaultContent="Visionaries driving the next evolution of marketing." />
          </div>
        </div>

        <div className="flex flex-col gap-12 max-w-5xl mx-auto">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start p-6 md:p-0 rounded-2xl transition-colors duration-300 hover:bg-white/5 border border-transparent hover:border-white/5">
                
                {/* Image Section - Constrained Width */}
                <div className="w-full md:w-64 lg:w-72 flex-shrink-0">
                  <div className="aspect-[3/4] md:aspect-[4/5] relative overflow-hidden rounded-lg border border-white/10 bg-card shadow-xl">
                    {member.defaultImage ? (
                      <EditableImage
                        id={`${member.id}-image`}
                        src={member.defaultImage}
                        alt={member.defaultName}
                        className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
                      />
                    ) : (
                       <EditableImage
                        id={`${member.id}-image`}
                        src=""
                        alt={member.defaultName}
                        className="w-full h-full object-cover bg-white/5"
                      />
                    )}
                  </div>
                </div>

                {/* Text Content Section */}
                <div className="flex-grow py-2">
                  <h3 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white uppercase leading-none mb-2 tracking-tight">
                    <EditableText id={`${member.id}-name`} defaultContent={member.defaultName} />
                  </h3>
                  
                  <div className="text-primary font-mono text-sm tracking-[0.2em] uppercase mb-6 font-bold">
                    <EditableText id={`${member.id}-role`} defaultContent={member.defaultRole} />
                  </div>
                  
                  <div className="w-12 h-1 bg-secondary mb-6" />
                  
                  <div className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
                    <EditableText id={`${member.id}-bio`} defaultContent={member.defaultBio} />
                  </div>
                </div>
                
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}