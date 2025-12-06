import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowRight } from "lucide-react";
import { useState } from "react";
import logoBrain from "@/logo-brain.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/#solutions", label: "Systems" },
    { href: "/agents", label: "Agents" },
    { href: "/vision", label: "Vision" },
    { href: "/about", label: "About Us" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="h-20 w-auto flex items-center justify-center overflow-hidden">
               <img 
                src={logoBrain} 
                alt="Instinct Brain" 
                className="h-full w-auto object-contain" 
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-display font-bold text-3xl leading-none text-white tracking-wider">INSTINCT</span>
              <span className="text-xs font-mono text-primary tracking-[0.3em] uppercase group-hover:text-secondary transition-colors pl-1">MARKETING</span>
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
            >
              <span className="text-sm font-mono text-muted-foreground hover:text-white hover:text-glow-blue transition-all uppercase tracking-wider cursor-pointer">
                {link.label}
              </span>
            </Link>
          ))}
          <Button asChild variant="default" className="bg-secondary hover:bg-secondary/90 text-white rounded-none skew-x-[-10deg] px-6 font-display font-bold tracking-wide">
            <Link href="/initiate">
              <span className="skew-x-[10deg]">INITIATE</span>
            </Link>
          </Button>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 glass-card border-t border-white/5 p-6 flex flex-col gap-4"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
            >
              <span 
                className="text-lg font-display font-bold text-white uppercase tracking-widest hover:text-primary cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </span>
            </Link>
          ))}
          <Button asChild className="w-full bg-secondary text-white rounded-none font-bold">
            <Link href="/initiate">
              INITIATE
            </Link>
          </Button>
        </motion.div>
      )}
    </nav>
  );
}