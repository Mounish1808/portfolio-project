"use client";

import { User, ShieldCheck, Code, Layers, Sparkles, CheckCircle2, Award } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id="about-section"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen flex flex-col justify-center px-6 sm:px-8 py-24 sm:py-32 max-w-6xl mx-auto space-y-16 relative z-10 border-b border-white/10"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-8 gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <p className="text-[10px] tracking-[0.25em] text-amber-400 uppercase font-mono font-bold">
              01 // IDENTIFICATION & OBJECTIVE
            </p>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-[9px] font-mono font-bold text-amber-400">
              <CheckCircle2 size={10} className="text-emerald-400" /> VERIFIED CSE CANDIDATE
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight uppercase text-white font-sans">
            ABOUT <span className="gold-gradient-text">ME</span>
          </h2>
        </div>
        <div className="text-xs text-gray-400 tracking-wider font-mono flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          OBJECT ID // VR_MOUNISH_REDDY
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Bio Text Column */}
        <div className="lg:col-span-7 space-y-6 font-sans text-sm sm:text-base text-gray-300 font-light leading-relaxed">
          <div className="p-6 rounded-2xl glass-card glass-card-hover border border-amber-400/30 text-gray-200 leading-relaxed italic relative overflow-hidden group">
            <div className="absolute right-3 top-3 text-amber-400/10 group-hover:text-amber-400/20 transition-colors pointer-events-none">
              <Sparkles size={48} />
            </div>
            &ldquo;I believe in hard work, honesty, and adoption to overcome my challenges and upskill my knowledge while contributing success to the company.&rdquo;
          </div>
          
          <p className="leading-relaxed">
            I am a <strong className="text-white font-semibold">Computer Science and Engineering student</strong> at Dr. N.G.P. Institute Of Technology, Coimbatore (CGPA: 7.63/10). I have developed software applications in Python and Blockchain technology, with strong skills in Java, Python, and AI models.
          </p>

          {/* Quick Details Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 font-mono text-xs">
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              className="flex items-center gap-3 p-4 rounded-xl glass-card glass-card-hover border border-white/10 text-gray-300 hover:border-amber-400/40 transition-colors"
            >
              <User className="text-amber-400 shrink-0" size={16} />
              <span>DEGREE: BE - Computer Science & Eng.</span>
            </motion.div>
            
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              className="flex items-center gap-3 p-4 rounded-xl glass-card glass-card-hover border border-white/10 text-gray-300 hover:border-amber-400/40 transition-colors"
            >
              <ShieldCheck className="text-amber-400 shrink-0" size={16} />
              <span>COLLEGE: Dr. N.G.P. IT, Coimbatore</span>
            </motion.div>
          </div>
        </div>

        {/* Metrics Cards Column */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {[
            { tag: "ACADEMIC GRADE", title: "BE CSE CGPA", val: "7.63 / 10", icon: Award, desc: "Dr.N.G.P. Institute Of Technology, Coimbatore" },
            { tag: "CORE SKILLS", title: "Languages & AI", val: "Java & Python", icon: Code, desc: "Python, Java, AI Models (Generative AI & Deep Learning)" },
            { tag: "PROJECTS", title: "Software Portfolio", val: "2 Projects", icon: Layers, desc: "Blockchain Online Voting & Python Student Management" }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="p-6 rounded-2xl glass-card glass-card-hover border border-white/10 space-y-2 hover:border-amber-400/40 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="flex items-center justify-between text-gray-400">
                <span className="text-[10px] tracking-widest font-mono font-bold text-amber-400">
                  {item.tag}
                </span>
                <item.icon size={16} className="text-amber-400 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-2xl font-black text-white font-mono group-hover:text-amber-400 transition-colors">{item.val}</div>
              <div className="text-xs font-bold tracking-wide uppercase text-gray-200 font-sans">
                {item.title}
              </div>
              <p className="text-[11px] text-gray-400 font-light font-sans">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
