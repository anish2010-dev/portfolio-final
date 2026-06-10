"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { personalInfo } from "@/data/portfolio";
import { FiLinkedin, FiGithub, FiMail, FiMapPin, FiSend } from "react-icons/fi";

export default function ContactSection() {
  const { lang } = useApp();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Simulated send
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 3000);
    }, 1500);
  };

  return (
    <section id="contact" ref={ref} className="relative py-24 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="jp-accent block mb-2">連絡</span>
          <h2 className="text-4xl md:text-5xl font-bold text-soft-white mb-4">
            {lang === "jp" ? "お問い合わせ" : "Contact"}
          </h2>
          <p className="text-xl text-muted-gray font-mono max-w-lg mx-auto">
            {lang === "jp" ? "一緒に素晴らしいものを作りましょう。" : "Let's Build Something Amazing."}
          </p>
          <div className="section-divider mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Terminal-style contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dot bg-neon-red" />
                <div className="terminal-dot bg-yellow-500" />
                <div className="terminal-dot bg-green-500" />
                <span className="text-muted-gray text-xs font-mono ml-2">contact_info.sh</span>
              </div>
              <div className="terminal-body space-y-4">
                <div>
                  <span className="text-neon-red">$</span>{" "}
                  <span className="text-soft-white">echo $EMAIL</span>
                  <div className="ml-4 mt-1 text-neon-cyan">{personalInfo.email}</div>
                </div>
                <div>
                  <span className="text-neon-red">$</span>{" "}
                  <span className="text-soft-white">echo $LOCATION</span>
                  <div className="ml-4 mt-1 text-neon-cyan flex items-center gap-2">
                    <FiMapPin size={14} />
                    {lang === "jp" ? personalInfo.locationJP : personalInfo.location}
                  </div>
                </div>
                <div>
                  <span className="text-neon-red">$</span>{" "}
                  <span className="text-soft-white">echo $STATUS</span>
                  <div className="ml-4 mt-1 text-green-400">
                    ● {lang === "jp" ? "お仕事募集中" : "Open to opportunities"}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="flex gap-4 mt-6">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-button flex items-center gap-2 flex-1 justify-center"
              >
                <FiLinkedin size={16} />
                LinkedIn
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-button neon-button-pink flex items-center gap-2 flex-1 justify-center"
              >
                <FiGithub size={16} />
                GitHub
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-mono text-muted-gray mb-2 uppercase tracking-wider">
                  {lang === "jp" ? "名前" : "Name"}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  suppressHydrationWarning
                  className="w-full px-4 py-3 bg-white/3 border border-white/10 rounded-lg text-soft-white font-mono text-sm focus:outline-none focus:border-neon-cyan/50 focus:ring-1 focus:ring-neon-cyan/20 transition-colors placeholder-muted-gray/50"
                  placeholder={lang === "jp" ? "お名前" : "Your name"}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-mono text-muted-gray mb-2 uppercase tracking-wider">
                  {lang === "jp" ? "メール" : "Email"}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  suppressHydrationWarning
                  className="w-full px-4 py-3 bg-white/3 border border-white/10 rounded-lg text-soft-white font-mono text-sm focus:outline-none focus:border-neon-cyan/50 focus:ring-1 focus:ring-neon-cyan/20 transition-colors placeholder-muted-gray/50"
                  placeholder={lang === "jp" ? "メールアドレス" : "Your email"}
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-mono text-muted-gray mb-2 uppercase tracking-wider">
                  {lang === "jp" ? "メッセージ" : "Message"}
                </label>
                <textarea
                  id="contact-message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-white/3 border border-white/10 rounded-lg text-soft-white font-mono text-sm focus:outline-none focus:border-neon-cyan/50 focus:ring-1 focus:ring-neon-cyan/20 transition-colors resize-none placeholder-muted-gray/50"
                  placeholder={lang === "jp" ? "メッセージ" : "Your message"}
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                suppressHydrationWarning
                className="neon-button neon-button-red w-full flex items-center justify-center gap-2 py-4"
              >
                {sending ? (
                  <div className="loading-dots flex gap-1">
                    <span className="w-2 h-2 bg-neon-red rounded-full inline-block" />
                    <span className="w-2 h-2 bg-neon-red rounded-full inline-block" />
                    <span className="w-2 h-2 bg-neon-red rounded-full inline-block" />
                  </div>
                ) : sent ? (
                  <>
                    <FiMail size={16} />
                    {lang === "jp" ? "送信完了！" : "Message Sent!"}
                  </>
                ) : (
                  <>
                    <FiSend size={16} />
                    {lang === "jp" ? "メッセージを送信" : "Send Message"}
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
