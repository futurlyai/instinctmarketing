import { motion } from "framer-motion";

export function TheShift() {
  return (
    <section className="py-24 relative border-t border-white/5">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 text-white">
            The Future Isn't Scary.{" "}
            <span className="text-secondary">Standing Still Is.</span>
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
            Technology has never stopped moving—and neither have we.
          </p>
          
          <p>
            Every major shift in marketing has created winners and losers. Not because the tools were complicated, but because some businesses hesitated while others adapted.
          </p>
          
          <p className="text-white font-semibold">
            AI is no different.
          </p>
          
          <div className="py-6 border-l-4 border-secondary pl-6 my-8">
            <p className="text-xl text-white">
              The real risk isn't artificial intelligence.
              <br />
              <span className="text-secondary">The real risk is watching it happen from the sidelines.</span>
            </p>
          </div>
          
          <p>
            We use modern technology to give our clients an advantage—automating what should be automated, optimizing what should be optimized, and amplifying what already works.
          </p>
          
          <p className="text-white text-xl pt-4">
            You don't need to fear the future.
            <br />
            You just need a partner who knows how to use it.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
