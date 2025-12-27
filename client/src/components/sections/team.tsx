import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const team = [
  {
    id: "bill",
    name: "Bill Broadbent",
    role: "Founder & CEO",
    initials: "BB",
    color: "from-primary to-blue-600",
    tagline: "30+ years building revenue-focused marketing systems",
    stats: ["Founded 2002", "Millions of leads generated", "Direct response pioneer"],
    summary: "Started in direct response marketing across TV, radio, and direct mail—where performance was measured in sales, not impressions. Among the first marketers buying ads online in the mid-1990s.",
    fullBio: "In 2002, Bill founded Instinct Marketing, recognizing that marketing was entering a new era—one where technology, data, and automation would determine who scaled and who stalled. Over 20+ years, Instinct has generated millions of leads, built integrated CRM and lead tracking systems, and continuously adapted through major shifts—from desktop to mobile, manual to automation, and now AI-powered systems. Bill's strength isn't chasing trends—it's recognizing them early and integrating them into proven systems that drive measurable growth.",
  },
  {
    id: "brian",
    name: "Brian Broadbent",
    role: "Chief Operating Officer",
    initials: "BB",
    color: "from-secondary to-orange-600",
    tagline: "Institutional-level financial discipline meets performance marketing",
    stats: ["$100M+ ad spend managed", "MBA from UT McCombs", "CFA Level III"],
    summary: "Career began in capital markets at Deutsche Bank, Goldman Sachs, and Highland Capital. Applies the same analytical rigor used to manage large portfolios to media buying and campaign optimization.",
    fullBio: "At Instinct Marketing, Brian oversees media buying and performance optimization, driving the generation of millions of leads primarily across Google's advertising ecosystem. His work emphasizes advanced attribution, lead scoring, and dynamic campaign structures designed to improve efficiency at scale. Brian's focus isn't traffic for traffic's sake—it's outcomes. Every campaign is treated like a portfolio, where data, performance feedback, and continuous optimization determine long-term returns.",
  },
  {
    id: "yung",
    name: "Yung-Yao Shen",
    role: "Chief Technology Officer",
    initials: "YS",
    color: "from-green-500 to-emerald-600",
    tagline: "Nearly two decades architecting marketing technology at scale",
    stats: ["Joined 2006", "MS Computer Science", "MS Mathematics"],
    summary: "Joined Instinct after IT consultancy roles at Cisco Systems and Interloper. Designs and maintains the infrastructure that powers modern marketing automation—from custom CRM to real-time reporting.",
    fullBio: "Yung-Yao has led the development of multiple custom CRM and lead management systems, integrating sophisticated lead tracking, click-to-dial and SMS workflows, and real-time data visibility. His systems are engineered for stability, precision, and longevity with infinitesimal downtime. He holds Master's degrees from UT Arlington (Computer Science) and UT Austin (Mathematics). He ensures the technology behind Instinct's marketing systems doesn't just function—it performs, endures, and measures what matters.",
  },
  {
    id: "angelina",
    name: "Angelina Widmoser",
    role: "Creative Director",
    initials: "AW",
    color: "from-purple-500 to-pink-600",
    tagline: "Next-gen creative leadership built on platform-native expertise",
    stats: ["250K+ social following", "Platform-native creator", "Conversion-focused design"],
    summary: "Grew up inside the platforms modern marketing is built on. Firsthand experience building audiences and creating content that drives engagement and action—not just attention.",
    fullBio: "At Instinct Marketing, Angelina bridges creative storytelling and conversion-focused design. Her work is informed by platform-native behavior, visual culture, and performance data—ensuring creative assets aren't just visually compelling, but strategically aligned with measurable outcomes. She brings a creator's intuition, a marketer's discipline, and a deep understanding of how modern audiences move from awareness to action.",
  },
];

export function Team() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="team" className="py-16">
      <div className="container px-6 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
            Meet the <span className="text-primary">Team</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Decades of experience combined with modern execution.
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
              className="glass-card rounded-xl border border-white/10 hover:border-white/20 transition-all relative overflow-hidden group"
              data-testid={`team-card-${member.id}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${member.color} opacity-[0.03] group-hover:opacity-[0.06] transition-opacity`} />
              <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${member.color}`} />
              
              <div className="p-6 relative">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${member.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                    <span className="font-display font-bold text-white text-lg">
                      {member.initials}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-xl font-bold text-white truncate">
                      {member.name}
                    </h3>
                    <p className="text-primary font-mono text-xs tracking-wider uppercase">
                      {member.role}
                    </p>
                  </div>
                </div>

                <p className="text-white font-medium text-sm mb-4 leading-relaxed">
                  {member.tagline}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {member.stats.map((stat, i) => (
                    <span 
                      key={i} 
                      className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-white/70 border border-white/10"
                    >
                      {stat}
                    </span>
                  ))}
                </div>

                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  {member.summary}
                </p>

                <button
                  onClick={() => setExpanded(expanded === member.id ? null : member.id)}
                  className="flex items-center gap-1 text-primary text-sm font-medium hover:text-primary/80 transition-colors"
                  data-testid={`expand-${member.id}`}
                >
                  {expanded === member.id ? (
                    <>Show less <ChevronUp className="w-4 h-4" /></>
                  ) : (
                    <>Read more <ChevronDown className="w-4 h-4" /></>
                  )}
                </button>

                <motion.div
                  initial={false}
                  animate={{ 
                    height: expanded === member.id ? "auto" : 0,
                    opacity: expanded === member.id ? 1 : 0 
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="text-white/60 text-sm leading-relaxed pt-4 border-t border-white/10 mt-4">
                    {member.fullBio}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
