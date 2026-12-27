"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Braces, Database, GitBranch, Layers3, Sparkles } from "lucide-react";

const capabilityBlocks = [
  {
    category: "CORE RESUME SKILLS",
    icon: Braces,
    skills: [
      { name: "Java", level: "92%" },
      { name: "Python", level: "95%" },
      { name: "AI Models (Generative AI & Deep Learning)", level: "90%" }
    ]
  },
  {
    category: "BLOCKCHAIN & WEB",
    icon: Layers3,
    skills: [
      { name: "Blockchain & Smart Contracts", level: "88%" },
      { name: "Solidity & Web3.js", level: "85%" },
      { name: "React & Next.js", level: "88%" },
      { name: "HTML / CSS / JavaScript", level: "90%" }
    ]
  },
  {
    category: "DATABASES & OPERATING SYSTEMS",
    icon: Database,
    skills: [
      { name: "SQLite / MySQL", level: "90%" },
      { name: "Relational Database Design", level: "88%" },
      { name: "Object-Oriented Design (OOP)", level: "92%" }
    ]
  }
];

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id="skills-section"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen flex flex-col justify-center px-6 sm:px-8 py-24 sm:py-32 max-w-6xl mx-auto space-y-12 relative z-10 border-b border-white/10"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-8 gap-4">
        <div className="space-y-2">
          <p className="text-[10px] tracking-[0.25em] text-amber-400 uppercase font-mono font-bold">
            02 // RESUME SKILLS MATRIX
          </p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight uppercase text-white font-sans">
            TECHNICAL <span className="gold-gradient-text">SKILLS</span>
          </h2>
        </div>
        <div className="text-xs text-gray-400 tracking-wider font-mono">
          JAVA // PYTHON // AI MODELS // BLOCKCHAIN
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        {/* Main Highlight Hero Card */}
        <motion.article
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={shouldReduceMotion ? undefined : { y: -4 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-4 glass-card rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between border border-amber-400/30"
        >
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-amber-400/20 bg-amber-400/5 blur-2xl pointer-events-none" />

          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold tracking-[0.22em] text-amber-400 uppercase mb-4">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              SKILLS OVERVIEW
            </div>
            
            <h3 className="text-3xl sm:text-4xl font-black leading-tight uppercase text-white tracking-tight">
              Java, Python &<br />
              <span className="gold-gradient-text">AI Deep Learning Models.</span>
            </h3>

            <p className="mt-4 max-w-lg font-sans text-sm sm:text-base leading-relaxed text-gray-300 font-light">
              Proficient in Python desktop application workflows, Java object-oriented software development, AI model integration, and blockchain smart contract deployment.
            </p>
          </div>

          <div className="mt-8 pt-6 grid grid-cols-3 border-t border-white/10">
            {[
              { num: "01", title: "JAVA", desc: "OOP & Data structures" },
              { num: "02", title: "PYTHON", desc: "Applications & Systems" },
              { num: "03", title: "AI MODELS", desc: "Generative AI & Deep learning" }
            ].map((step) => (
              <div key={step.num} className="space-y-1">
                <div className="text-lg font-black text-amber-400 font-mono">{step.num}</div>
                <div className="text-xs font-bold uppercase text-white font-mono">{step.title}</div>
                <div className="text-[10px] text-gray-400 font-light">{step.desc}</div>
              </div>
            ))}
          </div>
        </motion.article>

        {/* Capability Blocks */}
        {capabilityBlocks.map((block, index) => (
          <motion.article
            key={block.category}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`md:col-span-2 glass-card rounded-2xl p-6 border border-white/10 hover:border-amber-400/40 transition-all flex flex-col justify-between space-y-4`}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-[10px] font-mono tracking-wider text-amber-400 font-bold">
                {block.category}
              </span>
              <block.icon size={16} className="text-amber-400" />
            </div>

            <div className="space-y-3">
              {block.skills.map((skill) => (
                <div key={skill.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-mono text-gray-200 font-medium">
                    <span>{skill.name}</span>
                    <span className="text-amber-400/80">{skill.level}</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: skill.level }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.article>
        ))}

        {/* Current Direction Footer Pill */}
        <motion.article
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={shouldReduceMotion ? undefined : { y: -4 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-6 glass-card rounded-2xl p-6 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:border-amber-400/40 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-zinc-900 border border-white/10 text-amber-400">
              <GitBranch size={20} />
            </div>
            <div>
              <p className="text-[10px] font-mono font-bold tracking-wider text-amber-400 uppercase">
                RESUME CERTIFIED COMPETENCIES
              </p>
              <p className="mt-1 text-sm font-bold text-white font-sans">
                Microsoft Generative AI & MathWorks Deep Learning Onramp
              </p>
            </div>
          </div>

          <a
            href="#contact-section"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-400 hover:bg-amber-400 hover:text-black font-mono text-xs font-bold transition-all shrink-0"
          >
            CONTACT <ArrowUpRight size={14} />
          </a>
        </motion.article>
      </div>
    </motion.section>
  );
}
