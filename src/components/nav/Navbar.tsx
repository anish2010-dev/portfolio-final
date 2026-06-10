"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { navItems } from "@/data/portfolio";
import { motion, AnimatePresence } from "framer-motion";
import { FiMonitor, FiGlobe, FiMenu, FiX } from "react-icons/fi";

const sectionIds = navItems.map((n) => n.id);

export default function Navbar() {
  const { lang, setLang, crt, setCrt } = useApp();
  const activeId = useScrollSpy(sectionIds, 150);
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMobileOpen(false);
    }
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-3 transition-all duration-300"
        style={{
          background: "rgba(11, 11, 11, 0.8)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(0, 245, 255, 0.08)",
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollTo("home")}
            className="flex items-center gap-2 group"
          >
            <span className="text-neon-cyan font-mono text-sm opacity-50 group-hover:opacity-100 transition-opacity">
              &lt;
            </span>
            <span className="text-soft-white font-bold text-lg tracking-wide">
              Anish
            </span>
            <span className="text-neon-cyan font-mono text-sm opacity-50 group-hover:opacity-100 transition-opacity">
              /&gt;
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative px-3 py-2 text-sm font-mono tracking-wider transition-all duration-300 rounded ${
                  activeId === item.id
                    ? "text-neon-cyan"
                    : "text-muted-gray hover:text-soft-white"
                }`}
              >
                {lang === "jp" ? item.labelJP : item.labelEN}
                {activeId === item.id && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-2 right-2 h-[2px] rounded"
                    style={{
                      background: "linear-gradient(90deg, #00F5FF, #FF66CC)",
                      boxShadow: "0 0 10px rgba(0, 245, 255, 0.5)",
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === "en" ? "jp" : "en")}
              className="p-2 rounded text-muted-gray hover:text-neon-cyan transition-colors"
              title="Toggle Language"
              aria-label="Toggle language"
            >
              <FiGlobe size={18} />
            </button>

            {/* CRT Toggle */}
            <button
              onClick={() => setCrt(!crt)}
              className={`p-2 rounded transition-colors ${
                crt ? "text-neon-cyan" : "text-muted-gray hover:text-neon-cyan"
              }`}
              title="Toggle CRT Effect"
              aria-label="Toggle CRT effect"
            >
              <FiMonitor size={18} />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded text-muted-gray hover:text-neon-cyan transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div
              className="absolute inset-0 bg-black/70"
              onClick={() => setMobileOpen(false)}
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-64 flex flex-col pt-20 px-6 gap-2"
              style={{
                background: "rgba(11, 11, 11, 0.95)",
                backdropFilter: "blur(30px)",
                borderLeft: "1px solid rgba(0, 245, 255, 0.1)",
              }}
            >
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => scrollTo(item.id)}
                  className={`text-left py-3 px-4 font-mono text-sm tracking-wider rounded transition-colors ${
                    activeId === item.id
                      ? "text-neon-cyan bg-white/5"
                      : "text-muted-gray hover:text-soft-white"
                  }`}
                >
                  <span className="text-neon-cyan/40 mr-2">0{i + 1}.</span>
                  {lang === "jp" ? item.labelJP : item.labelEN}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
