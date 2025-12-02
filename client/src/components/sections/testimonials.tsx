import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-card/20 border-y border-white/5">
      <div className="container px-6 mx-auto">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-transparent border-none shadow-none relative">
            <CardContent className="text-center pt-10">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8">
                <Quote className="w-8 h-8 text-primary" />
              </div>
              
              <blockquote className="text-2xl md:text-4xl font-display font-medium text-white mb-10 leading-tight">
                "Integrating AI into our processes has transformed our efficiency. We've seen a <span className="text-primary">remarkable increase</span> in lead conversion rates since we made the switch."
              </blockquote>
              
              <cite className="not-italic flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-white/10 mb-3 overflow-hidden">
                   {/* Placeholder for client avatar or generic user icon */}
                   <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100&auto=format&fit=crop" alt="Client" className="w-full h-full object-cover" />
                </div>
                <div className="font-bold text-lg text-white">John Doe</div>
                <div className="text-sm text-muted-foreground">CEO, Tech Innovations</div>
              </cite>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}