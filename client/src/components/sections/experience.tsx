import { motion } from "framer-motion";

const shifts = [
  "From print and desktop websites",
  "To search engines and paid media",
  "To social platforms",
  "To mobile-first experiences driven by smartphones",
  "And now, to AI-powered marketing systems",
];

export function Experience() {
  return (
    <section id="how-we-work" className="py-24 relative border-t border-white/5">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 text-white">
            Experience Isn't Old-School.{" "}
            <span className="text-secondary">It's an Advantage.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="space-y-6 text-lg text-muted-foreground leading-relaxed"
        >
          <p>
            We didn't discover digital marketing last year.
          </p>
          
          <p className="text-white">
            We were building lead generation systems in the mid-90s—when digital marketing was experimental, desktop-only, and anything but predictable.
          </p>
          
          <p>
            Since then, we've adapted through every major shift:
          </p>
          
          <div className="py-6 space-y-3">
            {shifts.map((shift, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                <span className="text-white">{shift}</span>
              </motion.div>
            ))}
          </div>
          
          <p>
            Each transition didn't just introduce new tools.
            <br />
            <span className="text-white">It changed how people behave—and how businesses need to convert attention into action.</span>
          </p>
          
          <p>
            Because we've lived through these shifts, we don't chase trends.
            <br />
            <span className="text-primary font-semibold">We recognize patterns.</span>
          </p>
          
          <p className="text-white text-xl pt-4">
            That experience allows us to see what lasts, what fades, and what actually drives growth.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
