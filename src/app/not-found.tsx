"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-bg-dark relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-20" />

      {/* Content */}
      <div className="relative z-10 text-center">
        {/* Glitch 404 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1
            className="text-[120px] md:text-[200px] font-bold leading-none glitch-text neon-text-cyan"
            data-text="404"
          >
            404
          </h1>
        </motion.div>

        {/* Japanese text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-2xl mb-2"
          style={{ fontFamily: "'Noto Sans JP', sans-serif", color: "#FF3B3B" }}
        >
          迷子になりました
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-muted-gray font-mono text-lg mb-8"
        >
          Lost in the Matrix
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <Link
            href="/"
            className="neon-button inline-block"
          >
            ← Return Home
          </Link>
        </motion.div>

        {/* Terminal style error */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-12 text-left inline-block"
        >
          <div className="terminal-window max-w-md">
            <div className="terminal-header">
              <div className="terminal-dot bg-neon-red" />
              <div className="terminal-dot bg-yellow-500" />
              <div className="terminal-dot bg-green-500" />
              <span className="text-muted-gray text-xs font-mono ml-2">error.log</span>
            </div>
            <div className="terminal-body text-xs">
              <p><span className="text-neon-red">ERROR</span> Page not found</p>
              <p className="text-muted-gray mt-1">The requested resource does not exist.</p>
              <p className="text-muted-gray mt-1">Please check the URL and try again.</p>
              <div className="mt-2 flex items-center gap-1">
                <span className="text-neon-red">$</span>
                <span className="text-soft-white">_</span>
                <span className="w-2 h-4 bg-neon-cyan animate-pulse-neon inline-block" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-6 left-6 w-12 h-12 border-l border-t border-neon-red/30" />
      <div className="absolute top-6 right-6 w-12 h-12 border-r border-t border-neon-red/30" />
      <div className="absolute bottom-6 left-6 w-12 h-12 border-l border-b border-neon-red/30" />
      <div className="absolute bottom-6 right-6 w-12 h-12 border-r border-b border-neon-red/30" />
    </div>
  );
}
