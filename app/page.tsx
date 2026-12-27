"use client";

import { useEffect, useState, type PointerEvent as ReactPointerEvent } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

import BootLoader from "./components/BootLoader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import CommandPalette from "./components/CommandPalette";

export default function Home() {
  const [loading, setLoading] = useState(true);

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    const updateCursorCapability = () => {
      document.body.classList.toggle("custom-cursor-enabled", mediaQuery.matches);
    };

    updateCursorCapability();
    mediaQuery.addEventListener("change", updateCursorCapability);
    return () => {
      document.body.classList.remove("custom-cursor-enabled");
      mediaQuery.removeEventListener("change", updateCursorCapability);
    };
  }, []);

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--spotlight-x", `${event.clientX}px`);
    event.currentTarget.style.setProperty("--spotlight-y", `${event.clientY}px`);
  };

  return (
    <div
      className="bg-[#070709] text-gray-100 font-sans selection:bg-amber-400 selection:text-black min-h-screen relative overflow-x-hidden antialiased"
      onPointerMove={handlePointerMove}
    >
      {/* Custom Animated Golden Arrow Cursor & Bright Aura Effects */}
      <CustomCursor />

      {/* Interactive Command Palette (Ctrl+K) */}
      <CommandPalette />
      
      {/* Terminal Boot Sequence */}
      <AnimatePresence mode="wait">
        {loading && <BootLoader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Top Reading Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-400 to-yellow-400 shadow-[0_0_12px_rgba(243,198,73,0.6)] z-50 origin-left" 
        style={{ scaleX }} 
      />

      {/* Ambient Grid & Background Spotlights */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0 ambient-grid-pattern" />
      <div className="grid-spotlight fixed inset-0 pointer-events-none z-0" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(243,198,73,0.06)_0%,transparent_60%)] pointer-events-none z-0 ambient-top-spotlight" />

      {/* Main Navigation */}
      <Navbar scrollY={scrollY} />

      {/* Main Content Sections */}
      <motion.main
        id="main-content"
        initial={{ opacity: 0, y: 20 }}
        animate={!loading ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.25, 1, 0.5, 1], delay: 0.2 }}
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Achievements />
        <Resume />
        <Contact />
      </motion.main>
      <Footer />
    </div>
  );
}
