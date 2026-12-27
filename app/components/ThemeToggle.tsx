"use client";

import { useEffect, useState } from "react";
import { Sun, Moon, Palette } from "lucide-react";
import { motion } from "framer-motion";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    // Check saved theme in localStorage or system preference
    const savedTheme = localStorage.getItem("vrm_theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("light", savedTheme === "light");
    } else {
      const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
      if (prefersLight) {
        setTheme("light");
        document.documentElement.classList.add("light");
      }
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("vrm_theme", nextTheme);
    if (nextTheme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  };

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="p-2 rounded-xl bg-zinc-900/90 border border-amber-400/30 text-amber-300 hover:border-amber-400 transition-all flex items-center gap-1.5 shadow-md"
      title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
      aria-label="Toggle Color Theme"
    >
      {theme === "dark" ? (
        <>
          <Sun size={15} className="text-amber-400" />
          <span className="text-[10px] font-mono font-bold hidden md:inline">LIGHT</span>
        </>
      ) : (
        <>
          <Moon size={15} className="text-amber-600" />
          <span className="text-[10px] font-mono font-bold hidden md:inline">DARK</span>
        </>
      )}
    </motion.button>
  );
}
