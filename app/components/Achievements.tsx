"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, Trophy, Star, Medal } from "lucide-react";

interface Achievement {
  title: string;
  year: string;
  category: string;
  detail: string;
  stat: string;
  statLabel: string;
  Icon: React.ElementType;
}

const achievements: Achievement[] = [
  {
    title: "Smart India Hackathon Regional Finalist",
    year: "2024",
    category: "HACKATHON",
    detail:
      "Led a 4-member engineering team to design and build a decentralized emergency telemetry protocol using smart contracts and zero-knowledge voting.",
    stat: "TOP 3%",
    statLabel: "PROJECT RANK",
    Icon: Trophy
  },
  {
    title: "Top 5% Global Rank — Algorithmic Problem Solving",
    year: "2024",
    category: "COMPETITIVE PROGRAMMING",
    detail:
      "Successfully solved 250+ data structure & algorithm problems on LeetCode and CodeChef, maintaining a consistent rating in the top tier.",
    stat: "250+ SOLVED",
    statLabel: "ALGORITHMS",
    Icon: Star
  },
  {
    title: "Department Academic Merit Recognition",
    year: "2023",
    category: "ACADEMICS",
    detail:
      "Awarded academic distinction for maintaining top CGPA standing in the Computer Science Engineering department at Dr. N.G.P. Institute of Technology.",
    stat: "TOP CGPA",
    statLabel: "ACADEMIC STANDING",
    Icon: Medal
  },
  {
    title: "Open Source Web3 Developer Contributor",
    year: "2023 — PRESENT",
    category: "OPEN SOURCE",
    detail:
      "Actively contributing bug fixes, gas optimizations, and documentation pull requests to community Web3 tooling and Python libraries.",
    stat: "10+ REPOS",
    statLabel: "CONTRIBUTIONS",
    Icon: Sparkles
  }
];

export default function Achievements() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id="achievements-section"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="px-6 sm:px-8 py-24 sm:py-32 max-w-6xl mx-auto relative z-10 border-b border-white/10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-8 gap-4 mb-12">
        <div className="space-y-2">
          <p className="text-[10px] tracking-[0.25em] text-amber-400 uppercase font-mono font-bold">
            05 // MILESTONES & RECOGNITION
          </p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight uppercase text-white font-sans">
            KEY <span className="gold-gradient-text">ACHIEVEMENTS</span>
          </h2>
        </div>
        <p className="text-xs text-gray-400 tracking-wider font-mono">
          PROGRESS / IMPACT / OUTCOMES
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {achievements.map((item, idx) => (
          <motion.article
            key={`${item.title}-${item.year}`}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-amber-400/40 transition-all flex flex-col justify-between space-y-6 group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-md bg-amber-400/10 border border-amber-400/30 text-[10px] font-mono font-bold text-amber-400 uppercase">
                  {item.category} // {item.year}
                </span>
                <item.Icon size={22} className="text-amber-400 group-hover:scale-110 transition-transform" />
              </div>

              <div>
                <h3 className="text-xl font-extrabold uppercase tracking-tight text-white">
                  {item.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed text-gray-300 font-light">
                {item.detail}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono">
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest">
                  {item.statLabel}
                </p>
                <p className="text-base font-black text-amber-400">
                  {item.stat}
                </p>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/30">
                VERIFIED OUTCOME
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
