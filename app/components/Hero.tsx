"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Code2, Download, ShieldCheck, Sparkles, Terminal } from "lucide-react";

const TITLES = [
  "COMPUTER SCIENCE & SYSTEMS ENGINEER",
  "FULL-STACK & WEB3 ARCHITECT",
  "BLOCKCHAIN & SOLIDITY DEVELOPER",
  "DISTRIBUTED SYSTEMS ENTHUSIAST"
];

function TextScrambler() {
  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState(TITLES[0]);
  const chars = "!@#$%^&*()_+-=[]{}|;:,.<>?/0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  useEffect(() => {
    let iteration = 0;
    const targetText = TITLES[index];
    const interval = setInterval(() => {
      setDisplayText(
        targetText
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < iteration) return targetText[i];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iteration >= targetText.length) {
        clearInterval(interval);
      }
      iteration += 1 / 2;
    }, 25);

    const timeout = setTimeout(() => {
      setIndex((prev) => (prev + 1) % TITLES.length);
    }, 4000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [index]);

  return (
    <span className="text-amber-400 font-mono font-bold tracking-[0.2em] text-xs sm:text-sm">
      &gt; {displayText}
    </span>
  );
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home-section"
      className="flex min-h-screen flex-col items-center justify-center p-6 relative border-b border-white/10 z-10 pt-36 sm:pt-44 md:pt-48 pb-16 overflow-hidden"
    >
      {/* Background Ambient Glow Circles */}
      <motion.div
        aria-hidden="true"
        className="absolute h-80 w-80 sm:h-[480px] sm:w-[480px] rounded-full border border-amber-400/10 bg-amber-400/5 blur-3xl pointer-events-none"
        animate={shouldReduceMotion ? undefined : { scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="text-center space-y-8 max-w-3xl relative z-10">
        {/* Status Pill */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/90 border border-amber-400/30 shadow-lg shadow-amber-400/10"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[11px] font-mono font-bold tracking-widest text-amber-300 uppercase">
            AVAILABLE FOR INTERNSHIPS & FULL-STACK ROLES
          </span>
        </motion.div>

        {/* Main Name & Title */}
        <div className="space-y-3">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-[24px] flex items-center justify-center"
          >
            <TextScrambler />
          </motion.div>
          
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase font-sans"
          >
            <span className="text-white">VR MOUNISH </span>
            <span className="gold-gradient-text">REDDY</span>
          </motion.h1>
        </div>

        {/* Bio Description */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-5 max-w-2xl mx-auto"
        >
          <p className="text-sm sm:text-base text-gray-300 tracking-tight leading-relaxed font-light">
            3rd-year Computer Science Engineering undergraduate specializing in high-performance software architecture. Passionate about building secure, scalable systems at the intersection of traditional relational databases and decentralized Web3 networks.
          </p>

          {/* Quick Skill Tags */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {[
              { label: "Blockchain & Solidity", icon: ShieldCheck },
              { label: "Python & SQL Systems", icon: Code2 },
              { label: "Distributed Event Queues", icon: Terminal }
            ].map((tag) => (
              <span
                key={tag.label}
                className="px-3 py-1 rounded-md bg-zinc-900/80 border border-white/10 text-[11px] font-mono text-gray-300 flex items-center gap-1.5"
              >
                <tag.icon size={12} className="text-amber-400" />
                {tag.label}
              </span>
            ))}
          </div>

          <div className="w-16 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent mx-auto pt-2" />
          <p className="text-xs text-amber-400/80 tracking-widest uppercase font-mono italic">
            &ldquo;The hand may tremble. The decision must not. Proceed anyway.&rdquo;
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-4 pt-4"
        >
          <motion.button
            onClick={() => scrollToSection("projects-section")}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            className="group flex items-center gap-3 px-6 py-3.5 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 rounded-xl text-black font-mono font-extrabold text-xs tracking-wider shadow-lg shadow-amber-400/20 transition-all uppercase"
          >
            <span>EXPLORE PROJECT CASE STUDIES</span>
            <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
          </motion.button>

          <motion.a
            href="/VR_Mounish_Reddy_Resume.pdf"
            download="VR_Mounish_Reddy_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            className="flex items-center gap-2 px-6 py-3.5 bg-zinc-900 border border-white/15 rounded-xl text-gray-200 hover:text-white hover:border-amber-400/40 font-mono font-bold text-xs tracking-wider transition-all uppercase"
          >
            <Download size={14} className="text-amber-400" />
            <span>DOWNLOAD RESUME PDF</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
