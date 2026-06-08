'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { SKILLS, SKILL_PROJECT_MAP } from '@/lib/data';
import { useSkillHighlight } from '@/context/SkillHighlightContext';

const COLOR_STYLE = {
  cyber: {
    headerBg: 'bg-cyber/10', headerText: 'text-cyber',
    badgeBorder: 'border-cyber/15', badgeText: 'text-cyber/60',
    activeBorder: '#38bdf8', activeShadow: '0 0 10px rgba(56,189,248,0.3)',
  },
  matrix: {
    headerBg: 'bg-matrix/10', headerText: 'text-matrix',
    badgeBorder: 'border-matrix/15', badgeText: 'text-matrix/60',
    activeBorder: '#10b981', activeShadow: '0 0 10px rgba(16,185,129,0.3)',
  },
  purple: {
    headerBg: 'bg-neon-purple/10', headerText: 'text-neon-purple',
    badgeBorder: 'border-neon-purple/15', badgeText: 'text-neon-purple/60',
    activeBorder: '#a78bfa', activeShadow: '0 0 10px rgba(167,139,250,0.3)',
  },
  amber: {
    headerBg: 'bg-neon-amber/10', headerText: 'text-neon-amber',
    badgeBorder: 'border-neon-amber/15', badgeText: 'text-neon-amber/60',
    activeBorder: '#fbbf24', activeShadow: '0 0 10px rgba(251,191,36,0.3)',
  },
  pink: {
    headerBg: 'bg-neon-pink/10', headerText: 'text-neon-pink',
    badgeBorder: 'border-neon-pink/15', badgeText: 'text-neon-pink/60',
    activeBorder: '#f472b6', activeShadow: '0 0 10px rgba(244,114,182,0.3)',
  },
};

function SkillBadge({ skill, colorKey }) {
  const style = COLOR_STYLE[colorKey] || COLOR_STYLE.cyber;
  const { setHighlightedSkill } = useSkillHighlight();
  const [hovered, setHovered] = useState(false);
  const [pulsing, setPulsing] = useState(false);

  // Listen for cross-component skill-hover event from Projects tech tags
  useEffect(() => {
    const handler = (e) => {
      if (e.detail === skill) setPulsing(true);
      else setPulsing(false);
    };
    window.addEventListener('skill-hover', handler);
    return () => window.removeEventListener('skill-hover', handler);
  }, [skill]);

  const isActive = hovered || pulsing;

  return (
    <div
      onMouseEnter={() => { setHovered(true); setHighlightedSkill(skill); }}
      onMouseLeave={() => { setHovered(false); setHighlightedSkill(null); }}
      className="skill-tag px-3 py-1.5 rounded-lg text-xs font-mono cursor-default"
      title={SKILL_PROJECT_MAP[skill]?.length ? `Used in: ${SKILL_PROJECT_MAP[skill].join(', ')}` : undefined}
      style={{
        listStyle: 'none',
        listStyleType: 'none',
        border: `1px solid ${isActive ? style.activeBorder : 'rgba(255,255,255,0.05)'}`,
        color: isActive ? style.activeBorder : undefined,
        boxShadow: isActive ? style.activeShadow : 'none',
        transform: isActive ? 'scale(1.05)' : 'scale(1)',
        transition: 'all 0.4s ease',
        willChange: 'transform, border-color, box-shadow',
        background: 'rgba(26,32,53,0.4)',
      }}
    >
      {skill}
    </div>
  );
}

function SkillCategory({ name, data, index }) {
  const style = COLOR_STYLE[data.color] || COLOR_STYLE.cyber;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass-panel rounded-xl overflow-hidden"
      style={{ willChange: 'transform, opacity' }}
    >
      {/* Category Header */}
      <div className={`px-5 py-3 border-b border-white/5 flex items-center gap-2 ${style.headerBg}`}>
        <span className={`text-xs font-mono font-semibold ${style.headerText} uppercase tracking-wider`}>
          {name}
        </span>
        <span className="ml-auto text-[10px] font-mono text-gray-600">{data.items.length} items</span>
      </div>

      {/* Skills — no bullets, no dots */}
      <div className="p-4 flex flex-wrap gap-2" style={{ listStyle: 'none' }}>
        {data.items.map((skill) => (
          <SkillBadge key={skill} skill={skill} colorKey={data.color} />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28 px-4 sm:px-6">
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
            <div className="w-8 h-px bg-gradient-to-r from-matrix to-transparent" />
            <span className="text-[10px] font-mono text-matrix uppercase tracking-[0.2em]">
              Tech Inventory
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-100">
            Skills{' '}
            <span className="bg-gradient-to-r from-matrix to-cyber bg-clip-text text-transparent">
              Matrix
            </span>
          </h2>
          <p className="text-sm text-gray-500 font-mono mt-2 max-w-xl">
            Hover any skill to cross-reference it with the project architectures above.
          </p>
        </motion.div>

        {/* 3-column grid (2 on tablet, 1 on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(SKILLS).map(([name, data], index) => (
            <SkillCategory key={name} name={name} data={data} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
