import { motion } from "framer-motion";
import { EditableText } from "@/components/editor/editable";

export function Recognition() {
  return (
    <section className="py-12 bg-gradient-to-r from-primary/10 via-background to-secondary/10 border-y border-white/10">
      <div className="container px-6 mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight uppercase leading-tight">
            <EditableText 
              id="recognition-text" 
              defaultContent="Proudly recognized by Inc. as one of the fastest-growing companies in America." 
            />
          </h2>
        </motion.div>
      </div>
    </section>
  );
}