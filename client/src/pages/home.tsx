import { Navbar } from "@/components/layout/navbar";
import { Seo } from "@/components/layout/seo";
import { Hero } from "@/components/sections/hero";
import { Team } from "@/components/sections/team";
import { ContentSection } from "@/components/sections/content-section";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Seo />
      <Navbar />
      <main>
        <Hero />
        
        {/* SECTION: THE SHIFT */}
        <ContentSection 
          title="The Future Isn’t Scary. Standing Still Is." 
          subtitle="Technology has never stopped moving—and neither have we."
          align="left"
        >
          <p>Every major shift in marketing has created winners and losers. Not because the tools were complicated, but because some businesses hesitated while others adapted.</p>
          <p>AI is no different.</p>
          <p className="text-white font-bold">The real risk isn’t artificial intelligence. The real risk is watching it happen from the sidelines.</p>
          <p>We use modern technology to give our clients an advantage—automating what should be automated, optimizing what should be optimized, and amplifying what already works.</p>
          <p>You don’t need to fear the future. You just need a partner who knows how to use it.</p>
        </ContentSection>

        {/* SECTION: AI POSITIONING */}
        <ContentSection 
          title="Don’t Be a Spectator. Be a Participant."
          subtitle="AI isn’t replacing businesses. It’s replacing businesses that refuse to evolve."
          align="left"
          variant="alternate"
        >
          <p className="mb-6">The companies winning right now aren’t chasing every new tool—they’re integrating AI intentionally into proven systems.</p>
          <p className="mb-4 text-white font-medium">We help our clients:</p>
          <ul className="space-y-2 list-disc pl-5 marker:text-primary">
            <li>Capture and qualify leads faster</li>
            <li>Follow up intelligently across channels</li>
            <li>Improve conversion rates without increasing ad spend</li>
            <li>Make data-driven decisions instead of emotional ones</li>
          </ul>
          <p className="mt-6 font-bold text-white">This isn’t about jumping on trends. It’s about using technology with purpose.</p>
        </ContentSection>

        {/* SECTION: EXPERIENCE & ADAPTATION */}
        <ContentSection 
          title="Experience Isn’t Old-School. It’s an Advantage."
          align="left"
        >
          <p>We didn’t discover digital marketing last year.</p>
          <p>We were building lead generation systems in the mid-90s—when digital marketing was experimental, desktop-only, and anything but predictable.</p>
          <p className="mb-4 mt-6 text-white font-medium">Since then, we’ve adapted through every major shift:</p>
          <ul className="space-y-2 list-disc pl-5 marker:text-secondary">
            <li>From print and desktop websites</li>
            <li>To search engines and paid media</li>
            <li>To social platforms</li>
            <li>To mobile-first experiences driven by smartphones</li>
            <li>And now, to AI-powered marketing systems</li>
          </ul>
          <p className="mt-6">Each transition didn’t just introduce new tools. It changed how people behave—and how businesses need to convert attention into action.</p>
          <p className="font-bold text-white">Because we’ve lived through these shifts, we don’t chase patterns. We recognize them.</p>
          <p>That experience allows us to see what lasts, what fades, and what actually drives growth.</p>
        </ContentSection>

        {/* SECTION: DESIGNED TO CONVERT */}
        <ContentSection 
          title="Designed to Convert—Not Just to Impress."
          align="left"
          variant="alternate"
        >
          <p>A beautiful website that doesn’t convert is just expensive decoration.</p>
          <p className="text-xl text-white font-bold my-4">We design with one priority: results.</p>
          <p>Every page, layout, and interaction is built to guide users toward action—whether that’s calling, booking, opting in, or buying.</p>
          <p className="mb-4 mt-6 text-white font-medium">Our approach combines:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-primary rounded-full" /> Conversion psychology</div>
             <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-primary rounded-full" /> Mobile-first behavior</div>
             <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-primary rounded-full" /> Clear messaging hierarchy</div>
             <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-primary rounded-full" /> Speed, clarity, and intent</div>
          </div>
          <p className="mt-6 font-bold text-white">Looking good matters. But converting matters more.</p>
        </ContentSection>

         {/* SECTION: LONG-TERM CLIENT SUCCESS */}
        <ContentSection 
          title="We Measure Success in Decades—Not Campaigns."
          align="left"
        >
          <p>Some of our best clients have been with us for over 20 years. Not because marketing stayed the same—but because we evolved together.</p>
          <p className="mb-4 mt-6 text-white font-medium">We’ve helped businesses:</p>
          <ul className="space-y-2 list-disc pl-5 marker:text-primary">
            <li>Transition from desktop to mobile-first audiences</li>
            <li>Adapt messaging as attention spans changed</li>
            <li>Rebuild systems as platforms evolved</li>
            <li>Integrate AI without losing the human element</li>
          </ul>
          <p className="mt-6 font-bold text-white">When you work with us, you’re not hiring a vendor. You’re gaining a partner who understands how growth actually happens over time.</p>
        </ContentSection>

        {/* SECTION: OUR TEAM */}
        <Team />

        {/* SECTION: THE DANGER OF GOING IT ALONE */}
        <ContentSection 
          title="Marketing Is Too Complex to Learn the Hard Way."
          align="left"
          variant="alternate"
        >
          <p>Modern marketing isn’t just ads and clicks.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
             <div className="bg-black/20 p-4 rounded-lg border border-white/5">Multi-device behavior</div>
             <div className="bg-black/20 p-4 rounded-lg border border-white/5">Conversion-centric design</div>
             <div className="bg-black/20 p-4 rounded-lg border border-white/5">Funnel architecture</div>
             <div className="bg-black/20 p-4 rounded-lg border border-white/5">Data interpretation</div>
             <div className="bg-black/20 p-4 rounded-lg border border-white/5">Automation logic</div>
             <div className="bg-black/20 p-4 rounded-lg border border-white/5">Knowing where not to overcomplicate</div>
          </div>
          <p>Trying to navigate all of this without experience is expensive—and usually unnecessary.</p>
          <p className="font-bold text-white">We’ve already adapted through the hardest transitions. You don’t have to learn them twice.</p>
        </ContentSection>

        {/* FINAL CLOSE */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-secondary/5" />
          <div className="container px-6 mx-auto text-center relative z-10">
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 text-white">
              Guided by Experience. <br /><span className="text-primary">Powered by Technology.</span>
            </h2>
            <div className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-12 space-y-4">
              <p>Marketing will continue to evolve. Tools will change. Platforms will rise and fall.</p>
              <p>What won’t change is the need for clear strategy, proven systems, smart execution, and partners who understand both the past and the future.</p>
              <p className="font-bold text-white">We help businesses move forward—without panic, without guesswork, and without standing still.</p>
            </div>
            
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white h-16 px-12 text-xl rounded-none font-bold tracking-wide">
              <Link href="/initiate">
                Let’s Build What’s Next <ArrowRight className="ml-2 w-6 h-6" />
              </Link>
            </Button>
          </div>
        </section>

      </main>
    </div>
  );
}