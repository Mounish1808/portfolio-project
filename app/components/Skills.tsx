"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Braces, Database, GitBranch, Layers3 } from "lucide-react";

const capabilityBlocks = [
  { category: "LANGUAGES", icon: Braces, skills: ["Java", "Python", "SQL", "Solidity"], tone: "text-[#FFFFFF]", dot: "bg-[#111827]" },
  { category: "PLATFORM", icon: Layers3, skills: ["Next.js", "React", "Node.js", "Tailwind CSS"], tone: "text-[#FFFFFF]", dot: "bg-[#111827]" },
  { category: "DATA & SYSTEMS", icon: Database, skills: ["PostgreSQL", "Redis", "gRPC", "Ethers.js"], tone: "text-[#FFFFFF]", dot: "bg-[#111827]" },
];

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id="skills-section"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen flex flex-col justify-center px-6 sm:px-8 py-24 sm:py-32 max-w-6xl mx-auto space-y-12 relative z-10 border-b border-[#FFFFFF]/40"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#FFFFFF]/40 pb-8 gap-4">
        <div className="space-y-2">
          <p className="text-[10px] tracking-[0.25em] text-[#FFFFFF]/70 uppercase font-bold">02 // CAPABILITY MATRIX</p>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight uppercase text-[#FFFFFF]">ENGINEERING STACK</h2>
        </div>
        <div className="text-[10px] text-[#FFFFFF]/70 tracking-wider font-mono">SYSTEMS // SOFTWARE // SCALE</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 auto-rows-[minmax(172px,auto)]">
        <motion.article
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={shouldReduceMotion ? undefined : { y: -5 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-4 md:row-span-2 border border-[#FFFFFF]/40 bg-[linear-gradient(135deg,rgba(247,218,131,0.65),rgba(255,245,213,0.55),rgba(7,51,104,0.06))] rounded p-7 sm:p-9 relative overflow-hidden flex flex-col"
        >
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#FFFFFF]/35" />
          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-[#FFFFFF]/25" />
          <div className="relative flex items-center gap-2 text-[10px] font-bold tracking-[0.22em] text-[#FFFFFF]/80">
            <span className="h-1.5 w-1.5 rounded-full bg-[#111827] animate-pulse" />
            BUILDING FOR CLARITY
          </div>
          <h3 className="relative mt-8 max-w-lg text-3xl sm:text-4xl font-black leading-[0.98] tracking-[-0.045em] uppercase text-[#FFFFFF]">
            Reliable systems,<br />
            thoughtful interfaces.
          </h3>
          <p className="relative mt-5 max-w-md font-sans text-sm leading-7 text-[#FFFFFF]/75 font-light">
            I move from data models to polished product surfaces, with a focus on software that stays fast, secure, and easy to evolve.
          </p>
          <div className="relative mt-auto pt-8 grid grid-cols-3 border-t border-[#FFFFFF]/40">
            {["Design", "Build", "Iterate"].map((item, index) => (
              <div key={item} className={index === 1 ? "border-x border-[#FFFFFF]/40 px-4" : index === 2 ? "pl-4" : ""}>
                <div className="text-lg font-black text-[#FFFFFF] tabular-nums">0{index + 1}</div>
                <div className="mt-1 text-[9px] font-bold tracking-[0.16em] text-[#FFFFFF]/70 uppercase">{item}</div>
              </div>
            ))}
          </div>
        </motion.article>

        {capabilityBlocks.map((block, index) => (
          <motion.article
            key={block.category}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={shouldReduceMotion ? undefined : { y: -5 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`md:col-span-2 border border-[#FFFFFF]/40 bg-[#000000]/70 rounded p-6 group transition-colors hover:border-[#FFFFFF]/35 ${index === 2 ? "md:col-span-2" : ""}`}
          >
            <div className="flex items-center justify-between border-b border-[#FFFFFF]/40 pb-3">
              <span className="text-[9px] tracking-[0.16em] text-[#FFFFFF]/70 font-bold">{block.category}</span>
              <block.icon size={15} className={block.tone} strokeWidth={1.5} />
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-y-3">
              {block.skills.map((skill) => (
                <li key={skill} className="text-[10px] text-[#FFFFFF]/80 font-mono flex items-center gap-2">
                  <span className={`h-1 w-1 rounded-full ${block.dot}`} />
                  {skill}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}

        <motion.article
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={shouldReduceMotion ? undefined : { y: -5 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-4 border border-[#FFFFFF]/40 bg-[#000000]/70 rounded p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 group hover:border-[#FFFFFF]/35 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="h-11 w-11 grid place-items-center border border-[#FFFFFF]/40 bg-[#000000]/80 rounded">
              <GitBranch size={18} className="text-[#FFFFFF]" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-[#FFFFFF]/70">CURRENT DIRECTION</p>
              <p className="mt-1 text-sm font-bold text-[#FFFFFF]">Secure data systems & decentralized applications</p>
            </div>
          </div>
          <a href="#contact-section" className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] text-[#FFFFFF]/75 group-hover:text-[#FFFFFF] transition-colors">
            LET&apos;S BUILD <ArrowUpRight size={13} />
          </a>
        </motion.article>
      </div>
    </motion.section>
  );
}
