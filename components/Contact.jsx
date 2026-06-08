'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Code2, Copy, Check, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from '@/components/icons';
import { PROFILE } from '@/lib/data';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = PROFILE.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    {
      name: 'GitHub',
      href: PROFILE.links.github,
      Icon: GithubIcon,
      handle: '@H4RSHUH',
      hoverClass: 'hover:text-gray-100 hover:border-gray-400/20',
    },
    {
      name: 'LinkedIn',
      href: PROFILE.links.linkedin,
      Icon: LinkedinIcon,
      handle: 'harsh-3055-garg',
      hoverClass: 'hover:text-cyber hover:border-cyber/30',
    },
    {
      name: 'LeetCode',
      href: PROFILE.links.leetcode,
      Icon: LeetcodeIcon,
      handle: '@H4RSHH',
      hoverClass: 'hover:text-matrix hover:border-matrix/30',
    },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto text-center">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
          style={{ willChange: 'transform, opacity' }}
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-cyber" />
            <span className="text-[10px] font-mono text-cyber uppercase tracking-[0.2em]">
              Establish Connection
            </span>
            <div className="w-8 h-px bg-gradient-to-r from-cyber to-transparent" />
          </div>

          {/* Command prompt headline */}
          <p className="text-sm font-mono text-matrix mb-4">
            <span className="text-gray-600">&gt;</span>{' '}
            <span className="text-matrix">Ready to build something great?</span>
            <span className="stream-blink text-matrix ml-1">▊</span>
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-100">
            Get In{' '}
            <span className="bg-gradient-to-r from-cyber to-matrix bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
        </motion.div>

        {/* Email Copy Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-8"
          style={{ willChange: 'transform, opacity' }}
        >
          <button
            onClick={handleCopy}
            id="copy-email"
            className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-xl
                       glass-panel hover:border-cyber/30 transition-all duration-300"
          >
            <Mail size={18} className="text-cyber/60" />
            <span className="font-mono text-sm sm:text-base text-gray-300 group-hover:text-gray-100 transition-colors">
              {PROFILE.email}
            </span>
            <span
              className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono transition-all duration-300 ${
                copied
                  ? 'bg-matrix/20 text-matrix border border-matrix/30'
                  : 'bg-void-700/50 text-gray-500 border border-white/5 group-hover:text-cyber group-hover:border-cyber/30'
              }`}
            >
              {copied ? <Check size={10} /> : <Copy size={10} />}
              {copied ? '✓ Copied!' : 'Copy'}
            </span>
          </button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-wrap justify-center gap-3"
          style={{ willChange: 'transform, opacity' }}
        >
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              id={`contact-${link.name.toLowerCase()}`}
              className={`group flex items-center gap-2.5 px-5 py-3 rounded-xl
                         glass-panel transition-all duration-300 ${link.hoverClass}`}
            >
              <link.Icon size={16} className="text-gray-500 group-hover:scale-110 transition-all" />
              <div className="text-left">
                <p className="text-xs font-mono text-gray-500 group-hover:text-inherit transition-colors">
                  {link.name}
                </p>
                <p className="text-xs font-mono text-gray-600">{link.handle}</p>
              </div>
              <ArrowUpRight size={12} className="text-gray-600 group-hover:text-inherit transition-colors ml-1" />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-20 pt-8 border-t border-white/5 max-w-3xl mx-auto"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-xs font-mono text-gray-600">
            <span className="text-cyber/40">&lt;/&gt;</span>{' '}
            Built by <span className="text-gray-400">Harsh</span> · 2026 · Deployed on Vercel
          </p>
          <p className="text-xs font-mono text-gray-700">
            © {new Date().getFullYear()} — All systems operational
          </p>
        </div>
      </motion.div>
    </section>
  );
}
