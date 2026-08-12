"use client";

import { useEffect, useState, type PointerEvent as ReactPointerEvent } from "react";
import { motion, AnimatePresence, useMotionValue, useScroll, useSpring } from "framer-motion";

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

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [cursorActive, setCursorActive] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const cursorSpringX = useSpring(cursorX, { stiffness: 520, damping: 34, mass: 0.35 });
  const cursorSpringY = useSpring(cursorY, { stiffness: 520, damping: 34, mass: 0.35 });
  const cursorRingX = useSpring(cursorX, { stiffness: 130, damping: 18, mass: 0.55 });
  const cursorRingY = useSpring(cursorY, { stiffness: 130, damping: 18, mass: 0.55 });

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
    cursorX.set(event.clientX);
    cursorY.set(event.clientY);
    event.currentTarget.style.setProperty("--spotlight-x", `${event.clientX}px`);
    event.currentTarget.style.setProperty("--spotlight-y", `${event.clientY}px`);
  };

  const handlePointerOver = (event: ReactPointerEvent<HTMLDivElement>) => {
    setCursorActive(Boolean((event.target as HTMLElement).closest("a, button")));
  };

  return (
    <div
     className="bg-[#000000] text-[#D4AF37] font-mono selection:bg-[#D4AF37] selection:text-[#000000] min-h-screen relative overflow-x-hidden antialiased"
      onPointerMove={handlePointerMove}
      onPointerOver={handlePointerOver}
      onPointerLeave={() => setCursorActive(false)}
    >
      <motion.div
        aria-hidden="true"
        className="premium-cursor-dot fixed left-0 top-0 z-[1000001] h-2 w-2 -ml-1 -mt-1 rounded-full bg-[#D4AF37] pointer-events-none"
        animate={{ scale: cursorActive ? 0.65 : 1, opacity: 1 }}
        transition={{ duration: 0.18 }}
        style={{ x: cursorSpringX, y: cursorSpringY }}
      />
      <motion.div
        aria-hidden="true"
        className="premium-cursor-ring fixed left-0 top-0 z-[1000000] h-10 w-10 -ml-5 -mt-5 rounded-full border border-[#D4AF37]/40 pointer-events-none"
        animate={{ scale: cursorActive ? 1.45 : 1, borderColor: cursorActive ? "rgba(212, 175, 55, 0.9)" : "rgba(212, 175, 55, 0.38)" }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        style={{ x: cursorRingX, y: cursorRingY }}
      />
      
      <AnimatePresence mode="wait">
        {loading && <BootLoader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.25)] z-50 origin-left" 
        style={{ scaleX }} 
      />

      <div className="fixed inset-0 bg-[linear-gradient(to_right,rgba(212,175,55,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.12)_1px,transparent_1px)] bg-[size:5rem_5rem] pointer-events-none z-0" />
      <div className="grid-spotlight fixed inset-0 pointer-events-none z-0" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.10)_0%,transparent_72%)] pointer-events-none z-0" />

      <Navbar scrollY={scrollY} />

      <motion.div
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
      </motion.div>
    </div>
  );
}
