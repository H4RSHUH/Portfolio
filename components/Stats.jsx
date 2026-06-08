'use client';

import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '@/lib/data';

const STAT_ITEMS = [
  { label: 'Problems Solved', value: PROFILE.stats.cpProblems, suffix: '+', decimal: false },
  { label: 'LeetCode Streak', value: PROFILE.stats.leetcodeStreak, suffix: ' Days', decimal: false },
  { label: 'Badges', value: 5, decimal: false },
  { label: 'CGPA', value: PROFILE.stats.cgpa, suffix: '', decimal: true },
];

function AnimatedCounter({ value, suffix, decimal, active }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1800;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = decimal
        ? (eased * value).toFixed(2)
        : Math.floor(eased * value);
      setCount(current);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, value, decimal]);

  return (
    <span className="text-3xl sm:text-4xl font-bold font-mono bg-gradient-to-r from-cyber to-matrix bg-clip-text text-transparent">
      {count}{suffix}
    </span>
  );
}

export default function Stats() {
  const sectionRef = useRef(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="stats" className="relative py-20 sm:py-28 px-4 sm:px-6" ref={sectionRef}>
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-12 sm:mb-16"
          style={{ willChange: 'transform, opacity' }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-px bg-gradient-to-r from-neon-purple to-transparent" />
            <span className="text-[10px] font-mono text-neon-purple uppercase tracking-[0.2em]">
              Performance Metrics
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-100">
            Coding{' '}
            <span className="bg-gradient-to-r from-neon-purple to-cyber bg-clip-text text-transparent">
              Stats
            </span>
          </h2>
        </motion.div>

        {/* Animated Counter Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          style={{ willChange: 'transform, opacity' }}
        >
          {STAT_ITEMS.map((s) => (
            <div
              key={s.label}
              className="glass-panel rounded-xl p-5 flex flex-col items-center gap-1"
            >
              <AnimatedCounter
                value={s.value}
                suffix={s.suffix}
                decimal={s.decimal}
                active={triggered}
              />
              <span className="text-xs text-gray-500 font-mono text-center">{s.label}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
