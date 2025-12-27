import { motion } from "framer-motion";

const team = [
  {
    id: "bill",
    name: "Bill Broadbent",
    role: "Founder & CEO",
    initials: "BB",
    color: "primary",
    gradient: "from-primary/20 to-transparent",
    bio: "30+ years building revenue-focused marketing systems. Started in direct response marketing—TV, radio, direct mail—where performance was measured in sales, not impressions. Among the first marketers buying ads online in the mid-1990s. Founded Instinct Marketing in 2002. Has generated millions of leads and built integrated CRM systems that connect marketing directly to sales.",
  },
  {
    id: "brian",
    name: "Brian Broadbent",
    role: "Chief Operating Officer",
    initials: "BB",
    color: "secondary",
    gradient: "from-secondary/20 to-transparent",
    bio: "Institutional-level financial discipline applied to performance marketing. MBA from UT McCombs, CFA Level III. Career began at Deutsche Bank, Goldman Sachs, and Highland Capital. Manages $100M+ in cumulative ad spend. Treats every campaign like a portfolio—data-driven, accountable, optimized for long-term returns.",
  },
  {
    id: "yung",
    name: "Yung-Yao Shen",
    role: "Chief Technology Officer",
    initials: "YS",
    color: "emerald-500",
    gradient: "from-emerald-500/20 to-transparent",
    bio: "Nearly two decades architecting marketing technology at scale. Joined Instinct in 2006 after roles at Cisco Systems and Interloper. Master's degrees in Computer Science and Mathematics. Builds custom CRM, lead tracking, real-time reporting, and automation systems engineered for stability, precision, and longevity.",
  },
  {
    id: "angelina",
    name: "Angelina Widmoser",
    role: "Creative Director",
    initials: "AW",
    color: "purple-500",
    gradient: "from-purple-500/20 to-transparent",
    bio: "Next-gen creative leadership with platform-native expertise. 250K+ combined social following. Bridges creative storytelling and conversion-focused design. Creates content informed by platform behavior, visual culture, and performance data—strategically aligned with measurable outcomes.",
  },
];

export function Team() {
  return (
    <section id="team" className="py-16">
      <div className="container px-6 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-white">
            Meet the <span className="text-primary">Team</span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {team.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`flex flex-col md:flex-row items-center gap-6 p-6 rounded-2xl bg-gradient-to-r ${member.gradient} border border-white/5`}
              data-testid={`team-card-${member.id}`}
            >
              <div className={`w-20 h-20 rounded-2xl bg-${member.color} flex items-center justify-center flex-shrink-0`}
                style={{ 
                  background: member.color === 'primary' ? 'var(--primary)' : 
                             member.color === 'secondary' ? 'var(--secondary)' :
                             member.color === 'emerald-500' ? '#10b981' : '#a855f7'
                }}
              >
                <span className="font-display font-bold text-white text-2xl">
                  {member.initials}
                </span>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-display text-2xl font-bold text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-primary font-mono text-sm tracking-wider uppercase mb-3">
                  {member.role}
                </p>
                <p className="text-white/70 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
