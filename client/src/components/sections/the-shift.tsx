import { motion } from "framer-motion";

export function TheShift() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Decorative circuit lines */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="circuitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <motion.line 
            x1="0" y1="20%" x2="100%" y2="20%" 
            stroke="url(#circuitGrad)" 
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2 }}
          />
          <motion.line 
            x1="0" y1="80%" x2="100%" y2="80%" 
            stroke="url(#circuitGrad)" 
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.3 }}
          />
        </svg>
      </div>

      <div className="container mx-auto px-6 max-w-4xl relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
            The Future Isn't Scary.{" "}
            <span className="text-secondary drop-shadow-[0_0_10px_rgba(249,115,22,0.5)]">Standing Still Is.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="space-y-6 text-lg text-muted-foreground leading-relaxed"
        >
          <p>Technology has never stopped moving—and neither have we.</p>
          
          <p>
            Every major shift in marketing has created winners and losers. Not because the tools were complicated, but because some businesses hesitated while others adapted.
          </p>
          
          <p className="text-white font-semibold">AI is no different.</p>
          
          <motion.div 
            className="py-6 border-l-4 border-secondary pl-6 my-8 relative"
            whileInView={{ 
              boxShadow: ["0 0 0px rgba(249,115,22,0)", "0 0 20px rgba(249,115,22,0.2)", "0 0 0px rgba(249,115,22,0)"]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <p className="text-xl text-white">
              The real risk isn't artificial intelligence.
              <br />
              <span className="text-secondary">The real risk is watching it happen from the sidelines.</span>
            </p>
          </motion.div>
          
          <p>
            We use modern technology to give our clients an advantage—automating what should be automated, optimizing what should be optimized, and amplifying what already works.
          </p>
          
          <p className="text-white text-xl pt-4 text-center">
            You don't need to fear the future.
            <br />
            <span className="text-primary drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]">You just need a partner who knows how to use it.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
