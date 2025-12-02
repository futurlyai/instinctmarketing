import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import man from "@assets/stock_images/confident_business_m_7a0bc3d2.jpg";
import woman from "@assets/stock_images/creative_business_wo_03952674.jpg";
import { EditableText, EditableImage } from "@/components/editor/editable";

const team = [
  {
    id: "member-1",
    defaultName: "Bill Broadbent",
    defaultRole: "CEO & Founder",
    defaultBio: "Visionary leader with over 20 years of experience in marketing and technology.",
    defaultImage: man,
  },
  {
    id: "member-2",
    defaultName: "Alice Johnson",
    defaultRole: "Chief Strategist",
    defaultBio: "Specializes in integrating AI with human-centric marketing strategies.",
    defaultImage: woman,
  },
  {
    id: "member-3",
    defaultName: "Sarah Lee",
    defaultRole: "Client Success",
    defaultBio: "Ensures every partner receives personalized guidance and support.",
    defaultImage: "", // Placeholder
  },
  {
    id: "member-4",
    defaultName: "James Wilson",
    defaultRole: "Tech Lead",
    defaultBio: "Manages our technology stack, ensuring seamless integration of AI tools.",
    defaultImage: "", // Placeholder
  }
];

export function Team() {
  return (
    <section id="team" className="py-24 bg-black/20">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-white">
            <EditableText id="team-title" defaultContent='THE <span class="text-primary">ARCHITECTS</span>' />
          </h2>
          <div className="text-muted-foreground">
            <EditableText id="team-subtitle" defaultContent="Visionaries driving the next evolution of marketing." />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-full"
            >
              {/* Card Container */}
              <div className="h-full bg-card/40 border border-white/10 rounded-xl overflow-hidden hover:border-primary/50 transition-colors duration-300 flex flex-col">
                {/* Image Frame */}
                <div className="aspect-[3/4] relative overflow-hidden bg-card">
                  {member.defaultImage ? (
                    <EditableImage
                      id={`${member.id}-image`}
                      src={member.defaultImage}
                      alt={member.defaultName}
                      className="w-full h-full object-cover filter sepia-[20%] contrast-125 group-hover:sepia-0 transition-all duration-500"
                    />
                  ) : (
                     <EditableImage
                      id={`${member.id}-image`}
                      src=""
                      alt={member.defaultName}
                      className="w-full h-full object-cover bg-white/5"
                    />
                  )}
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-transparent to-transparent opacity-90 pointer-events-none" />
                  
                  {/* Floating Name/Role on Image */}
                   <div className="absolute bottom-0 left-0 w-full p-6">
                    <div className="border-l-2 border-secondary pl-4">
                      <h3 className="font-display font-bold text-xl text-white uppercase tracking-wide">
                        <EditableText id={`${member.id}-name`} defaultContent={member.defaultName} />
                      </h3>
                      <div className="text-primary font-mono text-sm">
                        <EditableText id={`${member.id}-role`} defaultContent={member.defaultRole} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bio Section */}
                <div className="p-6 flex-grow bg-black/20">
                   <div className="text-base text-gray-200 leading-relaxed [&_*]:!text-gray-200">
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