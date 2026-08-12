"use client";

import { useState, useEffect } from "react";
import { motion, useTransform, MotionValue, AnimatePresence } from "framer-motion";
import { Terminal } from "lucide-react";

interface NavbarProps {
  scrollY: MotionValue<number>;
}

export default function Navbar({ scrollY }: NavbarProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navPaddingY = useTransform(scrollY, [0, 50], ["1.25rem", "0.5rem"]); 
  const navBackground = useTransform(scrollY, [0, 50], ["rgba(247,218,131,0)", "rgba(247,218,131,0.82)"]);
  const navContainerWidth = useTransform(scrollY, [0, 150], ["72rem", "56rem"]);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.25, 1, 0.5, 1], delay: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50 p-4 sm:p-6 flex justify-center pointer-events-none"
    >
      <motion.div
        layout
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          width: isScrolled && !isHovered ? "18rem" : navContainerWidth,
          minWidth: "18rem",
          paddingTop: isScrolled && !isHovered ? "0.35rem" : navPaddingY,
          paddingBottom: isScrolled && !isHovered ? "0.35rem" : navPaddingY,
          backgroundColor: navBackground,
        }}
        transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
        className="w-full border border-[#FFFFFF]/40 backdrop-blur-lg rounded-full sm:rounded px-6 flex items-center justify-between uppercase pointer-events-auto shadow-[0_12px_40px_rgba(212,175,55,0.18)] overflow-hidden transition-all duration-500 ease-[0.25,1,0.5,1]"
      >
        <motion.div 
          animate={{ 
            gap: isScrolled && !isHovered ? "0.5rem" : "1.75rem",
            fontSize: isScrolled && !isHovered ? "9px" : "11px"
          }}
          className="flex items-center justify-center gap-2 font-black tracking-[0.2em] mx-auto whitespace-nowrap"
        >
          <AnimatePresence mode="wait">
            {isScrolled && !isHovered ? (
              <motion.div
                key="compact"
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                className="text-[#FFFFFF] font-bold text-[9px] tracking-[0.4em] py-0.5 px-2 flex items-center gap-2 whitespace-nowrap"
              >
                <Terminal className="animate-pulse" size={10} />
                MENU COMMANDS
              </motion.div>
            ) : (
              <motion.div
                key="full"
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                className="flex items-center justify-center gap-2 font-black tracking-[0.2em] mx-auto whitespace-nowrap"
              >
                <button onClick={() => scrollToSection("home-section")} className="hover:text-[#FFFFFF] text-[#FFFFFF]/70 transition-colors duration-300">HOME</button>
                <button onClick={() => scrollToSection("about-section")} className="hover:text-[#FFFFFF] text-[#FFFFFF]/70 transition-colors duration-300">ABOUT</button>
                <button onClick={() => scrollToSection("skills-section")} className="hover:text-[#FFFFFF] text-[#FFFFFF]/70 transition-colors duration-300">SKILLS</button>
                <button onClick={() => scrollToSection("projects-section")} className="hover:text-[#FFFFFF] text-[#FFFFFF]/70 transition-colors duration-300">PROJECTS</button>
                <button onClick={() => scrollToSection("certifications-section")} className="hover:text-[#FFFFFF] text-[#FFFFFF]/70 transition-colors duration-300">CERTIFICATIONS</button>
                <button onClick={() => scrollToSection("achievements-section")} className="hover:text-[#FFFFFF] text-[#FFFFFF]/70 transition-colors duration-300">ACHIEVEMENTS</button>
                <button onClick={() => scrollToSection("resume-section")} className="hover:text-[#FFFFFF] text-[#FFFFFF]/70 transition-colors duration-300">RESUME</button>
                <button onClick={() => scrollToSection("contact-section")} className="hover:text-[#FFFFFF] text-[#FFFFFF]/70 transition-colors duration-300 whitespace-nowrap">CONTACT</button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </motion.header>
  );
}
