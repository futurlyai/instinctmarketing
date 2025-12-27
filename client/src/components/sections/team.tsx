import { motion } from "framer-motion";

const team = [
  {
    id: "bill",
    name: "Bill Broadbent",
    role: "Founder & CEO",
    initials: "BB",
    color: "#3b82f6",
    paragraphs: [
      "Bill Broadbent has been building revenue-focused marketing systems for more than three decades—long before \"digital marketing\" became an industry.",
      "He began his career in direct response marketing, working across TV, radio, and direct mail, where performance wasn't measured in impressions—but in sales. That foundation shaped his entire approach to marketing: results first, always.",
      "In the mid-1990s, Bill was among the earliest marketers buying ads online, experimenting with digital channels when most businesses were still skeptical of the internet's role in growth. Around the same time, he began building custom CRM systems to track leads, attribution, and sales outcomes—years before CRM software became mainstream.",
      "In 2002, Bill founded Instinct Marketing, recognizing that marketing was entering a new era—one where technology, data, and automation would determine who scaled and who stalled.",
    ],
    bullets: [
      "Generated millions of leads for businesses across industries",
      "Built and refined integrated CRM and lead tracking systems to connect marketing directly to sales",
      "Continuously adapted through major shifts—from desktop to mobile, from manual follow-up to automation, and now into AI-powered systems",
      "Helped long-term clients grow and scale by focusing on what actually converts—not what simply looks good",
    ],
    closing: "For businesses navigating an increasingly complex, AI-driven landscape, Bill brings something rare: experience, clarity, and a track record of adaptation that spans decades.",
  },
  {
    id: "brian",
    name: "Brian Broadbent",
    role: "Chief Operating Officer",
    initials: "BB",
    color: "#f97316",
    paragraphs: [
      "Brian Broadbent brings institutional-level financial discipline to performance marketing.",
      "With a background in finance, an MBA from University of Texas McCombs School of Business, and having completed Level III of the CFA program, Brian began his career in the capital markets, working in highly quantitative environments at firms such as Deutsche Bank, Goldman Sachs and Highland Capital.",
      "Where others see media buying as creative experimentation, Brian applies the same analytical rigor used to manage large portfolios—focusing on probabilities, capital allocation, and measurable returns.",
      "At Instinct Marketing, Brian oversees media buying and performance optimization, managing more than $100 million in cumulative ad spend and driving the generation of millions of leads, primarily across Google's advertising ecosystem.",
    ],
    bullets: [
      "Advanced attribution and lead scoring systems",
      "Dynamic campaign structures designed to improve efficiency at scale",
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
    color: "#10b981",
    paragraphs: [
      "Yung-Yao Shen is the architectural backbone behind Instinct Marketing's technology and data infrastructure.",
      "He joined Instinct in 2006 after working in IT consultancy roles with organizations such as Cisco Systems and Interloper, where he designed and implemented advanced, scalable systems.",
      "At Instinct Marketing, Yung-Yao has spent nearly two decades designing, building, and refining the technology that powers performance at scale.",
      "He holds a Master's degree in Computer Science from the University of Texas at Arlington and a Master's degree in Mathematics from the University of Texas at Austin.",
    ],
    bullets: [
      "Sophisticated lead tracking and attribution",
      "Click-to-dial and SMS communication workflows",
      "Real-time data visibility and reporting",
      "Actionable measurement that connects marketing activity directly to outcomes",
    ],
    closing: "He ensures the technology behind Instinct's marketing systems doesn't just function—it performs, endures, and measures what matters.",
  },
  {
    id: "angelina",
    name: "Angelina Widmoser",
    role: "Creative Director",
    initials: "AW",
    color: "#a855f7",
    paragraphs: [
      "Angelina Widmoser represents the next generation of creative leadership—one that grew up inside the platforms modern marketing is built on.",
      "With a combined social following of over 250,000, Angelina has firsthand experience building audiences, shaping brand identity, and creating content that doesn't just get attention—but drives engagement and action.",
      "At Instinct Marketing, Angelina bridges creative storytelling and conversion-focused design. Her work is informed by platform-native behavior, visual culture, and performance data.",
    ],
    bullets: null,
    closing: "Angelina brings a creator's intuition, a marketer's discipline, and a deep understanding of how modern audiences move from awareness to action.",
  },
];

export function Team() {
  return (
    <section id="team" className="py-12">
      <div className="container px-6 mx-auto max-w-3xl">
        <div className="space-y-20">
          {team.map((member, index) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.05 }}
              data-testid={`team-card-${member.id}`}
            >
              <header className="flex items-center gap-4 mb-6">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: member.color }}
                >
                  <span className="font-display font-bold text-white text-xl">
                    {member.initials}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-white">
                    {member.name}
                  </h3>
                  <p className="text-sm tracking-wider uppercase" style={{ color: member.color }}>
                    {member.role}
                  </p>
                </div>
              </header>

              <div className="space-y-4 text-white/80 leading-relaxed">
                {member.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {member.bullets && (
                <ul className="mt-6 space-y-2">
                  {member.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3 text-white/70">
                      <span 
                        className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                        style={{ backgroundColor: member.color }}
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

              <p className="mt-6 text-white/90 font-medium italic border-l-2 pl-4" style={{ borderColor: member.color }}>
                {member.closing}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
