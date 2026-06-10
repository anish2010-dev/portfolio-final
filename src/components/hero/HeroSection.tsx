"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { personalInfo, stats } from "@/data/portfolio";
import { FiLinkedin, FiGithub, FiMail, FiDownload, FiArrowRight } from "react-icons/fi";

function AnimatedCounter({ end, duration = 2 }: { end: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const numericEnd = parseInt(end.replace(/\D/g, ""));
  const suffix = end.replace(/\d/g, "");

  useEffect(() => {
    if (!inView) return;
    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * numericEnd));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [inView, numericEnd, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function HeroSection() {
  const { lang } = useApp();
  const sectionRef = useRef<HTMLElement>(null);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center px-4 pt-20"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-radial-[at_50%_50%] from-[#00F5FF08] to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Japanese accent */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="jp-accent mb-4"
        >
          データアナリスト ・ 開発者
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
        >
          <span className="text-soft-white">{lang === "jp" ? personalInfo.nameJP : personalInfo.nameEN}</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-xl md:text-2xl text-muted-gray max-w-2xl mx-auto mb-3"
          style={{ fontFamily: "'Share Tech Mono', monospace" }}
        >
          {lang === "jp" ? personalInfo.taglineJP : personalInfo.taglineEN}
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-base md:text-lg text-neon-cyan/60 mb-12"
          style={{ fontFamily: "'Share Tech Mono', monospace" }}
        >
          {lang === "jp" ? personalInfo.subtitleJP : personalInfo.subtitleEN}
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-3xl mx-auto"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="glass-card p-4 text-center group cursor-default"
            >
              <div className="text-3xl md:text-4xl font-bold neon-text-cyan mb-1">
                <AnimatedCounter end={lang === "jp" ? stat.valueJP : stat.valueEN} />
              </div>
              <div className="text-xs text-muted-gray font-mono uppercase tracking-wider">
                {lang === "jp" ? stat.labelJP : stat.labelEN}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-8"
        >
          <button
            onClick={() => scrollTo("projects")}
            className="neon-button flex items-center gap-2"
          >
            <FiArrowRight size={16} />
            View Projects
          </button>
          <a
            href="/resume.pdf"
            download
            className="neon-button neon-button-pink flex items-center gap-2"
          >
            <FiDownload size={16} />
            Download Resume
          </a>
          <button
            onClick={() => scrollTo("contact")}
            className="neon-button neon-button-red flex items-center gap-2"
          >
            <FiMail size={16} />
            Contact Me
          </button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="flex justify-center gap-6 pb-24"
        >
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-gray hover:text-neon-cyan transition-colors duration-300"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={22} />
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-gray hover:text-neon-cyan transition-colors duration-300"
            aria-label="GitHub"
          >
            <FiGithub size={22} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-muted-gray hover:text-neon-red transition-colors duration-300"
            aria-label="Email"
          >
            <FiMail size={22} />
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-muted-gray text-xs font-mono tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 border border-muted-gray/30 rounded-full flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-2 bg-neon-cyan rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
