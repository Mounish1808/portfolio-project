"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";

interface Certification {
  title: string;
  issuer: string;
  year: string;
  description: string;
  skills: string[];
}

const certifications: Certification[] = [
  {
    title: "Explore Generative AI",
    issuer: "MICROSOFT",
    year: "2024",
    description:
      "Official Microsoft certification covering foundational concepts of Generative AI, natural language processing, Large Language Models (LLMs), and AI ethics.",
    skills: ["Generative AI", "LLMs", "Prompt Engineering", "Microsoft AI"]
  },
  {
    title: "Deep Learning Onramp",
    issuer: "MATHWORKS",
    year: "2024",
    description:
      "Hands-on MathWorks training in deep learning neural networks, image classification architectures, feature extraction, and model training in MATLAB.",
    skills: ["Deep Learning", "Neural Networks", "Image Processing", "MathWorks"]
  }
];

export default function Certifications() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id="certifications-section"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="px-6 sm:px-8 py-24 sm:py-32 max-w-6xl mx-auto relative z-10 border-b border-white/10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-8 gap-4 mb-12">
        <div className="space-y-2">
          <p className="text-[10px] tracking-[0.25em] text-amber-400 uppercase font-mono font-bold">
            04 // CREDENTIALS & CERTIFICATES
          </p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight uppercase text-white font-sans">
            CERTIFICATES & <span className="gold-gradient-text">CREDENTIALS</span>
          </h2>
        </div>
        <p className="text-xs text-gray-400 tracking-wider font-mono">
          MICROSOFT // MATHWORKS // AI & DEEP LEARNING
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {certifications.map((cert, index) => (
          <motion.article
            key={`${cert.title}-${cert.issuer}`}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-amber-400/40 transition-all flex flex-col justify-between space-y-6 group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-md bg-amber-400/10 border border-amber-400/30 text-[10px] font-mono font-bold text-amber-400 uppercase">
                  {cert.issuer} // CERTIFIED
                </span>
                <Award size={22} className="text-amber-400 group-hover:scale-110 transition-transform" />
              </div>

              <div>
                <h3 className="text-xl font-extrabold uppercase tracking-tight text-white">
                  {cert.title}
                </h3>
                <p className="text-xs text-amber-400/90 font-mono mt-1 font-bold">
                  ORGANIZATION: {cert.issuer}
                </p>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed text-gray-300 font-light">
                {cert.description}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="flex flex-wrap gap-2">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded bg-zinc-900 border border-white/10 text-[10px] font-mono text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 pt-1">
                <span>OFFICIAL CERTIFICATE</span>
                <span className="flex items-center gap-1 text-amber-400 font-bold">
                  AUTHENTICATED <CheckCircle2 size={12} />
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
