"use client";

import { motion } from "framer-motion";
import { ArrowUp, Mail, Terminal } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-zinc-950/80 backdrop-blur-lg pt-16 pb-12 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-white/10 pb-10">
          {/* Brand Column */}
          <div className="space-y-3">
            <button
              onClick={scrollToTop}
              aria-label="VR Mounish Reddy Top of Page"
              className="flex items-center gap-2 font-mono font-black text-lg text-white tracking-widest uppercase hover:text-amber-400 transition-colors"
            >
              <span className="p-2 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400">
                <Terminal size={16} />
              </span>
              <span>VR MOUNISH <span className="text-amber-400">REDDY</span></span>
            </button>
            <p className="text-xs text-gray-400 max-w-sm font-light leading-relaxed">
              3rd-year Computer Science Engineering student building high-performance systems, Web3 applications, and Python software solutions.
            </p>
          </div>

          {/* Nav Quick Links */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-xs font-bold text-gray-300">
            {[
              { id: "home-section", label: "HOME" },
              { id: "about-section", label: "ABOUT" },
              { id: "skills-section", label: "SKILLS" },
              { id: "projects-section", label: "PROJECTS" },
              { id: "certifications-section", label: "CERTIFICATIONS" },
              { id: "resume-section", label: "RESUME" },
              { id: "contact-section", label: "CONTACT" }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="hover:text-amber-400 transition-colors uppercase"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Back to top button */}
          <div>
            <button
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 border border-white/10 text-gray-300 hover:text-white hover:border-amber-400/40 text-xs font-mono font-bold transition-all group"
            >
              <span>BACK TO TOP</span>
              <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform text-amber-400" />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-400">
          <p>© {new Date().getFullYear()} VR Mounish Reddy. All rights reserved.</p>
          <div className="flex items-center gap-4 text-amber-400/80 font-bold">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              SYSTEM ONLINE
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
