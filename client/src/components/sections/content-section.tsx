import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EditableText } from "@/components/editor/editable";

interface ContentSectionProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  list?: string[];
  className?: string;
  align?: "left" | "center" | "right";
  id?: string;
}

export function ContentSection({ title, subtitle, children, list, className, align = "left", id }: ContentSectionProps) {
  return (
    <section id={id} className={cn("py-24 relative overflow-hidden", className)}>
      <div className="container px-6 mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={cn("max-w-4xl", align === "center" ? "mx-auto text-center" : "")}
        >
          {title && (
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">
              <EditableText id={`${id}-title`} defaultContent={title} />
            </h2>
          )}
          
          {subtitle && (
            <h3 className="text-2xl md:text-3xl font-light text-primary mb-8 leading-relaxed">
              <EditableText id={`${id}-subtitle`} defaultContent={subtitle} />
            </h3>
          )}
          
          <div className="text-lg md:text-xl text-muted-foreground leading-relaxed space-y-6">
            {children}
          </div>

          {list && list.length > 0 && (
            <ul className={cn("mt-10 grid gap-4", align === "center" ? "text-left max-w-2xl mx-auto" : "")}>
              {list.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-lg text-white/90">
                   <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2.5 flex-shrink-0" />
                   <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      </div>
    </section>
  );
}
