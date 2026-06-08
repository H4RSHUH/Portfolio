'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink, ChevronRight,
  FileUp, Server, Brain, Database, Shield, LayoutDashboard, Monitor, Zap, Sparkles,
} from 'lucide-react';
import { GithubIcon } from '@/components/icons';
import ProjectDrawer from '@/components/ProjectDrawer';
import { PROJECTS } from '@/lib/data';
import { useSkillHighlight } from '@/context/SkillHighlightContext';

const ICON_MAP = {
  FileUp, Server, Brain, Database, Shield, LayoutDashboard, Monitor, Zap, Sparkles,
};

const COLOR_MAP = {
  cyber:  { text: 'text-cyber',        bg: 'rgba(56,189,248,0.08)',   line: '#38bdf8' },
  matrix: { text: 'text-matrix',       bg: 'rgba(16,185,129,0.08)',   line: '#10b981' },
  purple: { text: 'text-neon-purple',  bg: 'rgba(167,139,250,0.08)',  line: '#a78bfa' },
  amber:  { text: 'text-neon-amber',   bg: 'rgba(251,191,36,0.08)',   line: '#fbbf24' },
  pink:   { text: 'text-neon-pink',    bg: 'rgba(244,114,182,0.08)',  line: '#f472b6' },
};

function FlowArrow({ direction = 'right' }) {
  if (direction === 'down') {
    return (
      <div className="flex justify-center py-1 lg:hidden">
        <div className="flex flex-col items-center">
          <div className="w-px h-5 bg-gradient-to-b from-cyber/30 to-matrix/30" />
          <ChevronRight size={13} className="text-cyber/40 rotate-90 -mt-1" />
        </div>
      </div>
    );
  }
  return (
    <div className="hidden lg:flex items-center px-1 flex-shrink-0">
      <div className="w-6 h-px bg-gradient-to-r from-cyber/30 to-matrix/30" />
      <ChevronRight size={13} className="text-cyber/40 -ml-1" />
    </div>
  );
}

function ArchitectureNode({ node, onClick, isActive, shouldPulse }) {
  const IconComponent = ICON_MAP[node.icon] || Server;
  const colors = COLOR_MAP[node.color] || COLOR_MAP.cyber;

  return (
    <motion.button
      onClick={() => onClick(node)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`relative group w-full lg:flex-1 p-4 rounded-xl text-left node-block
        ${shouldPulse ? 'skill-pulse' : ''}`}
      style={{
        /* Permanent baseline border — ONLY color changes, never box-model */
        border: `1px solid ${isActive ? colors.line : 'rgba(255,255,255,0.05)'}`,
        background: isActive ? `${colors.line}12` : 'rgba(26,32,53,0.45)',
        boxShadow: isActive ? `0 0 15px rgba(56, 189, 248, 0.2)` : 'none',
        willChange: 'transform, opacity',
        transition: 'border-color 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease',
      }}
      id={`node-${node.id}`}
    >
      {/* Icon */}
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
        style={{ background: colors.bg }}
      >
        <IconComponent size={20} className={colors.text} />
      </div>

      {/* Label */}
      <p className={`text-sm font-medium transition-colors ${isActive ? 'text-gray-100' : 'text-gray-300'}`}>
        {node.label}
      </p>

      {/* Hint */}
      <p className={`text-[10px] font-mono mt-1.5 transition-colors ${isActive ? colors.text : 'text-gray-600'}`}>
        {isActive ? 'Click to close' : 'Click to inspect →'}
      </p>

      {/* Active indicator — clean inset top border, no layoutId artifacts */}
      {isActive && (
        <div
          className="absolute top-0 left-3 right-3 h-px rounded-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${colors.line}, transparent)`,
          }}
        />
      )}
    </motion.button>
  );
}

function ProjectCard({ project, index }) {
  const [activeNode, setActiveNode] = useState(null);
  const { highlightedProjects } = useSkillHighlight();
  const shouldPulseProject = highlightedProjects.includes(project.id);

  const handleNodeClick = (node) => {
    setActiveNode(activeNode?.id === node.id ? null : node);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className={`relative glass-panel rounded-2xl p-6 sm:p-8 transition-all duration-500
        ${shouldPulseProject ? 'ring-1 ring-cyber/20 shadow-lg shadow-cyber/10' : ''}`}
      id={`project-${project.id}`}
      style={{ willChange: 'transform, opacity' }}
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1.5 h-1.5 rounded-full bg-cyber animate-pulse" />
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
              Project {String(index + 1).padStart(2, '0')}
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-100">{project.name}</h3>
          <p className="text-sm text-gray-500 font-mono mt-0.5">{project.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              id={`project-${project.id}-live`}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-lg
                         border border-matrix/30 text-matrix hover:bg-matrix/10 transition-all"
            >
              <ExternalLink size={11} /> Live Demo
            </a>
          )}
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            id={`project-${project.id}-github`}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-lg
                       border border-white/5 text-gray-400 hover:text-cyber hover:border-cyber/30 transition-all"
          >
            <GithubIcon size={11} /> Source
          </a>
        </div>
      </div>

      {/* Tech tags — hover emits skill-hover event */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        {project.tech.map((t) => (
          <span
            key={t}
            className="px-2 py-0.5 text-[10px] font-mono rounded-md cursor-default
                       border border-white/5 text-gray-500 bg-void-700/40
                       hover:border-cyber/30 hover:text-cyber/70 transition-all duration-200"
            onMouseEnter={() =>
              typeof window !== 'undefined' &&
              window.dispatchEvent(new CustomEvent('skill-hover', { detail: t }))
            }
            onMouseLeave={() =>
              typeof window !== 'undefined' &&
              window.dispatchEvent(new CustomEvent('skill-hover', { detail: null }))
            }
          >
            {t}
          </span>
        ))}
      </div>

      {/* Architecture flow diagram */}
      <div className="relative">

        {/* ── Desktop: horizontal row + single shared drawer below ── */}
        <div className="hidden lg:flex lg:items-stretch gap-2">
          {project.nodes.map((node, i) => (
            <div key={node.id} className="contents">
              <ArchitectureNode
                node={node}
                onClick={handleNodeClick}
                isActive={activeNode?.id === node.id}
                shouldPulse={shouldPulseProject}
              />
              {i < project.nodes.length - 1 && <FlowArrow direction="right" />}
            </div>
          ))}
        </div>
        <div className="hidden lg:block">
          <AnimatePresence>
            {activeNode && (
              <ProjectDrawer
                key={activeNode.id}
                node={activeNode}
                onClose={() => setActiveNode(null)}
              />
            )}
          </AnimatePresence>
        </div>

        {/* ── Mobile: vertical stack, drawer inline below each node ── */}
        <div className="flex flex-col gap-0 lg:hidden">
          {project.nodes.map((node, i) => (
            <div key={node.id}>
              <ArchitectureNode
                node={node}
                onClick={handleNodeClick}
                isActive={activeNode?.id === node.id}
                shouldPulse={shouldPulseProject}
              />
              <AnimatePresence>
                {activeNode?.id === node.id && (
                  <ProjectDrawer
                    key={`mob-${node.id}`}
                    node={activeNode}
                    onClose={() => setActiveNode(null)}
                  />
                )}
              </AnimatePresence>
              {i < project.nodes.length - 1 && <FlowArrow direction="down" />}
            </div>
          ))}
        </div>

      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-28 px-4 sm:px-6">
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
            <div className="w-8 h-px bg-gradient-to-r from-cyber to-transparent" />
            <span className="text-[10px] font-mono text-cyber uppercase tracking-[0.2em]">
              System Architecture
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-100">
            Project{' '}
            <span className="bg-gradient-to-r from-cyber to-matrix bg-clip-text text-transparent">
              Blueprints
            </span>
          </h2>
          <p className="text-sm text-gray-500 font-mono mt-2 max-w-xl">
            Interactive architecture diagrams — click any node to inspect implementation details.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="space-y-8">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
