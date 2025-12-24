import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <section className="py-24 relative border-t border-white/5">
      <div className="container px-6 mx-auto text-center">
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 text-white">
          Guided by <span className="text-primary">Experience</span>. Powered by <span className="text-secondary">Technology</span>.
        </h2>
        <div className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
          <p className="mb-6">
            Marketing will continue to evolve. Tools will change. Platforms will rise and fall.
          </p>
          <p className="mb-6">
            What won’t change is the need for:
          </p>
          <ul className="flex flex-wrap justify-center gap-4 md:gap-8 font-bold text-white mb-8">
            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Clear Strategy</li>
            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Proven Systems</li>
            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary" /> Smart Execution</li>
          </ul>
          <p>
            We help businesses move forward—without panic, without guesswork, and without standing still.
          </p>
        </div>

        <div className="max-w-md mx-auto">
             <Button size="lg" className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold py-8 text-xl rounded-none skew-x-[-10deg]">
              <span className="skew-x-[10deg]">Let’s Build What’s Next</span>
            </Button>
        </div>
      </div>
      
      <footer className="mt-20 pt-8 border-t border-white/5 text-center text-sm text-muted-foreground">
        <p>© 2025 Instinct Marketing. All rights reserved.</p>
      </footer>
    </section>
  );
}