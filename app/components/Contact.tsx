"use client";

import { FormEvent, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, Send } from "lucide-react";

const channels = [
  {
    name: "Gmail",
    value: "vrmouishreddy18@gmail.com",
    href: "mailto:vrmouishreddy18@gmail.com",
    icon: <Mail size={23} strokeWidth={1.5} />,
    accent: "group-hover:border-[#FFFFFF] group-hover:text-[#FFFFFF]",
  },
  {
    name: "LinkedIn",
    value: "Mounish Reddy",
    href: "https://linkedin.com/in/mounish1808",
    icon: <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>,
    accent: "group-hover:border-[#FFFFFF] group-hover:text-[#FFFFFF]",
  },
  {
    name: "GitHub",
    value: "Mounish1808",
    href: "https://github.com/Mounish1808",
    icon: <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>,
    accent: "group-hover:border-[#FFFFFF] group-hover:text-[#FFFFFF]",
  },
  {
    name: "Instagram",
    value: "@mounish_1808",
    href: "https://instagram.com/mounish_1808",
    icon: <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>,
    accent: "group-hover:border-[#FFFFFF] group-hover:text-[#FFFFFF]",
  },
];

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submitMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = `Portfolio enquiry from ${form.name || "a visitor"}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`;
    window.location.href = `mailto:vrmouishreddy18@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <motion.section
      id="contact-section"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="px-6 sm:px-8 py-24 sm:py-32 max-w-6xl mx-auto relative z-10"
    >
      <div className="border-y border-[#FFFFFF]/40 py-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold tracking-[0.25em] text-[#FFFFFF]/70">07 // OPEN CHANNEL</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-[-0.045em] uppercase text-[#FFFFFF]">Let&apos;s work together.</h2>
        </div>
        <p className="max-w-xs font-sans text-xs leading-5 text-[#FFFFFF]/70">A message, a connection, or the start of a thoughtful build.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 py-12 sm:py-16 border-b border-[#FFFFFF]/40">
        {channels.map((channel, index) => (
          <motion.a
            key={channel.name}
            href={channel.href}
            target={channel.href.startsWith("http") ? "_blank" : undefined}
            rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={shouldReduceMotion ? undefined : { y: -6 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="group text-center min-w-0"
          >
            <div className={`relative mx-auto grid h-16 w-16 sm:h-20 sm:w-20 place-items-center rounded-full border border-[#FFFFFF]/40 bg-[#000000]/70 text-[#FFFFFF]/80 transition-all duration-500 ${channel.accent}`}>
              <div className="absolute inset-1 rounded-full border border-[#FFFFFF]/25 transition-transform duration-500 group-hover:scale-110" />
              <span className="relative transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">{channel.icon}</span>
            </div>
            <p className="mt-4 text-[9px] font-bold tracking-[0.2em] text-[#FFFFFF]/70 uppercase group-hover:text-[#FFFFFF] transition-colors">{channel.name}</p>
            <p className="mt-2 truncate text-[10px] text-[#FFFFFF]/70 group-hover:text-[#FFFFFF]/90 transition-colors">{channel.value}</p>
            <span className="mt-2 inline-flex items-center gap-1 text-[9px] tracking-[0.14em] text-[#FFFFFF]/60 group-hover:text-[#FFFFFF]/80 transition-colors">
              OPEN <ArrowUpRight size={10} />
            </span>
          </motion.a>
        ))}
      </div>

      <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-20 pt-16 sm:pt-20">
        <div className="lg:pt-4">
          <p className="text-[10px] font-bold tracking-[0.24em] text-[#FFFFFF]/70">MESSAGE TERMINAL</p>
          <h3 className="mt-4 text-2xl sm:text-3xl leading-tight font-black tracking-[-0.04em] text-[#FFFFFF]">Have an idea worth building?</h3>
          <p className="mt-5 max-w-sm font-sans text-sm leading-7 text-[#FFFFFF]/75 font-light">Share a little context and the message will be prepared in your email app. I&apos;ll get back to you through the channel you choose.</p>
          <div className="mt-8 flex items-center gap-2 text-[9px] font-bold tracking-[0.16em] text-[#FFFFFF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#111827] animate-pulse" />
            INBOX CHANNEL ACTIVE
          </div>
        </div>

        <form onSubmit={submitMessage} className="border-t border-[#FFFFFF]/35">
          <label className="block border-b border-[#FFFFFF]/35 pt-6 pb-5 group">
            <span className="block text-[10px] font-bold tracking-[0.18em] text-[#FFFFFF]/70 group-focus-within:text-[#FFFFFF] transition-colors">YOUR IDENTITY</span>
            <input
              required
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Your name"
              className="mt-3 w-full bg-transparent text-lg sm:text-xl font-medium text-[#FFFFFF] placeholder:text-[#FFFFFF]/40 outline-none"
            />
          </label>
          <label className="block border-b border-[#FFFFFF]/35 py-5 group">
            <span className="block text-[10px] font-bold tracking-[0.18em] text-[#FFFFFF]/70 group-focus-within:text-[#FFFFFF] transition-colors">YOUR TELECOMMUNICATION</span>
            <input
              required
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              placeholder="you@example.com"
              className="mt-3 w-full bg-transparent text-lg sm:text-xl font-medium text-[#FFFFFF] placeholder:text-[#FFFFFF]/40 outline-none"
            />
          </label>
          <label className="block border-b border-[#FFFFFF]/35 py-5 group">
            <span className="block text-[10px] font-bold tracking-[0.18em] text-[#FFFFFF]/70 group-focus-within:text-[#FFFFFF] transition-colors">YOUR COGNITIONS</span>
            <textarea
              required
              rows={4}
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
              placeholder="Tell me about your vision..."
              className="mt-3 w-full resize-none bg-transparent text-lg sm:text-xl font-medium text-[#FFFFFF] placeholder:text-[#FFFFFF]/40 outline-none"
            />
          </label>
          <motion.button
            type="submit"
            whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.02 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            className="group mt-10 inline-flex items-center gap-4 rounded-full bg-[#111827] px-7 py-4 text-[11px] font-black tracking-[0.14em] text-[#000000] transition-colors hover:bg-[#111827]/90"
          >
            DISPATCH MESSAGE
            <Send size={18} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" strokeWidth={1.75} />
          </motion.button>
        </form>
      </div>
    </motion.section>
  );
}
