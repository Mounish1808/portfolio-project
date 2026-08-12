"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Blocks, Database, ExternalLink } from "lucide-react";

const projects = [
  {
    id: "01",
    code: "VOTE_PROTOCOL",
    title: "Online Voting\nSystem",
    eyebrow: "BLOCKCHAIN / TRUSTLESS",
    description:
      "A blockchain-based online voting experience built around transparent vote recording and a verifiable election trail.",
    tech: ["Blockchain", "Solidity", "Web3", "Smart Contracts"],
    highlights: ["Transparent ballot records", "Verifiable election trail"],
    nodes: ["Voter access", "Cast ballot", "Chain record"],
    stat: "VERIFIABLE",
    statLabel: "VOTING FLOW",
    Icon: Blocks,
    image: "/globe.svg",
  },
  {
    id: "02",
    code: "STUDENT_HUB",
    title: "Student Management\nSystem",
    eyebrow: "PYTHON / OPERATIONS",
    description:
      "A Python-based application for organizing student profiles and academic information in one clear, manageable workflow.",
    tech: ["Python", "Student Records", "CRUD", "Object-Oriented Design"],
    highlights: ["Centralized student data", "Clear administrative workflow"],
    nodes: ["Student profile", "Academic data", "Manage records"],
    stat: "ORGANIZED",
    statLabel: "STUDENT DATA",
    Icon: Database,
    image: "/window.svg",
  },
];

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Scroll a card into view (centers it)
  const scrollToIndex = (i: number) => {
    const el = cardRefs.current[i];
    if (el && containerRef.current) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      setActiveIndex(i);
    }
  };

  // Update active index based on scroll position (nearest card to center)
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const center = node.scrollLeft + node.clientWidth / 2;
        let nearest = 0;
        let minDist = Number.POSITIVE_INFINITY;
        cardRefs.current.forEach((card, idx) => {
          if (!card) return;
          const cardLeft = card.offsetLeft - node.offsetLeft;
          const cardCenter = cardLeft + card.clientWidth / 2;
          const dist = Math.abs(cardCenter - center);
          if (dist < minDist) {
            minDist = dist;
            nearest = idx;
          }
        });
        if (nearest !== activeIndex) setActiveIndex(nearest);
      });
    };

    node.addEventListener("scroll", onScroll, { passive: true });
    // initialize
    onScroll();

    return () => {
      node.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [activeIndex]);

  const prev = () => scrollToIndex(Math.max(0, activeIndex - 1));
  const next = () => scrollToIndex(Math.min(projects.length - 1, activeIndex + 1));

  // Keyboard navigation for left/right arrows
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex]);

  return (
    <motion.section
      id="projects-section"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
     className="px-6 sm:px-8 py-24 sm:py-32 max-w-6xl mx-auto relative z-10 border-b border-[#FFFFFF]/40 bg-[#000000]"
      aria-label="Selected work"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#FFFFFF]/40 pb-8 gap-4 mb-10 sm:mb-12">
        <div className="space-y-2">
          <p className="text-[10px] tracking-[0.25em] text-[#FFFFFF]/70 uppercase font-bold">03 // SELECTED WORK</p>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight uppercase text-[#FFFFFF]">PROJECT CASE STUDIES</h2>
        </div>
        <p className="text-[10px] text-[#FFFFFF]/70 tracking-wider font-mono">SCROLL TO EXPLORE // 02 FILES</p>
      </div>

      {/* Two-column card layout to match the provided design */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 -mx-6 sm:mx-0">
        {projects.map((project, index) => {
          return (
            <motion.article
              key={project.id}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.01 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded border border-[#FFFFFF]/35 bg-[#000000] p-8 mx-6 group"
            >
              <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#073368_1px,transparent_1px),linear-gradient(to_bottom,#073368_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#111827]/10 opacity-20 transition-all duration-500 group-hover:scale-105" />
              <div className="relative z-10">
                <div className="flex items-start justify-between">
                  <div className="text-[10px] tracking-[0.28em] text-[#FFFFFF]/70 font-mono">{`PROJ_${(index + 1).toString().padStart(2, '0')}`}</div>
                  <div className="text-[#FFFFFF]/60">
                    <ExternalLink size={16} />
                  </div>
                </div>

                <h3 className="mt-6 text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#FFFFFF]">{project.title.replace('\n', ' ')}</h3>

                <p className="mt-4 text-sm leading-7 text-[#FFFFFF]/75 max-w-xl">{project.description}</p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.tech.map((tech) => (
                    <span key={tech} className="text-[12px] px-3 py-1 border border-[#FFFFFF]/35 rounded bg-[#000000]/70 text-[#FFFFFF]/80">{tech}</span>
                  ))}
                </div>
  
                <div className="mt-6 grid gap-4 sm:grid-cols-[auto_1fr] items-start">
                  <div className="rounded-full border border-[#FFFFFF]/40 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#FFFFFF]">
                    {project.stat}
                  </div>
                  <div className="text-[10px] text-[#FFFFFF]/80 uppercase tracking-[0.25em]">{project.statLabel}</div>
                </div>
  
                <div className="mt-6 grid gap-2 sm:grid-cols-3">
                  {project.nodes.map((node) => (
                    <span key={node} className="text-[10px] uppercase tracking-[0.18em] text-[#FFFFFF]/80 border border-[#FFFFFF]/35 rounded-full px-3 py-2 bg-[#000000]/70 transition-colors duration-300 group-hover:border-[#FFFFFF]/25 group-hover:text-[#FFFFFF]">
                      {node}
                    </span>
                  ))}
                </div>
  
                <div className="mt-8 text-sm font-medium text-[#FFFFFF]/70 tracking-wide">
                  <a href="#" className="inline-flex items-center gap-2 text-[#FFFFFF] hover:text-[#FFFFFF]/80">
                    COMPILE SOURCE
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </motion.section>
  );
}
