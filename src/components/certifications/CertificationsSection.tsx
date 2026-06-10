"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { certifications } from "@/data/portfolio";
import { FiCheckCircle } from "react-icons/fi";

export default function CertificationsSection() {
  const { lang } = useApp();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" ref={ref} className="relative py-24 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="jp-accent block mb-2">資格</span>
          <h2 className="text-4xl md:text-5xl font-bold text-soft-white mb-4">
            {lang === "jp" ? "認定資格" : "Certifications"}
          </h2>
          <div className="section-divider" />
        </motion.div>

        {/* Certificate Cards */}
        <div className="grid sm:grid-cols-2 gap-6">
          {certifications.map((cert, i) => {
            const title = lang === "jp" ? cert.titleJP : cert.titleEN;
            const colors = ["#00F5FF", "#FF66CC", "#FF3B3B", "#00F5FF"];
            const color = colors[i % colors.length];

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: 0.2 + i * 0.12, duration: 0.6 }}
                className="glass-card p-6 relative group overflow-hidden"
              >
                {/* Verification badge */}
                <div className="cert-badge">
                  <FiCheckCircle size={16} className="text-bg-dark" />
                </div>

                {/* Background glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at top right, ${color}10, transparent 70%)`,
                  }}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <span className="text-3xl mb-4 block">{cert.icon}</span>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-soft-white mb-2 leading-snug">
                    {title}
                  </h3>

                  {/* Issuer */}
                  <p className="text-sm font-mono" style={{ color }}>
                    {cert.issuer}
                  </p>

                  {/* Verified tag */}
                  <div className="mt-4 inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-mono"
                    style={{
                      background: `${color}10`,
                      color,
                      border: `1px solid ${color}25`,
                    }}
                  >
                    <FiCheckCircle size={12} />
                    {lang === "jp" ? "認証済み" : "Verified"}
                  </div>
                </div>

                {/* Bottom line animation */}
                <div
                  className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-700"
                  style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
