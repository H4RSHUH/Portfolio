import { motion } from 'framer-motion';
import { MapPin, GraduationCap, ArrowDown } from 'lucide-react';
import { PROFILE } from '../data';
import AISandbox from './AISandbox';
import { useInView } from '../hooks';

export default function Hero() {
  const [ref, inView] = useInView({ threshold: 0.1 });

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-20 pb-12"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyber/[0.03] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-matrix/[0.02] rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-4xl mx-auto text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-void-800/60 backdrop-blur-sm mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-matrix animate-pulse" />
          <span className="text-xs font-mono text-gray-400">System Online</span>
          <span className="text-gray-600 mx-1">•</span>
          <MapPin size={11} className="text-gray-500" />
          <span className="text-xs font-mono text-gray-500">{PROFILE.location}</span>
        </motion.div>

        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-none mb-4">
            <span className="text-gray-100">{PROFILE.name}</span>
            <span className="hero-separator" aria-hidden="true" />
            <span className="bg-gradient-to-r from-cyber via-matrix to-neon-purple bg-clip-text text-transparent">
              {PROFILE.role}
            </span>
          </h1>
        </motion.div>

        {/* Sub info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mt-4 mb-10"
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

        {/* AI Sandbox */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <AISandbox />
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="mt-12"
        >
          <a href="#projects" className="inline-flex flex-col items-center gap-1 text-gray-600 hover:text-cyber transition-colors group">
            <span className="text-[10px] font-mono tracking-widest uppercase">Explore</span>
            <ArrowDown size={16} className="animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
