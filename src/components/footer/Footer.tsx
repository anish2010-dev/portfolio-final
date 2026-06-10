"use client";

import { personalInfo } from "@/data/portfolio";
import { FiLinkedin, FiGithub, FiMail, FiHeart } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="relative py-12 px-4 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-neon-cyan font-mono text-sm opacity-50">&lt;</span>
            <span className="text-soft-white font-bold tracking-wide">Anish S</span>
            <span className="text-neon-cyan font-mono text-sm opacity-50">/&gt;</span>
          </div>

          {/* Japanese accent */}
          <div className="text-center">
            <span className="text-muted-gray text-xs font-mono">
              Built with <FiHeart className="inline text-neon-red" size={12} /> & コーヒー
            </span>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-gray hover:text-neon-cyan transition-colors"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={18} />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-gray hover:text-neon-cyan transition-colors"
              aria-label="GitHub"
            >
              <FiGithub size={18} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-muted-gray hover:text-neon-red transition-colors"
              aria-label="Email"
            >
              <FiMail size={18} />
            </a>
          </div>
        </div>

        <div className="text-center mt-6 text-muted-gray/40 text-xs font-mono">
          © {new Date().getFullYear()} {personalInfo.nameEN}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
