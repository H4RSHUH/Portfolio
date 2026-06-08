'use client';

import { motion } from 'framer-motion';
import { MapPin, GraduationCap } from 'lucide-react';
import { PROFILE } from '@/lib/data';
import Terminal from '@/components/Terminal';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-20 pb-12"
    >
      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyber/[0.03] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-matrix/[0.02] rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-4xl mx-auto text-center">

        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/5 bg-void-800/60 backdrop-blur-sm mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-matrix animate-pulse" />
          <span className="text-xs font-mono text-gray-400">System Online</span>
          <span className="text-gray-600 mx-1">•</span>
          <MapPin size={11} className="text-gray-500" />
          <span className="text-xs font-mono text-gray-500">{PROFILE.location}</span>
        </motion.div>

        {/* Main heading — no "//" characters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ willChange: 'transform, opacity' }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-none mb-4">
            <span className="text-gray-100">{PROFILE.name}</span>
            {/* Glowing vertical line separator */}
            <span className="hero-separator" aria-hidden="true" />
            <span className="bg-gradient-to-r from-cyber via-matrix to-neon-purple bg-clip-text text-transparent">
              {PROFILE.role}
            </span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="text-base sm:text-lg text-gray-500 font-mono max-w-2xl mx-auto mb-4"
          style={{ willChange: 'transform, opacity' }}
        >
         MERN-Stack Developer passionate about DSA and AI.
        </motion.p>

        {/* Education meta row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mt-2 mb-10"
          style={{ willChange: 'transform, opacity' }}
        >
          <span className="flex items-center gap-1.5 text-sm font-mono text-gray-500">
            <GraduationCap size={14} className="text-matrix/60" />
            {PROFILE.education.institution}
          </span>
          <span className="text-gray-700">•</span>
          <span className="text-sm font-mono text-gray-500">
            Batch {PROFILE.education.batch}
          </span>
          <span className="text-gray-700">•</span>
          <span className="text-sm font-mono text-gray-500">
            CGPA: <span className="text-cyber">{PROFILE.education.cgpa}</span>
          </span>
        </motion.div>

        {/* Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          style={{ willChange: 'transform, opacity' }}
        >
          <Terminal />
        </motion.div>

      </div>
    </section>
  );
}
