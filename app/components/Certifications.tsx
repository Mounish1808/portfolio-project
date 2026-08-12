"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award } from "lucide-react";

const certifications: Array<{ title: string; issuer: string; year: string; description: string }> = [];

export default function Certifications() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id="certifications-section"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="px-6 sm:px-8 py-24 sm:py-32 max-w-6xl mx-auto relative z-10 border-b border-[#FFFFFF]/40"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#FFFFFF]/40 pb-8 gap-4 mb-12 sm:mb-16">
        <div className="space-y-2">
          <p className="text-[10px] tracking-[0.25em] text-[#FFFFFF]/70 uppercase font-bold">04 // CREDENTIALS</p>
          <h2 className="text-2xl sm:text-4xl font-black tracking-[-0.05em] uppercase text-[#FFFFFF]">Certifications</h2>
        </div>
        <p className="text-[10px] text-[#FFFFFF]/70 tracking-wider font-mono">VALIDATION / KNOWLEDGE / TRUST</p>
      </div>

      {certifications.length === 0 ? (
        <div className="border border-[#FFFFFF]/40 bg-[#000000]/70 p-10 rounded-lg text-[#FFFFFF]/80">
          <div className="flex items-center gap-3 text-[#FFFFFF] mb-4">
            <Award size={20} />
            <p className="text-sm font-bold uppercase tracking-[0.18em]">No certifications yet</p>
          </div>
          <p className="text-sm leading-7">Certification data is currently unavailable. Please provide your certifications so they can be added here.</p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {certifications.map((cert) => (
            <motion.article
              key={`${cert.title}-${cert.issuer}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="border border-[#FFFFFF]/40 bg-[#000000]/70 rounded p-6"
            >
              <p className="text-[10px] tracking-[0.22em] text-[#FFFFFF]/70 uppercase font-bold">{cert.year}</p>
              <h3 className="mt-3 text-xl font-black uppercase tracking-tight text-[#FFFFFF]">{cert.title}</h3>
              <p className="mt-2 text-sm text-[#FFFFFF]/75">{cert.issuer}</p>
              <p className="mt-4 text-sm leading-7 text-[#FFFFFF]/70">{cert.description}</p>
            </motion.article>
          ))}
        </div>
      )}
    </motion.section>
  );
}
