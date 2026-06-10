"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { personalInfo } from "@/data/portfolio";

export default function AboutSection() {
  const { lang } = useApp();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const about = lang === "jp" ? personalInfo.aboutJP : personalInfo.aboutEN;

  return (
    <section id="about" ref={ref} className="relative py-24 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="jp-accent block mb-2">紹介</span>
          <h2 className="text-4xl md:text-5xl font-bold text-soft-white mb-4">
            {lang === "jp" ? "私について" : "Who Am I?"}
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            {about.map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                className="text-muted-gray leading-relaxed text-base"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* Terminal-style info card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="terminal-window"
          >
            <div className="terminal-header">
              <div className="terminal-dot bg-neon-red" />
              <div className="terminal-dot bg-yellow-500" />
              <div className="terminal-dot bg-green-500" />
              <span className="text-muted-gray text-xs font-mono ml-2">about_anish.sh</span>
            </div>
            <div className="terminal-body">
              <div className="mb-2">
                <span className="text-neon-red">$</span>{" "}
                <span className="text-soft-white">cat profile.json</span>
              </div>
              <pre className="text-xs leading-6 overflow-x-auto">
{`{
  "name": "${personalInfo.nameEN}",
  "role": "Data Analyst",
  "education": {
    "degree": "B.Tech AI & DS",
    "college": "Easwari Engineering",
    "batch": ${personalInfo.graduation}
  },
  "interests": [
    "Power BI",
    "Machine Learning",
    "Data Visualization",
    "NLP"
  ],
  "location": "${personalInfo.location}",
  "status": "Open to opportunities ✓"
}`}
              </pre>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-neon-red">$</span>
                <span className="text-soft-white">_</span>
                <span className="inline-block w-2 h-4 bg-neon-cyan animate-pulse-neon" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mt-20"
        >
          <div className="flex items-center justify-center gap-4 md:gap-8 overflow-x-auto pb-4">
            {[
              { year: "2023", label: lang === "jp" ? "大学入学" : "Started B.Tech", color: "#00F5FF" },
              { year: "2024", label: lang === "jp" ? "AI/ML研修" : "AI/ML Training", color: "#FF66CC" },
              { year: "2025", label: lang === "jp" ? "BI研修生" : "BI Trainee", color: "#FF3B3B" },
              { year: "2027", label: lang === "jp" ? "卒業" : "Graduation", color: "#00F5FF" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 md:gap-8">
                <div className="flex flex-col items-center gap-2 min-w-[80px]">
                  <div
                    className="w-4 h-4 rounded-full border-2"
                    style={{
                      borderColor: item.color,
                      boxShadow: `0 0 15px ${item.color}50`,
                      background: i <= 2 ? item.color : "transparent",
                    }}
                  />
                  <span
                    className="text-sm font-bold font-mono"
                    style={{ color: item.color }}
                  >
                    {item.year}
                  </span>
                  <span className="text-xs text-muted-gray text-center">
                    {item.label}
                  </span>
                </div>
                {i < 3 && (
                  <div
                    className="w-12 md:w-20 h-[2px] rounded"
                    style={{
                      background: `linear-gradient(90deg, ${item.color}, ${["#FF66CC", "#FF3B3B", "#00F5FF"][i]})`,
                      boxShadow: `0 0 8px ${item.color}30`,
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
