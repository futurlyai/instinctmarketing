import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const team = [
  {
    id: "bill",
    name: "Bill Broadbent",
    role: "Founder & CEO",
    initials: "BB",
    color: "from-primary to-blue-600",
    shortBio: "Three decades building marketing systems that turn demand into revenue.",
    fullBio: `Bill Broadbent has spent over 30 years at the intersection of marketing and technology. He founded Instinct Marketing with a simple belief: that sustainable business growth comes from systems, not shortcuts.

Before the term "digital marketing" even existed, Bill was building lead generation systems that connected businesses with their ideal customers. He recognized early that the internet would fundamentally change how companies compete—and positioned himself and his clients to take advantage of that shift.

Over the decades, Bill has helped hundreds of businesses across multiple industries build marketing engines that deliver predictable, scalable results. His approach combines old-school business fundamentals with cutting-edge technology, creating strategies that aren't just trendy—they're built to last.

Today, Bill leads Instinct Marketing's vision and strategy, ensuring that every client benefits from the lessons learned across thousands of campaigns and decades of market evolution.`,
  },
  {
    id: "brian",
    name: "Brian Broadbent",
    role: "Chief Operating Officer",
    initials: "BB",
    color: "from-secondary to-orange-600",
    shortBio: "Institutional-grade analytics applied to performance marketing.",
    fullBio: `Brian Broadbent brings a unique perspective to marketing operations—one shaped by years in institutional finance and data-driven decision making.

After spending time in environments where precision and accountability were non-negotiable, Brian joined Instinct Marketing to apply those same standards to digital marketing. His focus: turning marketing from a cost center into a predictable growth engine.

Brian oversees the operational side of Instinct Marketing, ensuring that campaigns run smoothly, data is interpreted correctly, and clients always know exactly what's working. He's built internal systems that track performance with the rigor of a trading desk—because when real money is on the line, guesswork isn't acceptable.

His background in analytics means nothing gets past him. If a number looks off, he finds out why. If a system can be optimized, he makes it happen. Under his leadership, Instinct Marketing operates with the kind of accountability most agencies talk about but rarely deliver.`,
  },
  {
    id: "yung",
    name: "Yung-Yao Shen",
    role: "Chief Technology Officer",
    initials: "YS",
    color: "from-green-500 to-emerald-600",
    shortBio: "Architect of the systems that turn marketing data into reliable growth.",
    fullBio: `Yung-Yao Shen is the technical backbone of Instinct Marketing. As CTO, he designs and maintains the infrastructure that makes modern marketing automation possible.

With deep expertise in software development, data architecture, and AI integration, Yung-Yao builds the systems that allow Instinct Marketing to deliver at scale. From custom tracking solutions to automated lead nurturing pipelines, he ensures that technology serves strategy—not the other way around.

Yung-Yao is particularly focused on the practical application of artificial intelligence in marketing. While many companies are still figuring out how to use AI, he's already built tools that automate routine tasks, improve targeting accuracy, and give clients a measurable edge.

His philosophy is simple: technology should make marketing more effective, not more complicated. Every system he builds is designed to be robust, scalable, and most importantly—useful.`,
  },
  {
    id: "angelina",
    name: "Angelina Widmoser",
    role: "Creative Director",
    initials: "AW",
    color: "from-purple-500 to-pink-600",
    shortBio: "A new generation of creative—fluent in platforms, focused on outcomes.",
    fullBio: `Angelina Widmoser represents the next generation of marketing creative—one that's grown up alongside the platforms that now dominate attention.

As Creative Director, Angelina leads the visual and messaging strategy for Instinct Marketing clients. But unlike traditional creatives, her work is always grounded in performance. Every design decision, every headline, every visual element is evaluated by one standard: does it convert?

Angelina brings deep fluency in modern platforms—from social media to landing pages to email design. She understands how people actually consume content today, and she crafts creative that meets them where they are.

Her approach bridges the gap between art and analytics. She believes that creative work can be both beautiful and effective—and she proves it with every project. Under her direction, Instinct Marketing's creative output doesn't just look good. It delivers results.`,
  },
];

export function Team() {
  const [selectedMember, setSelectedMember] = useState<typeof team[0] | null>(null);

  return (
    <section id="team" className="py-20">
      <div className="container px-6 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
            Experience Where It Matters.{" "}
            <span className="text-primary">Execution Where It Counts.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our leadership team combines decades of experience with modern execution to ensure results aren't theoretical—they're real.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {team.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="glass-card p-6 rounded-lg border border-white/5 hover:border-primary/40 transition-all duration-300 cursor-pointer group relative overflow-hidden"
              onClick={() => setSelectedMember(member)}
              data-testid={`team-card-${member.id}`}
            >
              {/* Background gradient accent */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${member.color} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`} />
              
              <div className="flex items-start gap-4 relative">
                {/* Avatar with initials */}
                <motion.div 
                  className={`w-14 h-14 rounded-lg bg-gradient-to-br ${member.color} flex items-center justify-center flex-shrink-0`}
                  whileHover={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  <span className="font-display font-bold text-white text-lg">
                    {member.initials}
                  </span>
                </motion.div>
                
                <div className="flex-1">
                  <h3 className="font-display text-xl font-bold text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary font-mono text-xs tracking-wider uppercase mb-3">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground text-sm mb-3">
                    {member.shortBio}
                  </p>
                  <span className="inline-flex items-center text-primary text-sm group-hover:gap-2 transition-all">
                    Learn More <ArrowRight className="w-4 h-4 ml-1 group-hover:ml-2 transition-all" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        <Dialog open={!!selectedMember} onOpenChange={() => setSelectedMember(null)}>
          <DialogContent className="max-w-2xl bg-background/95 backdrop-blur-xl border-white/10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <DialogHeader>
                <div className="flex items-center gap-4 mb-2">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${selectedMember?.color} flex items-center justify-center`}>
                    <span className="font-display font-bold text-white">
                      {selectedMember?.initials}
                    </span>
                  </div>
                  <div>
                    <DialogTitle className="font-display text-2xl font-bold text-white">
                      {selectedMember?.name}
                    </DialogTitle>
                    <p className="text-primary font-mono text-xs tracking-wider uppercase">
                      {selectedMember?.role}
                    </p>
                  </div>
                </div>
              </DialogHeader>
              <div className="mt-4 text-muted-foreground leading-relaxed whitespace-pre-line text-sm">
                {selectedMember?.fullBio}
              </div>
            </motion.div>
          </DialogContent>
        </Dialog>
      </AnimatePresence>
    </section>
  );
}
