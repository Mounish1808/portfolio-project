"use client";

import { FormEvent, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Mail, Phone, Send, Sparkles } from "lucide-react";

const channels = [
  {
    name: "Phone",
    value: "+91 8125469659",
    href: "tel:+918125469659",
    icon: <Phone size={20} strokeWidth={1.5} />,
    color: "hover:border-emerald-400/60 hover:text-emerald-400 group-hover:bg-emerald-500/10"
  },
  {
    name: "Email",
    value: "vrmounishreddy18@gmail.com",
    href: "mailto:vrmounishreddy18@gmail.com",
    icon: <Mail size={20} strokeWidth={1.5} />,
    color: "hover:border-amber-400/60 hover:text-amber-400 group-hover:bg-amber-500/10"
  },
  {
    name: "LinkedIn",
    value: "vr-mounish-reddy-5a54bb376",
    href: "https://www.linkedin.com/in/vr-mounish-reddy-5a54bb376",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
    color: "hover:border-sky-400/60 hover:text-sky-400 group-hover:bg-sky-500/10"
  },
  {
    name: "GitHub",
    value: "Mounish1808",
    href: "https://github.com/Mounish1808",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
    color: "hover:border-purple-400/60 hover:text-purple-400 group-hover:bg-purple-500/10"
  }
];

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sentSuccess, setSentSuccess] = useState(false);
  const [copiedChannel, setCopiedChannel] = useState<string | null>(null);

  const handleCopyChannel = (name: string, value: string, href: string) => {
    if (name === "Email" || name === "Phone") {
      navigator.clipboard.writeText(value);
      setCopiedChannel(name);
      setTimeout(() => setCopiedChannel(null), 2500);
    } else {
      window.open(href, "_blank", "noopener,noreferrer");
    }
  };

  const submitMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = `Portfolio Enquiry from ${form.name || "a visitor"}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`;
    window.location.href = `mailto:vrmounishreddy18@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    setSentSuccess(true);
    setTimeout(() => setSentSuccess(false), 5000);
  };

  return (
    <motion.section
      id="contact-section"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="px-6 sm:px-8 py-20 sm:py-32 max-w-6xl mx-auto relative z-10"
    >
      {/* Section Header */}
      <div className="border-y border-white/10 py-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <p className="text-[10px] font-mono font-bold tracking-[0.25em] text-amber-400">
            07 // OPEN CHANNEL
          </p>
          <h2 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight uppercase text-white font-sans">
            GET IN <span className="gold-gradient-text">TOUCH</span>
          </h2>
        </div>
        <p className="max-w-xs font-sans text-xs text-gray-400 font-light leading-relaxed">
          Open to engineering projects, software internships, full-stack collaborations, and technical discussions.
        </p>
      </div>

      {/* TOP PART: Interactive Direct Inquiry Message Form */}
      <div className="grid lg:grid-cols-12 gap-10 items-start mb-16">
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest">
            <Sparkles size={12} className="animate-pulse" /> DIRECT MESSAGE TERMINAL
          </div>
          
          <h3 className="text-2xl sm:text-4xl leading-tight font-black uppercase text-white font-sans">
            SEND A DIRECT INQUIRY
          </h3>
          
          <p className="font-sans text-sm text-gray-300 font-light leading-relaxed">
            Fill out the details below to dispatch a message directly. Your email client will be prepared with the payload for instant delivery.
          </p>

          <div className="p-4 rounded-2xl glass-card border border-white/10 flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono text-gray-300 font-bold">
              STATUS // INBOX MONITORING ACTIVE
            </span>
          </div>
        </div>

        {/* Message Form Box */}
        <div className="lg:col-span-7">
          <form onSubmit={submitMessage} className="glass-card rounded-2xl p-6 sm:p-8 border border-white/15 shadow-2xl space-y-5">
            <div className="space-y-2">
              <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-amber-400">
                YOUR NAME
              </label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Recruiter / Collaborator"
                className="w-full p-3.5 rounded-xl bg-zinc-950/90 border border-white/10 text-white placeholder-gray-500 font-mono text-sm focus:border-amber-400 focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-amber-400">
                YOUR EMAIL
              </label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@domain.com"
                className="w-full p-3.5 rounded-xl bg-zinc-950/90 border border-white/10 text-white placeholder-gray-500 font-mono text-sm focus:border-amber-400 focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-amber-400">
                YOUR MESSAGE
              </label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your message here..."
                className="w-full p-3.5 rounded-xl bg-zinc-950/90 border border-white/10 text-white placeholder-gray-500 font-mono text-sm focus:border-amber-400 focus:outline-none transition-colors resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <motion.button
                type="submit"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.02, y: -1 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="group flex items-center gap-3 px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-black font-mono font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-400/20 transition-all"
              >
                <span>SEND MESSAGE</span>
                <Send size={15} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <AnimatePresence>
                {sentSuccess && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-bold"
                  >
                    <CheckCircle2 size={16} />
                    <span>PREPARED IN MAIL CLIENT</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </div>
      </div>

      {/* BOTTOM PART: Clean & Aesthetic Social Links Cards */}
      <div className="pt-10 border-t border-white/10 space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400">
            OR CONNECT VIA DIRECT CHANNELS
          </p>
          <span className="text-[10px] font-mono text-amber-400/80 uppercase">
            CLICK TO COPY / CONNECT
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {channels.map((channel, index) => (
            <motion.div
              key={channel.name}
              onClick={() => handleCopyChannel(channel.name, channel.value, channel.href)}
              role="button"
              tabIndex={0}
              aria-label={`Connect via ${channel.name}: ${channel.value}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={shouldReduceMotion ? undefined : { y: -5 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="group cursor-pointer p-5 rounded-2xl glass-card glass-card-hover border border-white/10 hover:border-amber-400/40 transition-all flex flex-col items-center text-center space-y-3 relative overflow-hidden"
            >
              <AnimatePresence>
                {copiedChannel === channel.name && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    className="absolute inset-0 bg-zinc-950/95 backdrop-blur-md flex flex-col items-center justify-center p-2 text-center z-20"
                  >
                    <CheckCircle2 size={22} className="text-emerald-400 mb-1 animate-bounce" />
                    <span className="text-[11px] font-mono font-bold text-white uppercase">COPIED TO CLIPBOARD!</span>
                    <span className="text-[9px] font-mono text-amber-400 truncate max-w-[150px] mt-0.5">{channel.value}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className={`p-3.5 rounded-full bg-zinc-900 border border-white/10 text-gray-300 transition-all ${channel.color}`}>
                {channel.icon}
              </div>
              <div>
                <p className="text-xs font-mono font-bold text-white uppercase group-hover:text-amber-400 transition-colors">
                  {channel.name}
                </p>
                <p className="text-[11px] font-mono text-gray-400 truncate max-w-[140px] mt-0.5">
                  {channel.value}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-amber-400 font-bold tracking-wider">
                {channel.name === "Email" || channel.name === "Phone" ? "COPY DETAILS" : "OPEN LINK"} <ArrowUpRight size={12} />
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
