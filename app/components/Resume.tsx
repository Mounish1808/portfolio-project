"use client";

import { useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { BookOpen, Download, GraduationCap, School, Sparkles, CheckCircle2, Globe, Phone, Mail, FileText, X, Award } from "lucide-react";

const education = [
  {
    years: "CURRENT",
    title: "BE - Computer Science And Engineering",
    institution: "Dr.N.G.P. Institute Of Technology, Coimbatore",
    grade: "CGPA: 7.63 / 10",
    detail: "Undergraduate degree program in Computer Science and Engineering focusing on algorithms, database management, software development, AI models, and blockchain technology.",
    status: "UNDERGRADUATE",
    Icon: GraduationCap,
    location: "Coimbatore"
  },
  {
    years: "CLASS XII",
    title: "Intermediate (Class XII), MPC",
    institution: "Sri Chaitanya Junior Kalasala, Hyderabad",
    grade: "Percentage: 83%",
    detail: "Senior secondary education specializing in Mathematics, Physics, and Chemistry (MPC).",
    status: "PASSED — 83%",
    Icon: BookOpen,
    location: "Hyderabad"
  },
  {
    years: "CLASS X",
    title: "Secondary School (Class X)",
    institution: "Sri Chaitanya Techno School, Chennai",
    grade: "Percentage: 75%",
    detail: "Secondary school education laying foundational quantitative, science, and computer skills.",
    status: "PASSED — 75%",
    Icon: School,
    location: "Chennai"
  }
];

export default function Resume() {
  const shouldReduceMotion = useReducedMotion();
  const [showResumeModal, setShowResumeModal] = useState(false);

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <motion.section
      id="resume-section"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="px-6 sm:px-8 py-24 sm:py-32 max-w-6xl mx-auto relative z-10 border-b border-white/10"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-8 gap-4 mb-12">
        <div className="space-y-2">
          <p className="text-[10px] tracking-[0.25em] text-amber-400 uppercase font-mono font-bold">
            06 // RESUME JOURNEY
          </p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight uppercase text-white font-sans">
            CURRICULUM <span className="gold-gradient-text">VITAE</span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowResumeModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 border border-white/15 text-gray-200 hover:text-white hover:border-amber-400/40 text-xs font-mono font-bold uppercase transition-all"
          >
            <FileText size={14} className="text-amber-400" />
            <span>VIEW RESUME DOC</span>
          </button>
          
          <a
            href="/VR_Mounish_Reddy_Resume.pdf"
            download="VR_Mounish_Reddy_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-black font-mono font-extrabold text-xs uppercase shadow-md shadow-amber-400/20 hover:brightness-110 transition-all"
          >
            <Download size={14} />
            <span>DOWNLOAD RESUME PDF</span>
          </a>
        </div>
      </div>

      {/* Objective & Quick Profile Box */}
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] mb-14">
        {/* Objective Statement */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl glass-card border border-amber-400/30 space-y-3">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-mono font-bold uppercase tracking-wider">
              <Sparkles size={14} />
              <span>CAREER OBJECTIVE STATEMENT</span>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-gray-200 font-light italic">
              &ldquo;I believe in hard work, honesty, and adoption to overcome my challenges and upskill my knowledge while contributing success to the company.&rdquo;
            </p>
            <p className="text-xs font-mono font-bold text-amber-400 pt-1">
              — VR Mounish Reddy
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "DEGREE", value: "BE - Computer Science & Engineering" },
              { label: "ACADEMIC STANDING", value: "CGPA: 7.63 / 10" },
              { label: "INSTITUTION", value: "Dr.N.G.P. Institute Of Technology" },
              { label: "LOCATION", value: "Coimbatore, Tamil Nadu" }
            ].map((item) => (
              <div key={item.label} className="rounded-xl glass-card border border-white/10 p-4 space-y-1">
                <p className="text-[9px] uppercase tracking-[0.2em] text-amber-400 font-mono font-bold">
                  {item.label}
                </p>
                <p className="text-xs text-gray-200 font-medium font-sans">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Summary: Languages & Core Skills */}
        <div className="rounded-2xl glass-card border border-white/10 p-6 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-mono font-bold uppercase tracking-wider">
              <Globe size={14} />
              <span>LANGUAGES SPOKEN</span>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {["English", "Telugu", "Tamil"].map((lang) => (
                <span
                  key={lang}
                  className="px-3 py-1 rounded-lg bg-zinc-900 border border-amber-400/30 text-xs font-mono font-bold text-white"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-4 space-y-3">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-mono font-bold uppercase tracking-wider">
              <Award size={14} />
              <span>FEATURED CERTIFICATES</span>
            </div>
            <ul className="space-y-2 text-xs text-gray-300 font-mono">
              <li className="flex items-center justify-between p-2 rounded bg-zinc-950 border border-white/10">
                <span>Explore Generative AI</span>
                <span className="text-amber-400 font-bold text-[10px]">MICROSOFT</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded bg-zinc-950 border border-white/10">
                <span>Deep Learning Onramp</span>
                <span className="text-amber-400 font-bold text-[10px]">MATHWORKS</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Timeline Steps */}
      <div className="relative max-w-5xl mx-auto pl-4 sm:pl-0">
        <motion.div
          aria-hidden="true"
          initial={shouldReduceMotion ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-[19px] sm:left-[13.75rem] top-5 bottom-5 w-0.5 origin-top bg-gradient-to-b from-amber-400 via-amber-400/40 to-amber-400/10"
        />

        <div className="space-y-10">
          {education.map((entry, index) => (
            <motion.article
              key={entry.title}
              initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={shouldReduceMotion ? undefined : { x: 4 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-[40px_1fr] sm:grid-cols-[11rem_40px_1fr] gap-x-4 sm:gap-x-6 group"
            >
              {/* Year Label */}
              <div className="hidden sm:block pt-2 text-right">
                <p className="text-xs font-mono font-black tracking-wider text-amber-400">
                  {entry.years}
                </p>
                <p className="mt-1 text-[10px] font-mono text-gray-400 uppercase">
                  {entry.status}
                </p>
              </div>

              {/* Icon Marker Node */}
              <div className="relative z-10 pt-1">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-zinc-900 border border-amber-400/40 text-amber-400 shadow-md group-hover:scale-110 group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:text-black transition-all">
                  <entry.Icon size={18} />
                </div>
              </div>

              {/* Content Card */}
              <div className="glass-card rounded-2xl p-6 border border-white/10 group-hover:border-amber-400/40 transition-colors space-y-3">
                <div className="sm:hidden flex items-center justify-between gap-4">
                  <p className="text-xs font-mono font-bold text-amber-400">{entry.years}</p>
                  <p className="text-[9px] font-mono text-gray-400">{entry.status}</p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-extrabold uppercase tracking-tight text-white">
                      {entry.title}
                    </h3>
                    <p className="text-xs font-mono font-bold text-amber-400/90 mt-0.5 uppercase">
                      {entry.institution}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded bg-amber-400/10 border border-amber-400/30 text-amber-400 font-mono text-xs font-bold shrink-0 self-start sm:self-center">
                    {entry.grade}
                  </span>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-gray-300 font-light">
                  {entry.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Resume View Modal */}
      <AnimatePresence>
        {showResumeModal && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-4xl glass-card rounded-2xl border border-amber-400/40 p-6 sm:p-10 shadow-2xl space-y-6 overflow-hidden max-h-[90vh] overflow-y-auto bg-zinc-950"
            >
              <button
                onClick={() => setShowResumeModal(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-zinc-900 border border-white/10 text-gray-400 hover:text-white transition-all"
              >
                <X size={18} />
              </button>

              {/* Resume Document Header */}
              <div className="border-b border-white/10 pb-6 space-y-2">
                <h2 className="text-3xl font-black text-white font-sans uppercase">
                  VR MOUNISH REDDY
                </h2>
                <div className="flex flex-wrap gap-4 text-xs font-mono text-amber-400 pt-1">
                  <span>📱 +91 8125469659</span>
                  <span>✉️ vrmounishreddy18@gmail.com</span>
                  <span>🔗 linkedin.com/in/vr-mounish-reddy-5a54bb376</span>
                  <span>💻 github.com/Mounish1808</span>
                </div>
              </div>

              {/* Resume Sections Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Left Column */}
                <div className="md:col-span-4 space-y-6 font-mono border-r border-white/10 pr-0 md:pr-6">
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                      OBJECTIVE
                    </h4>
                    <p className="text-xs text-gray-300 leading-relaxed font-sans font-light">
                      I believe in hard work, honesty, and adoption to overcome my challenges and upskill my knowledge while contributing success to the company.
                    </p>
                  </div>

                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                      SKILLS
                    </h4>
                    <ul className="text-xs text-gray-200 space-y-1">
                      <li>• Java</li>
                      <li>• AI Models</li>
                      <li>• Python</li>
                    </ul>
                  </div>

                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                      CERTIFICATES
                    </h4>
                    <ul className="text-xs text-gray-200 space-y-1.5">
                      <li>• Explore Generative AI — MICROSOFT</li>
                      <li>• Deep Learning Onramp — MATHWORKS</li>
                    </ul>
                  </div>

                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                      LANGUAGES
                    </h4>
                    <p className="text-xs text-gray-200">English, Telugu, Tamil</p>
                  </div>
                </div>

                {/* Right Column */}
                <div className="md:col-span-8 space-y-6">
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest">
                      EDUCATION
                    </h4>
                    <div className="space-y-4 text-xs font-sans">
                      <div className="space-y-1">
                        <p className="font-bold text-white text-sm">BE - Computer Science And Engineering</p>
                        <p className="text-amber-400 font-mono">Dr.N.G.P. Institute Of Technology, Coimbatore</p>
                        <p className="text-gray-300 font-mono font-bold">CGPA: 7.63/10</p>
                      </div>

                      <div className="space-y-1">
                        <p className="font-bold text-white text-sm">Intermediate (Class XII), MPC</p>
                        <p className="text-amber-400 font-mono">Sri Chaitanya Junior Kalasala, Hyderabad</p>
                        <p className="text-gray-300 font-mono font-bold">Percentage: 83%</p>
                      </div>

                      <div className="space-y-1">
                        <p className="font-bold text-white text-sm">Secondary School (Class X)</p>
                        <p className="text-amber-400 font-mono">Sri Chaitanya Techno School, Chennai</p>
                        <p className="text-gray-300 font-mono font-bold">Percentage: 75%</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-white/10">
                    <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest">
                      PROJECTS
                    </h4>

                    <div className="space-y-4 text-xs font-sans">
                      <div className="space-y-1">
                        <p className="font-bold text-white text-sm font-mono">
                          1. Online Voting System using Blockchain Technology (2026)
                        </p>
                        <ul className="list-disc list-inside text-gray-300 space-y-1 leading-relaxed pl-1 font-light">
                          <li>Developed a blockchain based online voting system to ensure transparency, security, and data integrity.</li>
                          <li>Stored votes as immutable blocks, preventing tampering and duplicate voting.</li>
                          <li>Implemented voter authentication and enabled secure, anonymous verification of results.</li>
                          <li>Enhanced trust and reliability compared to traditional electronic voting systems.</li>
                        </ul>
                      </div>

                      <div className="space-y-1 pt-2">
                        <p className="font-bold text-white text-sm font-mono">
                          2. Student Management System using Python (2025)
                        </p>
                        <ul className="list-disc list-inside text-gray-300 space-y-1 leading-relaxed pl-1 font-light">
                          <li>Developed a Student Management System to efficiently manage student records, attendance, and academic details.</li>
                          <li>Implemented features for data storage, retrieval, and updates with improved accuracy and reduced manual effort.</li>
                          <li>Designed a user-friendly interface for administrators and faculty to streamline operations.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <a
                  href="/VR_Mounish_Reddy_Resume.pdf"
                  download="VR_Mounish_Reddy_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-amber-400 text-black font-mono font-extrabold text-xs uppercase flex items-center gap-2"
                >
                  <Download size={14} />
                  <span>DOWNLOAD ORIGINAL PDF</span>
                </a>
                <button
                  onClick={() => setShowResumeModal(false)}
                  className="px-5 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-gray-300 hover:text-white text-xs font-mono font-bold uppercase"
                >
                  CLOSE
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
