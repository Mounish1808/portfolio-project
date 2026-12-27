"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { Terminal, Menu, X, Sparkles } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

interface NavbarProps {
  scrollY: { onChange: (cb: (latest: number) => void) => () => void };
}

const navItems = [
  { id: "home-section", label: "HOME" },
  { id: "about-section", label: "ABOUT" },
  { id: "skills-section", label: "SKILLS" },
  { id: "projects-section", label: "PROJECTS" },
  { id: "certifications-section", label: "CERTIFICATES" },
  { id: "resume-section", label: "RESUME" },
  { id: "contact-section", label: "CONTACT" }
];

export default function Navbar({ scrollY }: NavbarProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home-section");

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 40);
    });
  }, [scrollY]);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 220;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
      className="fixed top-0 left-0 right-0 z-50 p-3 sm:p-5 flex justify-center pointer-events-none"
    >
      <div className="w-full max-w-5xl flex items-center justify-between pointer-events-auto">
        {/* Navbar Container */}
        <div
          className={`w-full rounded-2xl px-4 sm:px-6 py-2.5 flex items-center justify-between transition-all duration-300 shadow-xl border border-white/10 ${
            isScrolled
              ? "bg-zinc-950/95 border-amber-400/30 backdrop-blur-xl shadow-amber-400/5"
              : "bg-zinc-950/80 backdrop-blur-md"
          }`}
        >
          {/* Brand Name Logo */}
          <button
            onClick={() => scrollToSection("home-section")}
            aria-label="VR Mounish Reddy Portfolio Home"
            className="flex items-center gap-2 font-mono font-extrabold text-xs sm:text-sm text-white tracking-wider uppercase hover:text-amber-400 transition-colors shrink-0 group"
          >
            <span className="p-1.5 rounded-lg bg-amber-400/10 border border-amber-400/30 text-amber-400 group-hover:bg-amber-400 group-hover:text-black transition-all">
              <Terminal size={14} />
            </span>
            <span className="font-extrabold">MOUNISH<span className="text-amber-400 font-sans font-bold text-[10px] ml-1 px-1.5 py-0.5 rounded bg-amber-400/10 border border-amber-400/30">ENG</span></span>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden xl:flex items-center gap-1 font-mono text-[11px] font-bold">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-1.5 rounded-lg transition-all relative ${
                    isActive
                      ? "text-amber-400 font-extrabold bg-amber-400/10"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavTab"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-amber-400 rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Compact Action Buttons */}
          <div className="flex items-center gap-2.5">
            <ThemeToggle />

            <button
              onClick={() => {
                const event = new KeyboardEvent("keydown", {
                  key: "k",
                  ctrlKey: true,
                  bubbles: true
                });
                window.dispatchEvent(event);
              }}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-zinc-900 border border-white/15 text-amber-300 hover:border-amber-400/50 font-mono text-xs transition-all"
              title="Open Command Palette (Ctrl + K)"
            >
              <Sparkles size={12} className="text-amber-400" />
              <span>⌘K</span>
            </button>

            <button
              onClick={() => scrollToSection("contact-section")}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-black font-mono font-extrabold text-xs uppercase shadow-md shadow-amber-400/20 hover:brightness-110 transition-all shrink-0"
            >
              LET&apos;S TALK
            </button>

            {/* Menu Toggle for screens below XL */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl bg-zinc-900 border border-white/10 text-gray-300 hover:text-amber-400 transition-all"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Dropdown Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-16 z-50 glass-card rounded-2xl border border-amber-400/40 p-5 shadow-2xl pointer-events-auto xl:hidden space-y-3 bg-zinc-950/98 backdrop-blur-2xl max-w-lg mx-auto"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="text-xs font-mono font-bold text-amber-400">NAVIGATION MENU</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-lg text-gray-400 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-xs">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`p-2.5 rounded-xl font-bold text-left uppercase transition-all ${
                    activeSection === item.id
                      ? "bg-amber-400/20 text-amber-400 border border-amber-400/40"
                      : "bg-zinc-900 border border-white/10 text-gray-300 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
