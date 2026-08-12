"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

interface BootLoaderProps {
  onComplete: () => void;
}

export default function BootLoader({ onComplete }: BootLoaderProps) {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [bootLog, setBootLog] = useState("INITIALIZING CORE... [0x00000]");

  useEffect(() => {
    const logs = [
      "CRITICAL_MNT_LOAD: FETCHING DEPENDENCIES...",
      "SECURITY_HANDSHAKE: CONNECTING SHIELD_VAULT...",
      "COMPILING_BLUEPRINTS: PARSING GRAPH_NODES...",
      "OPTIMIZING_INTERFACE: BUILDING TELEMETRY_GRID...",
      "SYSTEM_STATUS: OPERATIONAL. BOOT_SUCCESS."
    ];

    const timer = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => onComplete(), 600);
          return 100;
        }
        const logIndex = Math.min(Math.floor(prev / 20), logs.length - 1);
        setBootLog(logs[logIndex]);
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 80);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ clipPath: "inset(0 0 0 0)", opacity: 1 }}
      animate={{ clipPath: "inset(0 0 0 0)", opacity: 1 }}
      exit={{ clipPath: "inset(0 0 100% 0)", opacity: 0.98 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 bg-[#000000] z-[999999] flex flex-col items-center justify-center p-6"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#073368_1px,transparent_1px),linear-gradient(to_bottom,#073368_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-15 pointer-events-none" />
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 h-px bg-[#111827]/70 shadow-[0_0_18px_rgba(212,175,55,0.35)]"
        initial={{ top: "-5%", opacity: 0 }}
        animate={{ top: "105%", opacity: [0, 1, 1, 0] }}
        transition={{ duration: 1.65, repeat: Infinity, ease: "linear" }}
      />
      <div className="w-full max-w-sm space-y-4 relative z-10">
        <div className="flex items-center justify-between text-[10px] tracking-widest text-[#FFFFFF]/80 font-bold border-b border-[#FFFFFF]/40 pb-2">
          <span className="flex items-center gap-2">
            <Terminal size={12} className="text-[#FFFFFF] animate-pulse" /> 
            VRM_OS // BOOT_LOADER
          </span>
          <span>V2.6.0</span>
        </div>
        <div className="h-8 text-left">
          <p className="text-[10px] tracking-wide text-[#FFFFFF]/75 font-bold uppercase truncate animate-pulse">
            {bootLog}
          </p>
        </div>
        <div className="h-[2px] w-full bg-[#111827]/15 overflow-hidden relative rounded-full">
          <motion.div 
            className="h-full bg-[#111827] shadow-[0_0_8px_rgba(7,51,104,0.28)]" 
            initial={{ width: "0%" }} 
            animate={{ width: `${Math.min(loadingProgress, 100)}%` }} 
            transition={{ ease: "linear" }} 
          />
        </div>
        <div className="flex justify-between items-center text-[9px] tracking-[0.2em] text-[#FFFFFF]/70">
          <span>STATUS // LOADING</span>
          <span className="font-bold text-[#FFFFFF] tabular-nums">
            {Math.min(loadingProgress, 100)}%
          </span>
        </div>
      </div>
    </motion.div>
  );
}
