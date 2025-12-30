import { Navbar } from "@/components/layout/navbar";
import { Seo } from "@/components/layout/seo";
import { Team } from "@/components/sections/team";
import { Contact } from "@/components/sections/contact";
import { motion } from "framer-motion";
import teamMeetingImg from "@assets/stock_images/business_team_meetin_cabaf199.jpg";

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Seo title="About Us | Instinct Marketing" description="Meet the team bridging human expertise and artificial intelligence." />
      <Navbar />
      <main className="pt-10">
        <div className="container px-6 mx-auto pt-16 pb-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-7xl font-bold mb-6 text-white"
          >
            ABOUT <span className="text-primary">US</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12"
          >
            We are the bridge between human expertise and artificial intelligence.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto mb-16 rounded-2xl overflow-hidden border border-white/10"
          >
            <img 
              src={teamMeetingImg} 
              alt="Team collaboration" 
              className="w-full h-64 md:h-80 object-cover"
            />
          </motion.div>
        </div>
        <Team />
        <Contact />
      </main>
    </div>
  );
}
