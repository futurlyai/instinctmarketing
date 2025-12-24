import { Navbar } from "@/components/layout/navbar";
import { Seo } from "@/components/layout/seo";
import { Hero } from "@/components/sections/hero";
import { Team } from "@/components/sections/team";
import { Contact } from "@/components/sections/contact";
import { ContentSection } from "@/components/sections/content-section";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Seo />
      <Navbar />
      <main>
        <Hero />
        
        <ContentSection
          id="shift"
          title="The Future Isn’t Scary. Standing Still Is."
          subtitle="Technology as an Advantage"
        >
            <>
              <p className="mb-6">
                Technology has never stopped moving—and neither have we.
              </p>
              <p className="mb-6">
                Every major shift in marketing has created winners and losers. Not because the tools were complicated, but because some businesses hesitated while others adapted.
              </p>
              <p className="mb-6 text-white font-medium">
                AI is no different.
              </p>
              <p className="mb-6">
                The real risk isn’t artificial intelligence. The real risk is watching it happen from the sidelines.
              </p>
              <p className="mb-6">
                We use modern technology to give our clients an advantage—automating what should be automated, optimizing what should be optimized, and amplifying what already works.
              </p>
              <p>
                You don’t need to fear the future. You just need a partner who knows how to use it.
              </p>
            </>
        </ContentSection>

        <ContentSection
          id="positioning"
          title="Don’t Be a Spectator. Be a Participant."
          subtitle="Active vs Passive"
          align="center"
          className="bg-white/5"
          list={[
            "Capture and qualify leads faster",
            "Follow up intelligently across channels",
            "Improve conversion rates without increasing ad spend",
            "Make data-driven decisions instead of emotional ones"
          ]}
        >
            <>
              <p className="mb-6">
                AI isn’t replacing businesses. It’s replacing businesses that refuse to evolve.
              </p>
              <p className="mb-6">
                The companies winning right now aren’t chasing every new tool—they’re integrating AI intentionally into proven systems.
              </p>
              <p className="mb-8">
                We help our clients:
              </p>
            </>
        </ContentSection>

        <ContentSection
          id="experience"
          title="Experience Isn’t Old-School. It’s an Advantage."
          list={[
            "From print and desktop websites",
            "To search engines and paid media",
            "To social platforms",
            "To mobile-first experiences driven by smartphones",
            "And now, to AI-powered marketing systems"
          ]}
        >
            <>
              <p className="mb-6">
                We didn’t discover digital marketing last year. We were building lead generation systems in the mid-90s—when digital marketing was experimental, desktop-only, and anything but predictable.
              </p>
              <p className="mb-6">
                Since then, we’ve adapted through every major shift:
              </p>
            </>
        </ContentSection>
        
        <div className="container mx-auto px-6 max-w-4xl text-lg text-muted-foreground leading-relaxed pb-24">
           <p className="mb-6">
              Each transition didn’t just introduce new tools. It changed how people behave—and how businesses need to convert attention into action.
            </p>
            <p>
              Because we’ve lived through these shifts, we don’t chase trends. We recognize patterns. That experience allows us to see what lasts, what fades, and what actually drives growth.
            </p>
        </div>

        <ContentSection
          id="convert"
          title="Designed to Convert—Not Just to Impress."
          className="bg-gradient-to-br from-primary/10 to-transparent border-y border-white/5"
          list={[
            "Conversion psychology",
            "Mobile-first behavior",
            "Clear messaging hierarchy",
            "Speed, clarity, and intent"
          ]}
        >
            <>
              <p className="mb-6">
                A beautiful website that doesn’t convert is just expensive decoration. We design with one priority: results.
              </p>
              <p className="mb-6">
                Every page, layout, and interaction is built to guide users toward action—whether that’s calling, booking, opting in, or buying.
              </p>
              <p className="mb-8">
                Our approach combines:
              </p>
            </>
        </ContentSection>
        
        <div className="container mx-auto px-6 py-12 text-center max-w-2xl">
          <p className="text-xl md:text-2xl font-display font-bold text-white">
            Looking good matters. But converting matters more.
          </p>
        </div>

        <ContentSection
          id="success"
          title="We Measure Success in Decades—Not Campaigns."
          align="center"
          list={[
            "Transition from desktop to mobile-first audiences",
            "Adapt messaging as attention spans changed",
            "Rebuild systems as platforms evolved",
            "Integrate AI without losing the human element"
          ]}
        >
            <>
              <p className="mb-6">
                Some of our best clients have been with us for over 20 years. Not because marketing stayed the same—but because we evolved together.
              </p>
              <p className="mb-8">
                We’ve helped businesses:
              </p>
            </>
        </ContentSection>
        
        <div className="container mx-auto px-6 text-center max-w-3xl pb-24 text-lg text-muted-foreground">
           <p>
             When you work with us, you’re not hiring a vendor. You’re gaining a partner who understands how growth actually happens over time.
           </p>
        </div>

        <Team />

        <ContentSection
          id="danger"
          title="Marketing Is Too Complex to Learn the Hard Way."
          className="bg-red-500/5 border-y border-red-500/20"
          list={[
            "Multi-device behavior",
            "Conversion-centric design",
            "Funnel architecture",
            "Data interpretation",
            "Automation logic",
            "And knowing where not to overcomplicate things"
          ]}
        >
            <>
              <p className="mb-6">
                Modern marketing isn’t just ads and clicks. It’s:
              </p>
            </>
        </ContentSection>
        
        <div className="container mx-auto px-6 py-12 text-center max-w-3xl text-lg text-muted-foreground">
          <p className="mb-4">
             Trying to navigate all of this without experience is expensive—and usually unnecessary.
          </p>
          <p>
            We’ve already adapted through the hardest transitions. You don’t have to learn them twice.
          </p>
        </div>

        <Contact />
      </main>
    </div>
  );
}