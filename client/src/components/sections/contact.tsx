import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState, FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { toast } from "sonner";

export function Contact() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const submitMutation = useMutation({
    mutationFn: async (data: { email: string; message: string }) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast.success("Thank you! We'll be in touch soon.");
      setEmail("");
      setMessage("");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to submit. Please try again.");
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (!email || !message) {
      toast.error("Please fill in all fields");
      return;
    }

    submitMutation.mutate({ email, message });
  };

  return (
    <section className="py-24 relative border-t border-white/5">
      <div className="container px-6 mx-auto text-center">
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">Ready to Evolve?</h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-12">
          Join the leaders in marketing innovation. Contact us today to schedule your free consultation.
        </p>

        <div className="max-w-md mx-auto glass-card p-8 rounded-2xl">
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">Email Address</label>
              <Input 
                type="email" 
                placeholder="you@company.com" 
                className="bg-black/20 border-white/10 text-white focus:border-primary/50"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={submitMutation.isPending}
                data-testid="input-email"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">Message</label>
              <Textarea 
                placeholder="Tell us about your goals..." 
                className="bg-black/20 border-white/10 text-white focus:border-primary/50 min-h-[100px]"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                disabled={submitMutation.isPending}
                data-testid="input-message"
              />
            </div>
            <Button 
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6"
              disabled={submitMutation.isPending}
              data-testid="button-submit"
            >
              {submitMutation.isPending ? "Sending..." : "Get Your Free Strategy Audit"}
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
