"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Command,
  ArrowRight,
  Download,
  Terminal,
  User,
  Code,
  Briefcase,
  Award,
  Mail,
  X,
  Sparkles,
  Zap,
  Sun,
  Moon
} from "lucide-react";

interface ActionItem {
  id: string;
  title: string;
  subtitle: string;
  category: "NAVIGATION" | "ACTIONS" | "TERMINAL";
  icon: React.ElementType;
  shortcut?: string;
  perform: () => void;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [terminalMode, setTerminalMode] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "VR MOUNISH REDDY [CyberOS v2.6]",
    "Type 'help' to view available system commands.",
    ""
  ]);
  const [terminalInput, setTerminalInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalBottomRef = useRef<HTMLDivElement>(null);

  // Keyboard listener for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setSearch("");
      setSelectedIndex(0);
      setTerminalMode(false);
    }
  }, [isOpen]);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const actions: ActionItem[] = [
    {
      id: "nav-home",
      title: "Go to Home / Hero",
      subtitle: "Scroll to top overview",
      category: "NAVIGATION",
      icon: Zap,
      perform: () => scrollTo("home-section")
    },
    {
      id: "nav-about",
      title: "Go to About Me",
      subtitle: "Background & Engineering Philosophy",
      category: "NAVIGATION",
      icon: User,
      perform: () => scrollTo("about-section")
    },
    {
      id: "nav-skills",
      title: "Go to Skills & Architecture",
      subtitle: "Tech stack, tools & proficiencies",
      category: "NAVIGATION",
      icon: Code,
      perform: () => scrollTo("skills-section")
    },
    {
      id: "nav-projects",
      title: "Explore Project Case Studies",
      subtitle: "Blockchain voting & Python systems",
      category: "NAVIGATION",
      icon: Briefcase,
      perform: () => scrollTo("projects-section")
    },
    {
      id: "nav-certs",
      title: "View Certifications",
      subtitle: "Oracle SQL & Red Hat Linux Certified",
      category: "NAVIGATION",
      icon: Award,
      perform: () => scrollTo("certifications-section")
    },
    {
      id: "nav-contact",
      title: "Contact VR Mounish Reddy",
      subtitle: "Send direct message or email",
      category: "NAVIGATION",
      icon: Mail,
      perform: () => scrollTo("contact-section")
    },
    {
      id: "action-theme",
      title: "Toggle Light / Dark Theme",
      subtitle: "Switch between Obsidian Gold and Pearl Light mode",
      category: "ACTIONS",
      icon: Sun,
      shortcut: "THEME",
      perform: () => {
        setIsOpen(false);
        const isLight = document.documentElement.classList.toggle("light");
        localStorage.setItem("vrm_theme", isLight ? "light" : "dark");
      }
    },
    {
      id: "action-resume",
      title: "Download Resume PDF",
      subtitle: "Get official CV copy",
      category: "ACTIONS",
      icon: Download,
      shortcut: "PDF",
      perform: () => {
        setIsOpen(false);
        const a = document.createElement("a");
        a.href = "/VR_Mounish_Reddy_Resume.pdf";
        a.download = "VR_Mounish_Reddy_Resume.pdf";
        a.target = "_blank";
        a.click();
      }
    },
    {
      id: "action-terminal",
      title: "Open Interactive Cyber Terminal",
      subtitle: "Run CLI commands and system queries",
      category: "TERMINAL",
      icon: Terminal,
      shortcut: "CLI",
      perform: () => setTerminalMode(true)
    }
  ];

  const filteredActions = actions.filter(
    (action) =>
      action.title.toLowerCase().includes(search.toLowerCase()) ||
      action.subtitle.toLowerCase().includes(search.toLowerCase()) ||
      action.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleKeyDownInMenu = (e: React.KeyboardEvent) => {
    if (terminalMode) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredActions.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredActions.length) % (filteredActions.length || 1));
    } else if (e.key === "Enter" && filteredActions[selectedIndex]) {
      e.preventDefault();
      filteredActions[selectedIndex].perform();
    }
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = terminalInput.trim().toLowerCase();
    if (!cmd) return;

    let response: string[] = [];
    if (cmd === "help") {
      response = [
        "Available commands:",
        "  whoami     - Display candidate info & title",
        "  skills     - List technical competencies",
        "  projects   - Show project highlights",
        "  contact    - Output email & LinkedIn",
        "  clear      - Clear terminal logs",
        "  exit       - Return to command menu"
      ];
    } else if (cmd === "whoami") {
      response = [
        "VR MOUNISH REDDY",
        "Role: Computer Science & Systems Engineering Student (3rd Year)",
        "Focus: Blockchain / Smart Contracts & Python Relational Database Systems",
        "Location: Andhra Pradesh, India"
      ];
    } else if (cmd === "skills") {
      response = [
        "TECHNICAL STACK:",
        "• Languages: Python, Java, C, Solidity, SQL",
        "• Web3: Ethereum, Web3.js, Smart Contracts, Remix",
        "• Systems: Linux CLI, Bash, Red Hat Enterprise, Git, PostgreSQL, MySQL",
        "• Frontend: React, Next.js, Tailwind CSS, TypeScript"
      ];
    } else if (cmd === "projects") {
      response = [
        "PROJECT CASE STUDIES:",
        "1. Online Voting System using Blockchain (Solidity, Web3.js, React)",
        "2. Student Management System (Python, Tkinter, MySQL)"
      ];
    } else if (cmd === "contact") {
      response = [
        "CONTACT SPECIFICATIONS:",
        "• Email: mounishreddy018@gmail.com",
        "• LinkedIn: linkedin.com/in/vr-mounish-reddy-479532292",
        "• GitHub: github.com/Mounish1808"
      ];
    } else if (cmd === "clear") {
      setTerminalLogs([]);
      setTerminalInput("");
      return;
    } else if (cmd === "exit") {
      setTerminalMode(false);
      setTerminalInput("");
      return;
    } else {
      response = [`Command not recognized: '${cmd}'. Type 'help' for options.`];
    }

    setTerminalLogs((prev) => [...prev, `mounish@sys:~$ ${cmd}`, ...response, ""]);
    setTerminalInput("");
    setTimeout(() => {
      terminalBottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <>
      {/* Floating Trigger Button (Bottom-Right) */}
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-[999] flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900/90 border border-amber-400/40 text-amber-300 text-xs font-mono font-semibold shadow-[0_0_20px_rgba(243,198,73,0.18)] backdrop-blur-md hover:border-amber-400 transition-all"
        title="Open Command Palette (Ctrl + K)"
      >
        <Sparkles size={14} className="text-amber-400 animate-pulse" />
        <span className="hidden sm:inline">COMMAND PALETTE</span>
        <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-[10px] text-gray-300 border border-white/10 font-sans">
          Ctrl K
        </kbd>
      </motion.button>

      {/* Command Palette Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[99999] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/80 backdrop-blur-sm">
            {/* Backdrop Dismiss */}
            <div className="absolute inset-0" onClick={() => setIsOpen(false)} />

            {/* Main Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-[#0d0d12] border border-amber-400/30 shadow-[0_0_50px_rgba(243,198,73,0.15)] z-10"
              onKeyDown={handleKeyDownInMenu}
            >
              {/* Header Bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3.5 bg-zinc-900/50">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center justify-center h-6 w-6 rounded bg-amber-400/10 text-amber-400">
                    <Command size={14} />
                  </div>
                  <span className="text-xs font-mono font-bold tracking-wider text-amber-300 uppercase">
                    {terminalMode ? "CYBER TERMINAL MODE" : "PORTFOLIO COMMAND CENTER"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {terminalMode && (
                    <button
                      onClick={() => setTerminalMode(false)}
                      className="px-2 py-1 text-[11px] font-mono text-amber-400 hover:underline"
                    >
                      [← Back to Commands]
                    </button>
                  )}
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {!terminalMode ? (
                <>
                  {/* Search Input Bar */}
                  <div className="relative border-b border-white/10">
                    <Search
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      ref={inputRef}
                      type="text"
                      value={search}
                      onChange={(e) => {
                        setSearch(e.target.value);
                        setSelectedIndex(0);
                      }}
                      placeholder="Type a command, section, or action..."
                      className="w-full bg-transparent py-4 pl-12 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none font-mono"
                    />
                  </div>

                  {/* Actions List */}
                  <div className="max-h-[360px] overflow-y-auto p-2 space-y-1">
                    {filteredActions.length === 0 ? (
                      <div className="py-12 text-center text-gray-500 font-mono text-xs">
                        No matching commands found.
                      </div>
                    ) : (
                      filteredActions.map((action, idx) => {
                        const Icon = action.icon;
                        const isSelected = idx === selectedIndex;
                        return (
                          <button
                            key={action.id}
                            onClick={action.perform}
                            onMouseEnter={() => setSelectedIndex(idx)}
                            className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl transition-all text-left font-mono ${
                              isSelected
                                ? "bg-amber-400/15 border border-amber-400/40 text-amber-200"
                                : "text-gray-300 hover:bg-white/5 border border-transparent"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`p-2 rounded-lg ${
                                  isSelected ? "bg-amber-400 text-black" : "bg-zinc-800 text-amber-400"
                                }`}
                              >
                                <Icon size={16} />
                              </div>
                              <div>
                                <div className="text-xs font-bold">{action.title}</div>
                                <div className="text-[11px] text-gray-400 font-light">
                                  {action.subtitle}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {action.shortcut && (
                                <span className="px-2 py-0.5 rounded bg-zinc-800 border border-white/10 text-[10px] text-amber-300">
                                  {action.shortcut}
                                </span>
                              )}
                              <ArrowRight
                                size={14}
                                className={`transition-transform ${
                                  isSelected ? "translate-x-1 text-amber-400" : "opacity-0"
                                }`}
                              />
                            </div>
                          </button>
                        );
                      })
                    )}
                  </div>

                  {/* Footer Hint */}
                  <div className="flex items-center justify-between px-4 py-2.5 border-t border-white/10 bg-zinc-950/80 text-[11px] font-mono text-gray-500">
                    <div className="flex items-center gap-3">
                      <span>↑↓ Navigate</span>
                      <span>↵ Select</span>
                      <span>Esc Close</span>
                    </div>
                    <span className="text-amber-400/80">VR MOUNISH REDDY</span>
                  </div>
                </>
              ) : (
                /* Cyber Interactive Terminal View */
                <div className="p-4 bg-black/90 font-mono text-xs">
                  <div className="max-h-[300px] overflow-y-auto space-y-1 text-amber-300/90 leading-relaxed pr-2">
                    {terminalLogs.map((log, i) => (
                      <div key={i} className="whitespace-pre-wrap">
                        {log}
                      </div>
                    ))}
                    <div ref={terminalBottomRef} />
                  </div>

                  <form
                    onSubmit={handleTerminalSubmit}
                    className="flex items-center gap-2 mt-3 pt-3 border-t border-white/10"
                  >
                    <span className="text-emerald-400 font-bold">mounish@sys:~$</span>
                    <input
                      type="text"
                      value={terminalInput}
                      onChange={(e) => setTerminalInput(e.target.value)}
                      placeholder="type 'help', 'whoami', 'skills'..."
                      className="flex-1 bg-transparent text-white focus:outline-none font-mono"
                      autoFocus
                    />
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
