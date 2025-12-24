import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <section className="py-24 relative border-t border-white/5">
      <div className="container px-6 mx-auto text-center">
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">Ready to Evolve?</h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-12">
          Join the leaders in marketing innovation. Contact us today to schedule your free consultation.
        </p>

        <div className="max-w-md mx-auto glass-card p-8 rounded-2xl">
          <form className="space-y-4 text-left">
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">Email Address</label>
              <Input type="email" placeholder="you@company.com" className="bg-black/20 border-white/10 text-white focus:border-primary/50" />
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">Message</label>
              <Textarea placeholder="Tell us about your goals..." className="bg-black/20 border-white/10 text-white focus:border-primary/50 min-h-[100px]" />
            </div>
            <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6">
              Get Your Free Strategy Audit
            </Button>
          </form>
        </div>
      </div>
      
      <footer className="mt-20 pt-8 border-t border-white/5 text-center text-sm text-muted-foreground">
        <p>© 2025 Instinct Marketing. All rights reserved.</p>
      </footer>
    </section>
  );
}