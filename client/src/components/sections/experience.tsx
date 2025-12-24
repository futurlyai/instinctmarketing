import { motion } from "framer-motion";
import { EditableText, EditableImage } from "@/components/editor/editable";
import speakerImage from "@assets/stock_images/man_speaking_to_larg_214fee7f.jpg";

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
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-white/10">
              <EditableImage
                id="experience-image"
                src={speakerImage}
                alt="Marketing expertise"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-primary/20 w-full h-full rounded-lg -z-10" />
          </motion.div>

          {/* Content Side */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center lg:text-left mb-8"
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
                <EditableText 
                  id="experience-headline" 
                  defaultContent={`Experience Isn't Old-School. <span class="text-secondary">It's an Advantage.</span>`}
                />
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
              
              <div className="py-4 space-y-3">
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
              
              <p className="text-primary font-semibold">
                We recognize patterns.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
