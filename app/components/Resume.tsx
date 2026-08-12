"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, GraduationCap, School } from "lucide-react";

const education = [
  {
    years: "2024 — 2028",
    title: "B.Tech in Computer Science Engineering",
    institution: "Dr. N.G.P. Institute of Technology",
    detail: "Undergraduate program focused on building a strong foundation in software engineering, data structures, and scalable systems.",
    status: "CURRENTLY PURSUING",
    Icon: GraduationCap,
    accent: "cyan",
  },
  {
    years: "2022 — 2024",
    title: "Higher Secondary Education",
    institution: "Sri Chaitanya Junior Kalasala",
    detail: "Completed Class XI and XII, strengthening the analytical base that now supports my engineering studies.",
    status: "CLASS XI & XII",
    Icon: BookOpen,
    accent: "cyan",
  },
  {
    years: "2021 — 2022",
    title: "Secondary School Education",
    institution: "Sri Chaitanya School",
    detail: "Completed Class X and began developing a lasting interest in technology, problem-solving, and structured learning.",
    status: "CLASS X",
    Icon: School,
    accent: "cyan",
  },
];

export default function Resume() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id="resume-section"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="px-6 sm:px-8 py-24 sm:py-32 max-w-6xl mx-auto relative z-10 border-b border-[#FFFFFF]/40"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#FFFFFF]/40 pb-8 gap-4 mb-12 sm:mb-16">
        <div className="space-y-2">
          <p className="text-[10px] tracking-[0.25em] text-[#FFFFFF]/70 uppercase font-bold">06 // RESUME JOURNEY</p>
          <h2 className="text-2xl sm:text-4xl font-black tracking-[-0.05em] uppercase text-[#FFFFFF]">Resume Timeline</h2>
        </div>
        <p className="text-[10px] text-[#FFFFFF]/70 tracking-wider font-mono">CAREER PATH / EDUCATION / EXPERIENCE</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] mb-14">
        <div className="space-y-5">
          <p className="text-sm leading-7 text-[#FFFFFF]/75 font-light">
            My resume is built around a core belief: strong systems start with strong fundamentals. I am a third-year Computer Science Engineering undergraduate who values secure architecture, resilient data workflows, and clear product thinking.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "CURRENT FOCUS", value: "Secure systems and web3-enabled applications" },
              { label: "STRENGTH", value: "Database design, backend scaling, and product polish" },
              { label: "APPROACH", value: "Learn quickly, deliver carefully, iterate deliberately" },
              { label: "GOAL", value: "Build software that is trusted, efficient, and easy to evolve" },
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-[#FFFFFF]/40 bg-[#000000]/70 p-5">
                <p className="text-[9px] uppercase tracking-[0.24em] text-[#FFFFFF]/70 font-bold">{item.label}</p>
                <p className="mt-3 text-sm leading-6 text-[#FFFFFF]/80">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-[#FFFFFF]/40 bg-[#000000]/70 p-6">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#FFFFFF]/70 font-bold">RESUME HIGHLIGHTS</p>
          <ul className="mt-5 space-y-4 text-sm leading-7 text-[#FFFFFF]/75">
            <li>3rd-year CSE undergraduate with a strong focus on web and blockchain technologies.</li>
            <li>Experienced in building reliable systems backed by relational databases and decentralized networks.</li>
            <li>Comfortable bridging the gap between architecture, implementation, and polished UI/UX.</li>
          </ul>
        </div>
      </div>

      <div className="relative max-w-5xl">
        <motion.div
          aria-hidden="true"
          initial={shouldReduceMotion ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-[19px] sm:left-[13.75rem] top-5 bottom-5 w-px origin-top bg-gradient-to-b from-[#073368] via-[#073368]/40 to-[#073368]"
        />

        <div className="space-y-10 sm:space-y-14">
          {education.map((entry, index) => {
            const colors = "border-[#FFFFFF] text-[#FFFFFF] from-[#073368]/10";

            return (
              <motion.article
                key={entry.years}
                initial={shouldReduceMotion ? false : { opacity: 0, x: 22 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={shouldReduceMotion ? undefined : { x: 5 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-[40px_1fr] sm:grid-cols-[11rem_40px_1fr] gap-x-4 sm:gap-x-6 group"
              >
                <div className="hidden sm:block pt-2 text-right">
                  <p className="text-[11px] font-black tracking-[0.12em] text-[#FFFFFF]/80">{entry.years}</p>
                  <p className="mt-2 text-[9px] font-bold tracking-[0.14em] text-[#FFFFFF]/70">{entry.status}</p>
                </div>

                <div className="relative z-10 pt-1">
                  <div className={`grid h-10 w-10 place-items-center rounded border bg-[#111827] ${colors} transition-all duration-500 group-hover:scale-110 group-hover:bg-[#111827]/90`}>
                    <entry.Icon size={17} strokeWidth={1.5} />
                  </div>
                </div>

                <div className={`border border-[#FFFFFF]/40 bg-gradient-to-br ${colors.split(" ")[2]} via-[#000000]/70 to-[#000000]/40 p-5 sm:p-7 transition-colors duration-500 group-hover:border-[#FFFFFF]/30`}>
                  <div className="sm:hidden flex items-center justify-between gap-4 mb-5">
                    <p className="text-[10px] font-black tracking-[0.12em] text-[#FFFFFF]/80">{entry.years}</p>
                    <p className="text-[8px] font-bold tracking-[0.14em] text-[#FFFFFF]/70">{entry.status}</p>
                  </div>
                  <p className={`text-[9px] font-bold tracking-[0.2em] ${colors.split(" ")[1]}`}>{entry.status}</p>
                  <h3 className="mt-3 text-lg sm:text-2xl font-black tracking-[-0.035em] text-[#FFFFFF]">{entry.title}</h3>
                  <p className="mt-2 text-[11px] font-bold tracking-[0.1em] text-[#FFFFFF]/70 uppercase">{entry.institution}</p>
                  <p className="mt-5 max-w-2xl font-sans text-sm leading-7 text-[#FFFFFF]/70 font-light">{entry.detail}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
