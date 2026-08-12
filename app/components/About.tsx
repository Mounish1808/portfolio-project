"use client";

import { User, ShieldCheck, Code, Layers } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id="about-section"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen flex flex-col justify-center px-8 py-32 max-w-5xl mx-auto space-y-16 relative z-10 border-b border-[#FFFFFF]/40"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#FFFFFF]/40 pb-8 gap-4">
        <div className="space-y-2">
          <p className="text-[10px] tracking-[0.25em] text-[#FFFFFF]/70 uppercase font-bold">01 // IDENTIFICATION MANIFEST</p>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight uppercase text-[#FFFFFF]">ABOUT ME</h2>
        </div>
        <div className="text-[10px] text-[#FFFFFF]/70 tracking-wider font-mono">OBJECT ID // USER_PROFILE</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
        <div className="md:col-span-2 space-y-6 font-sans text-sm text-[#FFFFFF]/80 font-light leading-relaxed">
          <p>
            Hello! I am a Computer Science Engineering undergraduate driven by building optimized, scalable solutions to real-world problems. I translate complex technical vision into systems that work cleanly, securely, and at scale.
          </p>
          <p>
            Currently in my third academic year, I combine academic discipline with hands-on experience in decentralized architectures, backend systems, and polished web experiences. My resume is a story of engineering rigor, practical execution, and continuous learning.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 font-mono text-xs text-[#FFFFFF]/70">
            <motion.div whileHover={shouldReduceMotion ? undefined : { y: -3 }} className="flex items-center gap-2 border border-[#FFFFFF]/40 bg-[#000000]/70 p-3 rounded transition-colors hover:border-[#FFFFFF]/40">
              <User className="text-[#FFFFFF]" size={14}/>
              <span>ROLE: Developer / Architect</span>
            </motion.div>
            <motion.div whileHover={shouldReduceMotion ? undefined : { y: -3 }} className="flex items-center gap-2 border border-[#FFFFFF]/40 bg-[#000000]/70 p-3 rounded transition-colors hover:border-[#FFFFFF]/40">
              <ShieldCheck className="text-[#FFFFFF]" size={14}/>
              <span>FOCUS: Web3 & Secure Systems</span>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {[
            { tag: "METRIC_01", title: "Repos Managed", val: "10+", icon: Code },
            { tag: "METRIC_02", title: "Solved Modules", val: "250+", icon: Layers },
          ].map((item, idx) => (
            <motion.div key={idx} whileHover={shouldReduceMotion ? undefined : { y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 22 }} className="border border-[#FFFFFF]/40 bg-[#000000]/80 backdrop-blur-sm p-6 rounded group hover:border-[#FFFFFF]/40 transition-all duration-500">
              <div className="flex items-center justify-between text-[#FFFFFF]/70 mb-2">
                <span className="text-[9px] tracking-widest font-bold">{item.tag}</span>
                <item.icon size={14} />
              </div>
              <div className="text-2xl font-black text-[#FFFFFF] transition-colors">{item.val}</div>
              <div className="text-[9px] text-[#FFFFFF]/70 font-bold tracking-wide uppercase">{item.title}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
