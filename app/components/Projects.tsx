"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  CheckCircle2,
  ChevronRight,
  Code2,
  Database,
  ExternalLink,
  Play,
  Pause,
  Sparkles,
  Terminal,
  X
} from "lucide-react";

interface Project {
  id: string;
  code: string;
  category: "BLOCKCHAIN" | "PYTHON";
  title: string;
  year: string;
  eyebrow: string;
  description: string;
  tech: string[];
  highlights: string[];
  nodes: { label: string; detail: string }[];
  stat: string;
  statLabel: string;
  badge: string;
  githubUrl: string;
  Icon: React.ElementType;
  demoLogs: string[];
}

const projects: Project[] = [
  {
    id: "01",
    code: "BLOCKCHAIN_VOTE_2026",
    category: "BLOCKCHAIN",
    title: "Online Voting System using Blockchain Technology",
    year: "2026",
    eyebrow: "BLOCKCHAIN / SMART CONTRACTS",
    description:
      "A blockchain-based online voting system engineered to ensure transparency, security, and data integrity by storing votes as immutable blocks and preventing duplicate voting.",
    tech: ["Blockchain", "Solidity", "Web3.js", "Ethereum", "Smart Contracts", "React"],
    highlights: [
      "Developed a blockchain based online voting system to ensure transparency, security, and data integrity.",
      "Stored votes as immutable blocks, preventing tampering and duplicate voting.",
      "Implemented voter authentication and enabled secure, anonymous verification of results.",
      "Enhanced trust and reliability compared to traditional electronic voting systems."
    ],
    nodes: [
      { label: "Voter Authentication", detail: "Secure identity & token validation" },
      { label: "Immutable Block", detail: "Tamper-proof Solidity contract commit" },
      { label: "Anonymous Results", detail: "Public & verifiable audit tallying" }
    ],
    stat: "IMMUTABLE",
    statLabel: "SECURITY & DATA INTEGRITY",
    badge: "BLOCKCHAIN / 2026",
    githubUrl: "https://github.com/Mounish1808",
    Icon: Blocks,
    demoLogs: [
      "[SYS] Initializing Web3 Provider & Smart Contract instance...",
      "[AUTH] Authenticating voter wallet address and identity payload...",
      "[BLOCK] Storing vote payload as immutable block on Sepolia network...",
      "[CONSENSUS] Contract state verified: Zero duplicate votes detected.",
      "[VERIFIED] Election audit logged successfully with anonymous proof."
    ]
  },
  {
    id: "02",
    code: "STUDENT_MGMT_2025",
    category: "PYTHON",
    title: "Student Management System using Python",
    year: "2025",
    eyebrow: "PYTHON / OPERATIONAL WORKFLOW",
    description:
      "A Student Management System designed to efficiently manage student records, attendance, and academic details with a user-friendly interface for administrators and faculty.",
    tech: ["Python", "Tkinter", "SQLite / MySQL", "Data Structures", "OOP"],
    highlights: [
      "Developed a Student Management System to efficiently manage student records, attendance, and academic details.",
      "Implemented features for data storage, retrieval, and updates with improved accuracy and reduced manual effort.",
      "Designed a user-friendly interface for administrators and faculty to streamline operations."
    ],
    nodes: [
      { label: "Form Interface", detail: "Admin & faculty UI workflow" },
      { label: "Data Storage", detail: "Relational database CRUD operations" },
      { label: "Attendance & Grades", detail: "Automated calculations & reporting" }
    ],
    stat: "EFFICIENCY",
    statLabel: "STUDENT & ATTENDANCE DATA",
    badge: "PYTHON / 2025",
    githubUrl: "https://github.com/Mounish1808",
    Icon: Database,
    demoLogs: [
      "[SYS] Launching Python Student Management System environment...",
      "[DB] Connecting to student records database table...",
      "[DATA] Storing student profile, attendance, and academic grades...",
      "[QUERY] Executing fast record lookup and profile update...",
      "[SUCCESS] Operations streamlined with zero manual error."
    ]
  }
];

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeTab, setActiveTab] = useState<"features" | "nodes" | "stack">("features");
  const [demoModalProject, setDemoModalProject] = useState<Project | null>(null);

  // Filtered projects list
  const filteredProjects = projects.filter(
    (p) => selectedCategory === "ALL" || p.category === selectedCategory
  );

  useEffect(() => {
    setCurrentIndex(0);
  }, [selectedCategory]);

  const currentProject = filteredProjects[currentIndex] || filteredProjects[0];

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const handleSelectProject = (idx: number) => {
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (demoModalProject) return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, filteredProjects.length, demoModalProject]);

  useEffect(() => {
    if (!isPlaying || demoModalProject) return;
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex, isPlaying, filteredProjects.length, demoModalProject]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.97
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.35 },
        scale: { duration: 0.35 }
      }
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 80 : -80,
      opacity: 0,
      scale: 0.97,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.25 }
      }
    })
  };

  return (
    <motion.section
      id="projects-section"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="px-4 sm:px-8 py-20 sm:py-32 max-w-6xl mx-auto relative z-10 border-b border-white/10"
      aria-label="Featured Projects"
    >
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6 sm:pb-8 gap-4 sm:gap-6 mb-8 sm:mb-10">
        <div className="space-y-2 sm:space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-[10px] font-bold tracking-[0.25em] text-amber-400 uppercase font-mono">
            <Sparkles size={12} className="animate-pulse" /> 03 // PROJECT CASE STUDIES
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase text-white font-sans">
            MY <span className="gold-gradient-text">PROJECTS</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 max-w-xl font-light leading-relaxed">
            Slide through the core engineering projects from my resume: Blockchain Online Voting System and Python Student Management System.
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900/80 border border-white/10 text-[10px] font-mono text-gray-300 hover:text-amber-400 transition-all"
          >
            {isPlaying ? (
              <>
                <Pause size={12} className="text-amber-400" />
                <span>AUTOPLAY ON</span>
              </>
            ) : (
              <>
                <Play size={12} className="text-gray-400" />
                <span>PAUSED</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="p-2 sm:p-2.5 rounded-lg bg-zinc-900 border border-white/10 text-gray-300 hover:text-amber-400 hover:border-amber-400/40 hover:bg-zinc-800 transition-all active:scale-95"
            >
              <ArrowLeft size={16} />
            </button>
            <span className="text-xs font-mono font-bold text-amber-400 px-2">
              {(currentIndex + 1).toString().padStart(2, "0")} / {filteredProjects.length.toString().padStart(2, "0")}
            </span>
            <button
              onClick={handleNext}
              className="p-2 sm:p-2.5 rounded-lg bg-zinc-900 border border-white/10 text-gray-300 hover:text-amber-400 hover:border-amber-400/40 hover:bg-zinc-800 transition-all active:scale-95"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-6 sm:mb-8">
        {(["ALL", "BLOCKCHAIN", "PYTHON"] as const).map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                isActive
                  ? "bg-amber-400 text-black shadow-lg shadow-amber-400/20 font-bold"
                  : "bg-zinc-900/60 border border-white/10 text-gray-400 hover:text-white"
              }`}
            >
              {cat === "ALL" ? "ALL PROJECTS (02)" : cat}
            </button>
          );
        })}
      </div>

      {/* SLIDE SHOWCASE DISPLAY CARD */}
      <div className="relative overflow-hidden rounded-2xl glass-card border border-white/15 p-5 sm:p-8 md:p-10 shadow-2xl min-h-[480px] sm:min-h-[520px] flex flex-col justify-between">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-gradient-to-br from-amber-400/10 via-amber-500/5 to-transparent blur-3xl pointer-events-none" />

        {isPlaying && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-zinc-800/80 overflow-hidden">
            <motion.div
              key={`${currentProject.id}-${currentIndex}`}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 6, ease: "linear" }}
              className="h-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 shadow-[0_0_8px_rgba(243,198,73,0.8)]"
            />
          </div>
        )}

        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentProject.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="relative z-10 space-y-6 sm:space-y-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="px-2.5 py-1 rounded bg-zinc-800 border border-white/10 text-[10px] sm:text-[11px] font-mono text-amber-400 font-bold">
                  {currentProject.code}
                </span>
                <span className="text-[11px] sm:text-xs font-mono text-gray-400 tracking-wider uppercase">
                  {currentProject.eyebrow}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[9px] sm:text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                  {currentProject.badge}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              <div className="lg:col-span-7 space-y-4 sm:space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 sm:p-3 rounded-xl bg-gradient-to-br from-amber-400/20 to-amber-500/5 border border-amber-400/30 text-amber-400 shrink-0">
                    <currentProject.Icon size={24} className="sm:w-7 sm:h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight uppercase">
                      {currentProject.title}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-amber-400/80 font-mono tracking-widest uppercase mt-0.5">
                      YEAR: {currentProject.year}
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm md:text-base leading-relaxed text-gray-300 font-light">
                  {currentProject.description}
                </p>

                <div className="p-3.5 sm:p-4 rounded-xl bg-zinc-900/90 border border-white/10 flex items-center justify-between gap-4 max-w-md">
                  <div>
                    <p className="text-[9px] sm:text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                      {currentProject.statLabel}
                    </p>
                    <p className="text-base sm:text-lg font-black text-white font-mono tracking-wider">
                      {currentProject.stat}
                    </p>
                  </div>
                  <div className="px-2.5 py-1 rounded bg-amber-400/10 border border-amber-400/30 text-amber-400 font-mono text-[10px] sm:text-xs font-bold">
                    VERIFIED
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <motion.button
                    onClick={() => setDemoModalProject(currentProject)}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-black font-extrabold text-xs font-mono uppercase tracking-wider shadow-lg shadow-amber-400/25 transition-all"
                  >
                    <Terminal size={14} />
                    <span>LAUNCH DEMO TERMINAL</span>
                  </motion.button>

                  <motion.a
                    href={currentProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl bg-zinc-900 border border-white/15 text-gray-200 hover:text-white hover:border-amber-400/40 text-xs font-mono font-bold uppercase tracking-wider transition-all"
                  >
                    <span>VIEW REPOSITORY</span>
                    <ArrowUpRight size={14} />
                  </motion.a>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl bg-zinc-950/80 border border-white/10 p-4 sm:p-5 space-y-4">
                <div className="flex border-b border-white/10 pb-3 gap-1.5 sm:gap-2">
                  {(
                    [
                      { id: "features", label: "RESUME BULLETS" },
                      { id: "nodes", label: "DATAFLOW" },
                      { id: "stack", label: "TECH STACK" }
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 py-1.5 text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider rounded transition-all ${
                        activeTab === tab.id
                          ? "bg-amber-400/20 text-amber-400 border border-amber-400/30"
                          : "text-gray-400 hover:text-gray-200"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="min-h-[190px] sm:min-h-[220px] flex flex-col justify-center">
                  {activeTab === "features" && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-2.5 sm:space-y-3"
                    >
                      {currentProject.highlights.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 size={15} className="text-amber-400 shrink-0 mt-0.5" />
                          <p className="text-xs text-gray-300 leading-relaxed font-light">
                            {item}
                          </p>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {activeTab === "nodes" && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-2.5 sm:space-y-3"
                    >
                      {currentProject.nodes.map((node, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 sm:p-3 rounded-lg bg-zinc-900/90 border border-white/10 flex items-center justify-between"
                        >
                          <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                            <span className="text-xs font-mono font-bold text-white">
                              {node.label}
                            </span>
                          </div>
                          <span className="text-[10px] font-mono text-gray-400">
                            {node.detail}
                          </span>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {activeTab === "stack" && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-wrap gap-2 pt-2"
                    >
                      {currentProject.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 sm:px-3 py-1.5 rounded-lg bg-zinc-900 border border-amber-400/20 text-xs font-mono text-amber-300 flex items-center gap-1.5"
                        >
                          <Code2 size={12} className="text-amber-400" />
                          {t}
                        </span>
                      ))}
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 pt-6 mt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {filteredProjects.map((proj, idx) => (
              <button
                key={proj.id}
                onClick={() => handleSelectProject(idx)}
                className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${
                  idx === currentIndex
                    ? "bg-amber-400/10 border-amber-400/50 text-amber-400 font-bold"
                    : "bg-zinc-900/60 border-white/10 text-gray-400 hover:text-white"
                }`}
              >
                <span className="text-[10px] font-mono">{proj.id}</span>
                <span className="text-xs font-mono truncate max-w-[150px]">
                  {proj.title.split(" ")[0]} {proj.title.split(" ")[1]}
                </span>
                {idx === currentIndex && (
                  <motion.div
                    layoutId="activeSlideIndicator"
                    className="absolute inset-0 rounded-lg border-2 border-amber-400 pointer-events-none"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
            SLIDE 0{currentIndex + 1} OF 0{filteredProjects.length}
          </p>
        </div>
      </div>

      {/* INTERACTIVE DEMO MODAL POPUP */}
      <AnimatePresence>
        {demoModalProject && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl glass-card rounded-2xl border border-amber-400/40 p-5 sm:p-8 shadow-2xl space-y-5 overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setDemoModalProject(null)}
                className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full bg-zinc-900 border border-white/10 text-gray-400 hover:text-white transition-all"
              >
                <X size={18} />
              </button>

              <div className="space-y-2 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Terminal size={18} className="text-amber-400 animate-pulse" />
                  <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest">
                    SYSTEM DEMO // {demoModalProject.code}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase">
                  {demoModalProject.title}
                </h3>
              </div>

              <div className="space-y-2">
                <p className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                  RESUME BULLET HIGHLIGHTS
                </p>
                <ul className="p-4 rounded-xl bg-zinc-950 border border-amber-400/20 text-xs text-gray-200 space-y-2 font-light">
                  {demoModalProject.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-400 font-mono font-bold">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <p className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                  DEMO EXECUTION LOGS
                </p>
                <div className="p-3.5 sm:p-4 rounded-xl bg-zinc-950 border border-amber-400/20 font-mono text-xs text-amber-300 space-y-2 max-h-40 overflow-y-auto">
                  {demoModalProject.demoLogs.map((log, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.15 }}
                      className="flex items-start gap-2"
                    >
                      <ChevronRight size={14} className="text-amber-400 shrink-0 mt-0.5" />
                      <span>{log}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <a
                  href={demoModalProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 hover:text-amber-300 font-bold"
                >
                  VIEW REPOSITORY <ExternalLink size={14} />
                </a>
                <button
                  onClick={() => setDemoModalProject(null)}
                  className="px-4 py-2 rounded-lg bg-amber-400 text-black font-extrabold text-xs font-mono uppercase"
                >
                  CLOSE TERMINAL
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
