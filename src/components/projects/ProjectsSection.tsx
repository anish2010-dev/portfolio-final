"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { projects } from "@/data/portfolio";

export default function ProjectsSection() {
  const { lang } = useApp();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" ref={ref} className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="jp-accent block mb-2">作品</span>
          <h2 className="text-4xl md:text-5xl font-bold text-soft-white mb-4">
            {lang === "jp" ? "プロジェクト" : "Projects"}
          </h2>
          <div className="section-divider" />
        </motion.div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => {
            const title = lang === "jp" ? project.titleJP : project.titleEN;
            const desc = lang === "jp" ? project.descJP : project.descEN;
            const features = lang === "jp" ? project.featuresJP : project.featuresEN;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                className="glass-card overflow-hidden group"
              >
                {/* Project Preview Header */}
                <div
                  className="relative h-48 flex items-center justify-center overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${project.color}10, ${project.color}05, transparent)`,
                  }}
                >
                  {/* Decorative grid */}
                  <div className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `linear-gradient(${project.color}20 1px, transparent 1px), linear-gradient(90deg, ${project.color}20 1px, transparent 1px)`,
                      backgroundSize: "20px 20px",
                    }}
                  />

                  {/* Big icon */}
                  <span className="text-6xl group-hover:scale-125 transition-transform duration-500">
                    {project.icon}
                  </span>

                  {/* Glow effect on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle at center, ${project.color}15, transparent 70%)`,
                    }}
                  />

                  {/* Corner decoration */}
                  <div className="absolute top-3 right-3 text-xs font-mono opacity-40" style={{ color: project.color }}>
                    PROJECT_0{i + 1}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3
                    className="text-xl font-bold mb-2 transition-colors duration-300"
                    style={{ color: project.color }}
                  >
                    {title}
                  </h3>
                  <p className="text-muted-gray text-sm mb-4 leading-relaxed">
                    {desc}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t, j) => (
                      <span
                        key={j}
                        className="px-2 py-1 text-xs font-mono rounded"
                        style={{
                          background: `${project.color}10`,
                          color: project.color,
                          border: `1px solid ${project.color}30`,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Features */}
                  <ul className="space-y-1.5">
                    {features.map((f, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-muted-gray">
                        <span style={{ color: project.color }} className="mt-0.5">▸</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom glow line */}
                <div
                  className="h-[2px] w-0 group-hover:w-full transition-all duration-700"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
