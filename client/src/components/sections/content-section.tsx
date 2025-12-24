import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ContentSectionProps {
  id?: string;
  title: string;
  subtitle?: string; // or secondary headline
  children: React.ReactNode;
  className?: string;
  align?: "left" | "center";
  variant?: "default" | "alternate";
}

export function ContentSection({ 
  id, 
  title, 
  subtitle, 
  children, 
  className,
  align = "left",
  variant = "default"
}: ContentSectionProps) {
  return (
    <section 
      id={id} 
      className={cn(
        "py-20 relative overflow-hidden",
        variant === "alternate" ? "bg-white/5" : "bg-transparent",
        className
      )}
    >
      <div className="container px-6 mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={cn(
            "max-w-4xl mx-auto", 
            align === "center" ? "text-center" : "text-left"
          )}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">
            {title}
          </h2>
          
          {subtitle && (
            <h3 className="text-xl md:text-2xl text-primary font-medium mb-8">
              {subtitle}
            </h3>
          )}

          <div className="text-lg md:text-xl text-muted-foreground leading-relaxed space-y-6">
            {children}
          </div>
        </motion.div>
      </div>
    </section>
  );
}