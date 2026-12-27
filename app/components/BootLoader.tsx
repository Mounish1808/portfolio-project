"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Shield, Cpu } from "lucide-react";

interface BootLoaderProps {
  onComplete: () => void;
}

export default function BootLoader({ onComplete }: BootLoaderProps) {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [bootLog, setBootLog] = useState("INITIALIZING KERNEL... [0x0000]");

  useEffect(() => {
    const logs = [
      "SYSTEM_BOOT: FETCHING ARCHITECTURAL DEPENDENCIES...",
      "SECURITY_HANDSHAKE: INITIALIZING ZERO-KNOWLEDGE PROOFS...",
      "COMPILING_PROJECTS: PARSING HIGH-THROUGHPUT NODES...",
      "OPTIMIZING_INTERFACE: APPLYING LUXURY GLASSMORPHISM...",
      "SYSTEM_STATUS: OPERATIONAL. VRM_OS READY."
    ];

    const timer = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => onComplete(), 500);
          return 100;
        }
        const logIndex = Math.min(Math.floor(prev / 20), logs.length - 1);
        setBootLog(logs[logIndex]);
        return prev + Math.floor(Math.random() * 10) + 5;
      });
    }, 60);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 bg-[#070709] z-[999999] flex flex-col items-center justify-center p-6 select-none"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(243,198,73,0.08)_0%,transparent_70%)] pointer-events-none" />

      {/* Scanning Line Effect */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_15px_rgba(243,198,73,0.8)] pointer-events-none"
        initial={{ top: "0%", opacity: 0 }}
        animate={{ top: "100%", opacity: [0, 1, 1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
      />

      <div className="w-full max-w-md space-y-6 relative z-10 p-8 rounded-2xl glass-card border border-amber-400/30 shadow-2xl">
        <div className="flex items-center justify-between text-xs tracking-widest text-amber-400 font-mono font-bold border-b border-white/10 pb-3">
          <span className="flex items-center gap-2">
            <Terminal size={14} className="animate-pulse" />
            VRM_OS // TELEMETRY KERNEL
          </span>
          <span className="text-gray-400 font-normal">V2.6.0</span>
        </div>

        <div className="h-10 flex items-center">
          <p className="text-xs tracking-wide text-gray-300 font-mono font-bold uppercase truncate animate-pulse">
            {bootLog}
          </p>
        </div>

        {/* Progress Bar Container */}
        <div className="space-y-2">
          <div className="h-2 w-full bg-zinc-900 overflow-hidden relative rounded-full border border-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 shadow-[0_0_12px_rgba(243,198,73,0.8)]"
              initial={{ width: "0%" }}
              animate={{ width: `${Math.min(loadingProgress, 100)}%` }}
              transition={{ ease: "linear" }}
            />
          </div>

          <div className="flex justify-between items-center text-[10px] tracking-widest text-gray-400 font-mono">
            <span>STATUS // COMPILING PIPELINE</span>
            <span className="font-bold text-amber-400 font-mono text-xs tabular-nums">
              {Math.min(loadingProgress, 100)}%
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
