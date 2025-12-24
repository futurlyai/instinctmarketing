import { motion } from "framer-motion";
import man from "@assets/stock_images/confident_business_m_7a0bc3d2.jpg";
import woman from "@assets/stock_images/creative_business_wo_03952674.jpg";
import angelina from "@/angelina.jpg";
import { EditableText, EditableImage } from "@/components/editor/editable";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const team = [
  {
    id: "member-1",
    defaultName: "Bill Broadbent",
    defaultRole: "Founder & CEO",
    defaultShortBio: "Three decades building marketing systems that turn demand into revenue.",
    defaultFullBio: "Bill Broadbent has spent over 30 years in the marketing industry, witnessing and adapting to every major shift from print to digital, and now to AI. His philosophy is simple: technology changes, but human psychology remains the same. He has built Instinct Marketing to be the bridge between timeless marketing principles and cutting-edge technology.",
    defaultImage: man,
  },
  {
    id: "member-2",
    defaultName: "Brian Broadbent",
    defaultRole: "Chief Operating Officer",
    defaultShortBio: "Institutional-grade analytics applied to performance marketing.",
    defaultFullBio: "With a background in high-level analytics and operations, Brian ensures that every campaign is backed by data, not guesses. He oversees the operational excellence of Instinct Marketing, ensuring that our systems deliver consistent, measurable results for every client.",
    defaultImage: "", // Placeholder
  },
  {
    id: "member-3",
    defaultName: "Yung-Yao Shen",
    defaultRole: "Chief Technology Officer",
    defaultShortBio: "Architect of the systems that turn marketing data into reliable growth.",
    defaultFullBio: "Yung-Yao is the mastermind behind our technical infrastructure. He integrates complex AI systems with robust marketing platforms to create seamless, automated lead generation engines. His work ensures that our clients have a technological advantage in their respective markets.",
    defaultImage: "", // Placeholder
  },
  {
    id: "member-4",
    defaultName: "Angelina Widmoser",
    defaultRole: "Creative Director",
    defaultShortBio: "A new generation of creative—fluent in platforms, focused on outcomes.",
    defaultFullBio: "Angelina brings a fresh perspective to creative strategy, blending aesthetic excellence with performance-driven design. She understands that in a noisy digital world, design must do more than look good—it must convert. Her expertise covers branding, digital design, and user experience optimization.",
    defaultImage: angelina,
  }
];

export function Team() {
  return (
    <section id="team" className="py-24 bg-black/40">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
            <EditableText id="team-title" defaultContent="Experience Where It Matters. Execution Where It Counts." />
          </h2>
          <div className="text-muted-foreground text-lg leading-relaxed">
            <EditableText id="team-subtitle" defaultContent="Instinct Marketing is built by people who understand every side of growth—strategy, capital, systems, and creative. Our leadership team combines decades of experience with modern execution to ensure results aren’t theoretical—they’re real." />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group h-full"
            >
              <div className="flex flex-col h-full p-8 rounded-2xl transition-all duration-300 bg-white/5 border border-white/5 hover:border-primary/30 hover:bg-white/10">
                
                <div className="flex items-start gap-6 mb-6">
                   <div className="w-24 h-24 flex-shrink-0 rounded-full overflow-hidden border-2 border-white/10 bg-card">
                    {member.defaultImage ? (
                      <EditableImage
                        id={`${member.id}-image`}
                        src={member.defaultImage}
                        alt={member.defaultName}
                        className="w-full h-full object-cover"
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
                  
                  <div>
                    <h3 className="font-display font-bold text-2xl text-white mb-1">
                      <EditableText id={`${member.id}-name`} defaultContent={member.defaultName} />
                    </h3>
                    <div className="text-primary font-mono text-xs tracking-widest uppercase font-bold mb-2">
                      <EditableText id={`${member.id}-role`} defaultContent={member.defaultRole} />
                    </div>
                  </div>
                </div>

                <div className="flex-grow mb-6">
                  <p className="text-muted-foreground text-lg">
                    <EditableText id={`${member.id}-short-bio`} defaultContent={member.defaultShortBio} />
                  </p>
                </div>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="link" className="text-white hover:text-primary p-0 h-auto font-bold tracking-wide uppercase group-hover:translate-x-2 transition-transform w-fit">
                      Learn More <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-background/95 border-white/10 backdrop-blur-xl sm:max-w-[600px]">
                    <DialogHeader>
                      <DialogTitle className="font-display text-3xl font-bold text-white mb-2">
                         {member.defaultName}
                      </DialogTitle>
                      <DialogDescription className="text-primary font-mono text-sm tracking-widest uppercase font-bold">
                        {member.defaultRole}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="mt-6 text-lg text-muted-foreground leading-relaxed">
                       <EditableText id={`${member.id}-full-bio`} defaultContent={member.defaultFullBio} />
                    </div>
                  </DialogContent>
                </Dialog>
                
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}