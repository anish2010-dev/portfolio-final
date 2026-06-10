"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { skillCategories } from "@/data/portfolio";

function RadarChart({ skills, inView }: { skills: { name: string; level: number }[]; inView: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = 250;
    const center = size / 2;
    const radius = size / 2 - 40;
    canvas.width = size;
    canvas.height = size;

    ctx.clearRect(0, 0, size, size);

    const n = skills.length;
    const angleStep = (2 * Math.PI) / n;

    // Draw grid rings
    for (let ring = 1; ring <= 4; ring++) {
      const r = (radius * ring) / 4;
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const x = center + r * Math.cos(angle);
        const y = center + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(0, 245, 255, 0.08)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Draw spokes
    for (let i = 0; i < n; i++) {
      const angle = i * angleStep - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.lineTo(center + radius * Math.cos(angle), center + radius * Math.sin(angle));
      ctx.strokeStyle = "rgba(0, 245, 255, 0.06)";
      ctx.stroke();
    }

    // Draw data polygon
    if (inView) {
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const idx = i % n;
        const angle = idx * angleStep - Math.PI / 2;
        const r = (radius * skills[idx].level) / 100;
        const x = center + r * Math.cos(angle);
        const y = center + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.fillStyle = "rgba(0, 245, 255, 0.1)";
      ctx.fill();
      ctx.strokeStyle = "rgba(0, 245, 255, 0.6)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw points
      for (let i = 0; i < n; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const r = (radius * skills[i].level) / 100;
        const x = center + r * Math.cos(angle);
        const y = center + r * Math.sin(angle);

        ctx.beginPath();
        ctx.arc(x, y, 3, 0, 2 * Math.PI);
        ctx.fillStyle = "#00F5FF";
        ctx.fill();

        // Glow
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, 2 * Math.PI);
        ctx.fillStyle = "rgba(0, 245, 255, 0.2)";
        ctx.fill();
      }

      // Labels
      ctx.font = "10px 'Share Tech Mono', monospace";
      ctx.fillStyle = "#888888";
      ctx.textAlign = "center";
      for (let i = 0; i < n; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const x = center + (radius + 20) * Math.cos(angle);
        const y = center + (radius + 20) * Math.sin(angle);
        ctx.fillText(skills[i].name, x, y + 4);
      }
    }
  }, [skills, inView]);

  useEffect(() => {
    draw();
  }, [draw]);

  return <canvas ref={canvasRef} className="mx-auto" style={{ width: 250, height: 250 }} />;
}

function SkillBar({ name, level, delay, inView }: { name: string; level: number; delay: number; inView: boolean }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => setWidth(level), delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [inView, level, delay]);

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm text-soft-white font-mono">{name}</span>
        <span className="text-xs text-neon-cyan font-mono">{width}%</span>
      </div>
      <div className="skill-bar-bg">
        <div
          className="skill-bar-fill"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const { lang } = useApp();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  // Pick first category for radar
  const radarCategory = skillCategories[2]; // AI & ML

  return (
    <section id="skills" ref={ref} className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="jp-accent block mb-2">技能</span>
          <h2 className="text-4xl md:text-5xl font-bold text-soft-white mb-4">
            {lang === "jp" ? "スキル" : "Skills"}
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="glass-card p-6 flex flex-col items-center justify-center"
          >
            <h3 className="text-sm font-mono text-neon-cyan mb-4 uppercase tracking-wider">
              {lang === "jp" ? radarCategory.nameJP : radarCategory.nameEN}
            </h3>
            <RadarChart skills={radarCategory.skills} inView={inView} />
          </motion.div>

          {/* Skill Bars */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {skillCategories.map((category, ci) => (
              <motion.div
                key={ci}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + ci * 0.1, duration: 0.6 }}
                className="glass-card p-5"
              >
                <h3
                  className="text-sm font-mono uppercase tracking-wider mb-4 pb-2"
                  style={{
                    color: ["#00F5FF", "#FF3B3B", "#FF66CC", "#00F5FF", "#FF3B3B"][ci],
                    borderBottom: `1px solid ${["#00F5FF", "#FF3B3B", "#FF66CC", "#00F5FF", "#FF3B3B"][ci]}20`,
                  }}
                >
                  {lang === "jp" ? category.nameJP : category.nameEN}
                </h3>
                <div className="space-y-3">
                  {category.skills.map((skill, si) => (
                    <SkillBar
                      key={si}
                      name={skill.name}
                      level={skill.level}
                      delay={0.3 + ci * 0.1 + si * 0.05}
                      inView={inView}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
