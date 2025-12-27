import { motion } from "framer-motion";

const team = [
  {
    id: "bill",
    name: "Bill Broadbent",
    role: "Founder & CEO",
    initials: "BB",
    color: "from-primary to-blue-600",
    bio: [
      "Bill Broadbent has been building revenue-focused marketing systems for more than three decades—long before \"digital marketing\" became an industry.",
      "He began his career in direct response marketing, working across TV, radio, and direct mail, where performance wasn't measured in impressions—but in sales. That foundation shaped his entire approach to marketing: results first, always.",
      "In the mid-1990s, Bill was among the earliest marketers buying ads online, experimenting with digital channels when most businesses were still skeptical of the internet's role in growth. Around the same time, he began building custom CRM systems to track leads, attribution, and sales outcomes—years before CRM software became mainstream.",
      "In 2002, Bill founded Instinct Marketing, recognizing that marketing was entering a new era—one where technology, data, and automation would determine who scaled and who stalled.",
    ],
    highlights: [
      "Generated millions of leads for businesses across industries",
      "Built and refined integrated CRM and lead tracking systems",
      "Continuously adapted through major shifts—desktop to mobile, manual to automation, and now AI-powered systems",
      "Helped long-term clients grow by focusing on what actually converts",
    ],
    closing: "For businesses navigating an increasingly complex, AI-driven landscape, Bill brings something rare: experience, clarity, and a track record of adaptation that spans decades.",
  },
  {
    id: "brian",
    name: "Brian Broadbent",
    role: "Chief Operating Officer",
    initials: "BB",
    color: "from-secondary to-orange-600",
    bio: [
      "Brian Broadbent brings institutional-level financial discipline to performance marketing.",
      "With a background in finance, an MBA from University of Texas McCombs School of Business, and having completed Level III of the CFA program, Brian began his career in the capital markets, working in highly quantitative environments at firms such as Deutsche Bank, Goldman Sachs and Highland Capital.",
      "Where others see media buying as creative experimentation, Brian applies the same analytical rigor used to manage large portfolios—focusing on probabilities, capital allocation, and measurable returns. Early on, he recognized the opportunity to connect financial analysis, data modeling, and performance marketing into a single, accountable system.",
      "At Instinct Marketing, Brian oversees media buying and performance optimization, managing more than $100 million in cumulative ad spend and driving the generation of millions of leads, primarily across Google's advertising ecosystem.",
    ],
    highlights: [
      "Advanced attribution and lead scoring systems",
      "Dynamic campaign structures designed for efficiency at scale",
      "Every campaign treated like a portfolio with data-driven optimization",
      "Institutional financial discipline applied to marketing execution",
    ],
    closing: "Brian's focus isn't traffic for traffic's sake—it's outcomes. Every dollar spent is intentional, accountable, and aligned with sustainable growth.",
  },
  {
    id: "yung",
    name: "Yung-Yao Shen",
    role: "Chief Technology Officer",
    initials: "YS",
    color: "from-green-500 to-emerald-600",
    bio: [
      "Yung-Yao Shen is the architectural backbone behind Instinct Marketing's technology and data infrastructure.",
      "He joined Instinct in 2006 after working in IT consultancy roles with organizations such as Cisco Systems and Interloper, where he designed and implemented advanced, scalable systems. Early in his career, Yung-Yao led the development of a dynamic e-commerce platform that replaced a static legacy system—fundamentally changing the business model and significantly increasing revenue.",
      "At Instinct Marketing, Yung-Yao has spent nearly two decades designing, building, and refining the technology that powers performance at scale.",
      "He holds a Master's degree in Computer Science from the University of Texas at Arlington and a Master's degree in Mathematics from the University of Texas at Austin, combining deep technical knowledge with rigorous analytical thinking.",
    ],
    highlights: [
      "Sophisticated lead tracking and attribution systems",
      "Click-to-dial and SMS communication workflows",
      "Real-time data visibility and reporting",
      "Actionable measurement connecting marketing to outcomes",
    ],
    closing: "Yung-Yao's systems are engineered for stability, precision, and longevity. He ensures the technology behind Instinct's marketing systems doesn't just function—it performs, endures, and measures what matters.",
  },
  {
    id: "angelina",
    name: "Angelina Widmoser",
    role: "Creative Director",
    initials: "AW",
    color: "from-purple-500 to-pink-600",
    bio: [
      "Angelina Widmoser represents the next generation of creative leadership—one that grew up inside the platforms modern marketing is built on.",
      "With a combined social following of over 250,000, Angelina has firsthand experience building audiences, shaping brand identity, and creating content that doesn't just get attention—but drives engagement and action. She understands how people actually consume content today, because she's lived it in real time.",
      "At Instinct Marketing, Angelina bridges creative storytelling and conversion-focused design. Her work is informed by platform-native behavior, visual culture, and performance data—ensuring creative assets aren't just visually compelling, but strategically aligned with measurable outcomes.",
    ],
    highlights: [
      "250,000+ combined social following",
      "Platform-native content strategy",
      "Conversion-focused creative design",
      "Bridge between storytelling and performance",
    ],
    closing: "Angelina brings a creator's intuition, a marketer's discipline, and a deep understanding of how modern audiences move from awareness to action.",
  },
];

export function Team() {
  return (
    <section id="team" className="py-16">
      <div className="container px-6 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
            Experience Where It Matters.{" "}
            <span className="text-primary">Execution Where It Counts.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our leadership team combines decades of experience with modern execution to ensure results aren't theoretical—they're real.
          </p>
        </motion.div>

        <div className="space-y-16">
          {team.map((member, index) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 md:p-10 rounded-xl border border-white/10 relative overflow-hidden"
              data-testid={`team-card-${member.id}`}
            >
              <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${member.color} opacity-5 blur-3xl pointer-events-none`} />
              
              <header className="flex items-center gap-5 mb-6 pb-6 border-b border-white/10">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${member.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                  <span className="font-display font-bold text-white text-xl">
                    {member.initials}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-white">
                    {member.name}
                  </h3>
                  <p className="text-primary font-mono text-sm tracking-wider uppercase mt-1">
                    {member.role}
                  </p>
                </div>
              </header>

              <div className="space-y-4 mb-6">
                {member.bio.map((paragraph, i) => (
                  <p key={i} className="text-white/80 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="bg-white/5 rounded-lg p-5 mb-6">
                <ul className="grid md:grid-cols-2 gap-3">
                  {member.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${member.color} mt-2 flex-shrink-0`} />
                      <span className="text-white/70">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-primary/90 italic border-l-2 border-primary/40 pl-4">
                {member.closing}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
