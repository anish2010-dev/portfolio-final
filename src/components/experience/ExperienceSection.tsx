"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { experiences } from "@/data/portfolio";
import { FiBriefcase } from "react-icons/fi";

export default function ExperienceSection() {
  const { lang } = useApp();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={ref} className="relative py-24 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="jp-accent block mb-2">経験</span>
          <h2 className="text-4xl md:text-5xl font-bold text-soft-white mb-4">
            {lang === "jp" ? "職務経験" : "Experience"}
          </h2>
          <div className="section-divider" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] md:-translate-x-[1px]"
            style={{
              background: "linear-gradient(180deg, transparent, #00F5FF, #FF3B3B, transparent)",
            }}
          />

          {experiences.map((exp, i) => {
            const isLeft = i % 2 === 0;
            const highlights = lang === "jp" ? exp.highlightsJP : exp.highlightsEN;
            const title = lang === "jp" ? exp.titleJP : exp.titleEN;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.3, duration: 0.7 }}
                className={`relative flex items-start mb-16 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                } flex-row`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <div className="timeline-dot flex items-center justify-center">
                    <FiBriefcase size={8} className="text-neon-cyan" />
                  </div>
                </div>

                {/* Content */}
                <div className={`ml-16 md:ml-0 ${isLeft ? "md:mr-auto md:pr-12 md:w-[45%]" : "md:ml-auto md:pl-12 md:w-[45%]"}`}>
                  <div className="glass-card p-6">
                    {/* Duration badge */}
                    <div className="inline-block px-3 py-1 mb-3 rounded text-xs font-mono"
                      style={{
                        background: i === 0 ? "rgba(0, 245, 255, 0.1)" : "rgba(255, 102, 204, 0.1)",
                        color: i === 0 ? "#00F5FF" : "#FF66CC",
                        border: `1px solid ${i === 0 ? "rgba(0, 245, 255, 0.2)" : "rgba(255, 102, 204, 0.2)"}`,
                      }}
                    >
                      {exp.duration}
                    </div>

                    <h3 className="text-lg font-bold text-soft-white mb-1">
                      {title}
                    </h3>
                    <p className="text-neon-cyan text-sm font-mono mb-4">
                      @ {exp.company}
                    </p>

                    <ul className="space-y-2">
                      {highlights.map((h, j) => (
                        <motion.li
                          key={j}
                          initial={{ opacity: 0, x: -10 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.5 + i * 0.3 + j * 0.08, duration: 0.4 }}
                          className="flex items-start gap-2 text-sm text-muted-gray"
                        >
                          <span className="text-neon-cyan mt-1 text-xs">▹</span>
                          {h}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
