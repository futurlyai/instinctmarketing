import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditableText, EditableImage } from "@/components/editor/editable";
import journeyImg from "@assets/stock_images/man_speaking_to_larg_214fee7f.jpg";

export function Journey() {
  return (
    <section className="py-24 bg-black">
      <div className="container px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-[2.5rem] overflow-hidden">
              <EditableImage 
                id="journey-image"
                src={journeyImg}
                alt="Speaker on stage"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <div className="mb-6">
              <span className="text-white font-medium text-sm tracking-wide">
                <EditableText id="journey-label" defaultContent="Innovate" />
              </span>
            </div>
            
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-[1.1]">
              <EditableText 
                id="journey-title" 
                defaultContent="Our Journey: From Visionaries to Innovators" 
              />
            </h2>
            
            <div className="text-gray-400 text-lg leading-relaxed mb-10 max-w-xl">
              <EditableText 
                id="journey-desc" 
                defaultContent="Founded by a team of marketing pioneers, we have evolved over two decades to stay ahead of industry trends. Our commitment to integrating AI into our services reflects our belief in harnessing technology to drive exceptional results for our clients." 
              />
            </div>
            
            <div className="flex items-center gap-8">
              <Button 
                className="bg-white hover:bg-gray-200 text-black font-semibold rounded-lg px-8 py-6 h-auto text-base"
              >
                <EditableText id="journey-btn-primary" defaultContent="Learn More" />
              </Button>
              
              <Button 
                variant="ghost" 
                className="text-white hover:bg-transparent hover:text-primary p-0 h-auto text-base font-medium group"
              >
                <span className="flex items-center gap-2">
                  <EditableText id="journey-btn-secondary" defaultContent="Join Us" />
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}