"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main id="home-section" className="flex min-h-screen flex-col items-center justify-center p-6 relative border-b border-[#FFFFFF]/40 z-10 pt-24 overflow-hidden">
      <motion.div
        aria-hidden="true"
        className="absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full border border-[#FFFFFF]/35"
        animate={shouldReduceMotion ? undefined : { rotate: 360, scale: [1, 1.05, 1] }}
        transition={{ rotate: { duration: 38, repeat: Infinity, ease: "linear" }, scale: { duration: 8, repeat: Infinity, ease: "easeInOut" } }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute h-52 w-[1px] bg-gradient-to-b from-transparent via-[#073368]/40 to-transparent left-[18%]"
        animate={shouldReduceMotion ? undefined : { y: [-30, 30, -30], opacity: [0.15, 0.55, 0.15] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="text-center space-y-10 max-w-2xl relative z-10">
        <div className="space-y-4">
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-[11px] tracking-[0.3em] text-[#FFFFFF]/70 uppercase font-medium"
          >
            COMPUTER SCIENCE ENGINEER
          </motion.p>
          <motion.h1 
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22, letterSpacing: "-0.05em" }}
            animate={{ opacity: 1, y: 0, letterSpacing: "-0.02em" }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase text-[#FFFFFF] drop-shadow-2xl"
          >
            VR MOUNISH REDDY
          </motion.h1>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4 max-w-lg mx-auto"
        >
          <p className="text-xs sm:text-sm text-[#FFFFFF]/75 tracking-tight leading-relaxed font-sans font-light">
            3rd-year Computer Science undergraduate specializing in high-performance software architecture. Passionate about building secure, scalable systems at the intersection of traditional relational databases and decentralized networks.
          </p>
          <div className="w-12 h-[1px] bg-[#111827]/20 mx-auto" />
          <p className="text-[10px] text-[#FFFFFF]/70 tracking-widest uppercase italic">
            &ldquo;The hand may tremble. The decision must not. Proceed anyway.&rdquo;
          </p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pt-4"
        >
          <motion.button
            onClick={() => scrollToSection("about-section")}
            whileHover={shouldReduceMotion ? undefined : { y: -3, boxShadow: "0 12px 32px rgba(7,51,104,0.12)" }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            className="group flex items-center gap-3 mx-auto px-5 py-2.5 border border-[#FFFFFF]/40 rounded text-[10px] font-bold tracking-[0.2em] text-[#FFFFFF]/80 hover:text-[#FFFFFF] hover:border-[#FFFFFF]/40 transition-all duration-500 bg-[#000000]/70 backdrop-blur-md"
          >
            ACCESS TELEMETRY DATA
            <ArrowDown size={10} className="group-hover:translate-y-0.5 transition-transform duration-300 text-[#FFFFFF]/70 group-hover:text-[#FFFFFF]" />
          </motion.button>
        </motion.div>
      </div>
    </main>
  );
}
