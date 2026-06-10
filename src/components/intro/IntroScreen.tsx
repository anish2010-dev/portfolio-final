"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { useApp } from "@/context/AppContext";
import gsap from "gsap";

// Deterministic pseudo-random number generator (mulberry32)
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s |= 0; s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function IntroScreen() {
  const { setIntroComplete } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0); // 0=jp, 1=hello, 2=roles, 3=button
  const [roleText, setRoleText] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  const roles = ["Data Analyst", "Power BI Developer", "AI & Data Science Student"];

  // Pre-compute deterministic random values for skyline windows
  const windowData = useMemo(() => {
    const rng = seededRandom(42);
    return [80, 160, 260, 360, 520, 640, 760, 860, 1060, 1180, 1300].map((x, i) => ({
      x: x - 3,
      y: 65 + (i % 3) * 15,
      opacity: 0.3 + rng() * 0.5,
      animValues: `${0.2 + rng() * 0.3};${0.6 + rng() * 0.4};${0.2 + rng() * 0.3}`,
      dur: `${2 + rng() * 3}s`,
    }));
  }, []);

  // Typewriter effect for roles
  useEffect(() => {
    if (phase !== 2) return;

    let currentRole = 0;
    let currentChar = 0;
    let isDeleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    const type = () => {
      const role = roles[currentRole];

      if (!isDeleting) {
        setRoleText(role.slice(0, currentChar + 1));
        currentChar++;
        if (currentChar === role.length) {
          if (currentRole === roles.length - 1) {
            // Last role — keep it and move to button phase
            setTimeout(() => setPhase(3), 800);
            return;
          }
          isDeleting = true;
          timeout = setTimeout(type, 1500);
          return;
        }
        timeout = setTimeout(type, 80);
      } else {
        setRoleText(role.slice(0, currentChar - 1));
        currentChar--;
        if (currentChar === 0) {
          isDeleting = false;
          currentRole++;
          timeout = setTimeout(type, 400);
          return;
        }
        timeout = setTimeout(type, 40);
      }
    };

    type();
    return () => clearTimeout(timeout);
  }, [phase]);

  // Cursor blink
  useEffect(() => {
    const interval = setInterval(() => setShowCursor((v) => !v), 530);
    return () => clearInterval(interval);
  }, []);

  // Phase transitions
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 2000);
    const t2 = setTimeout(() => setPhase(2), 4000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const handleEnter = () => {
    if (!containerRef.current) return;
    gsap.to(containerRef.current, {
      opacity: 0,
      scale: 1.1,
      filter: "blur(20px)",
      duration: 0.8,
      ease: "power3.inOut",
      onComplete: () => setIntroComplete(true),
    });
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#0B0B0B" }}
    >
      {/* Animated city skyline */}
      <div className="absolute bottom-0 left-0 right-0 h-[200px] opacity-30" style={{ animation: "city-glow 4s ease-in-out infinite" }}>
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id="skylineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00F5FF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FF3B3B" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path
            d="M0,200 L0,140 L40,140 L40,100 L60,100 L60,80 L80,80 L80,120 L120,120 L120,60 L140,60 L140,40 L160,40 L160,60 L180,60 L180,100 L220,100 L220,70 L240,70 L240,50 L260,50 L260,70 L280,70 L280,130 L320,130 L320,90 L340,90 L340,60 L360,60 L360,30 L380,30 L380,60 L400,60 L400,110 L440,110 L440,80 L460,80 L460,120 L500,120 L500,90 L520,90 L520,50 L540,50 L540,90 L560,90 L560,140 L600,140 L600,70 L620,70 L620,40 L640,40 L640,70 L660,70 L660,100 L700,100 L700,130 L740,130 L740,80 L760,80 L760,50 L780,50 L780,80 L800,80 L800,110 L840,110 L840,60 L860,60 L860,30 L880,30 L880,60 L900,60 L900,100 L940,100 L940,120 L980,120 L980,70 L1000,70 L1000,90 L1040,90 L1040,50 L1060,50 L1060,80 L1080,80 L1080,110 L1120,110 L1120,140 L1160,140 L1160,90 L1180,90 L1180,60 L1200,60 L1200,90 L1240,90 L1240,130 L1280,130 L1280,100 L1300,100 L1300,70 L1320,70 L1320,100 L1360,100 L1360,120 L1400,120 L1400,140 L1440,140 L1440,200 Z"
            fill="url(#skylineGrad)"
          />
          {/* Windows */}
          {windowData.map((w, i) => (
            <rect
              key={i}
              x={w.x}
              y={w.y}
              width="6"
              height="6"
              fill="#00F5FF"
              opacity={w.opacity}
            >
              <animate
                attributeName="opacity"
                values={w.animValues}
                dur={w.dur}
                repeatCount="indefinite"
              />
            </rect>
          ))}
        </svg>
      </div>

      {/* Radial glow */}
      <div className="absolute inset-0 bg-radial-[at_50%_50%] from-[#00F5FF08] via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        {/* Japanese greeting */}
        <div
          className={`transition-all duration-700 ${phase >= 0 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${phase >= 1 ? "opacity-30 -translate-y-4 scale-90" : ""}`}
        >
          <span
            className="font-[var(--font-jp)] text-5xl md:text-7xl font-light tracking-widest"
            style={{
              fontFamily: "'Noto Sans JP', sans-serif",
              color: "#00F5FF",
              textShadow: "0 0 20px rgba(0, 245, 255, 0.5), 0 0 40px rgba(0, 245, 255, 0.2)",
            }}
          >
            こんにちは
          </span>
        </div>

        {/* Hello, I'm Anish */}
        <div
          className={`mt-6 transition-all duration-700 ${phase >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-soft-white tracking-tight">
            Hello, I&apos;m{" "}
            <span className="neon-text-cyan">Anish</span>
          </h1>
        </div>

        {/* Typewriter roles */}
        <div
          className={`mt-8 h-12 transition-all duration-500 ${phase >= 2 ? "opacity-100" : "opacity-0"}`}
        >
          <span
            className="text-xl md:text-2xl font-mono text-neon-pink"
            style={{ fontFamily: "'Share Tech Mono', monospace" }}
          >
            {roleText}
            <span
              className={`inline-block w-[2px] h-6 bg-neon-pink ml-1 align-middle ${showCursor ? "opacity-100" : "opacity-0"}`}
            />
          </span>
        </div>

        {/* Enter button */}
        <div
          className={`mt-12 transition-all duration-700 ${phase >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <button
            onClick={handleEnter}
            className="neon-button text-base px-10 py-4 tracking-[4px]"
            id="enter-portfolio-btn"
          >
            Enter Portfolio →
          </button>
          <div className="mt-4 text-muted-gray text-xs font-mono tracking-widest uppercase">
            ポートフォリオに入る
          </div>
        </div>
      </div>

      {/* Decorative corners */}
      <div className="absolute top-6 left-6 w-12 h-12 border-l border-t border-neon-cyan/30" />
      <div className="absolute top-6 right-6 w-12 h-12 border-r border-t border-neon-cyan/30" />
      <div className="absolute bottom-6 left-6 w-12 h-12 border-l border-b border-neon-red/30" />
      <div className="absolute bottom-6 right-6 w-12 h-12 border-r border-b border-neon-red/30" />

      {/* Side text */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 hidden md:block jp-accent-vertical">
        データアナリスト
      </div>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:block jp-accent-vertical">
        ポートフォリオ
      </div>
    </div>
  );
}
