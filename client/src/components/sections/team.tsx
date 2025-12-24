import { motion } from "framer-motion";
import man from "@assets/stock_images/confident_business_m_7a0bc3d2.jpg";
import woman from "@assets/stock_images/creative_business_wo_03952674.jpg";
import angelina from "@/angelina.jpg";
import { EditableText, EditableImage } from "@/components/editor/editable";

const team = [
  {
    id: "member-1",
    defaultName: "Bill Broadbent",
    defaultRole: "Founder & CEO",
    defaultBio: "Three decades building marketing systems that turn demand into revenue.",
    defaultImage: man,
  },
  {
    id: "member-2",
    defaultName: "Brian Broadbent",
    defaultRole: "Chief Operating Officer",
    defaultBio: "Institutional-grade analytics applied to performance marketing.",
    defaultImage: "", // Placeholder
  },
  {
    id: "member-3",
    defaultName: "Yung-Yao Shen",
    defaultRole: "Chief Technology Officer",
    defaultBio: "Architect of the systems that turn marketing data into reliable growth.",
    defaultImage: "", // Placeholder
  },
  {
    id: "member-4",
    defaultName: "Angelina Widmoser",
    defaultRole: "Creative Director",
    defaultBio: "A new generation of creative—fluent in platforms, focused on outcomes.",
    defaultImage: angelina,
  }
];

export function Team() {
  return (
    <section id="team" className="py-24 bg-black/40">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-white">
            <EditableText id="team-title" defaultContent='Experience Where It <span class="text-primary">Matters</span>.' />
          </h2>
          <div className="text-muted-foreground text-lg max-w-3xl mx-auto">
            <EditableText id="team-subtitle" defaultContent="Instinct Marketing is built by people who understand every side of growth—strategy, capital, systems, and creative. Our leadership team combines decades of experience with modern execution to ensure results aren’t theoretical—they’re real." />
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
              <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center p-6 md:p-8 rounded-2xl transition-colors duration-300 hover:bg-white/5 border border-transparent hover:border-white/5 bg-black/20">
                
                {/* Image Section - Constrained Width */}
                <div className="w-48 h-48 md:w-56 md:h-56 flex-shrink-0">
                  <div className="w-full h-full relative overflow-hidden rounded-full border-2 border-white/10 bg-card shadow-xl">
                    {member.defaultImage ? (
                      <EditableImage
                        id={`${member.id}-image`}
                        src={member.defaultImage}
                        alt={member.defaultName}
                        className="w-full h-full object-cover transition-all duration-700"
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
                <div className="flex-grow text-center md:text-left">
                  <h3 className="font-display font-bold text-3xl md:text-4xl text-white uppercase leading-none mb-2 tracking-tight">
                    <EditableText id={`${member.id}-name`} defaultContent={member.defaultName} />
                  </h3>
                  
                  <div className="text-primary font-mono text-sm tracking-[0.2em] uppercase mb-6 font-bold">
                    <EditableText id={`${member.id}-role`} defaultContent={member.defaultRole} />
                  </div>
                  
                  <div className="w-12 h-1 bg-secondary mb-6 mx-auto md:mx-0" />
                  
                  <div className="text-lg text-muted-foreground leading-relaxed">
                    <EditableText id={`${member.id}-bio`} defaultContent={member.defaultBio} />
                  </div>

                  <div className="mt-6">
                    <span className="text-sm font-bold text-primary cursor-pointer hover:text-white transition-colors uppercase tracking-widest">
                       Learn More →
                    </span>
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