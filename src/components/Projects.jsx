import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  X,
  FileUp,
  Server,
  Brain,
  Database,
  Shield,
  LayoutDashboard,
  Monitor,
  Zap,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { GithubIcon } from './icons';
import { PROJECTS } from '../data';
import { useInView } from '../hooks';
import { useSkillHighlight } from '../context/SkillHighlightContext';

const ICON_MAP = {
  FileUp, Server, Brain, Database, Shield, LayoutDashboard, Monitor, Zap, Sparkles,
};

const COLOR_MAP = {
  cyber: {
    bg: 'bg-cyber/10',
    border: 'border-cyber/30',
    text: 'text-cyber',
    glow: 'shadow-cyber/20',
    line: '#38bdf8',
    activeBg: 'bg-cyber/20',
  },
  matrix: {
    bg: 'bg-matrix/10',
    border: 'border-matrix/30',
    text: 'text-matrix',
    glow: 'shadow-matrix/20',
    line: '#10b981',
    activeBg: 'bg-matrix/20',
  },
  purple: {
    bg: 'bg-neon-purple/10',
    border: 'border-neon-purple/30',
    text: 'text-neon-purple',
    glow: 'shadow-neon-purple/20',
    line: '#a78bfa',
    activeBg: 'bg-neon-purple/20',
  },
  amber: {
    bg: 'bg-neon-amber/10',
    border: 'border-neon-amber/30',
    text: 'text-neon-amber',
    glow: 'shadow-neon-amber/20',
    line: '#fbbf24',
    activeBg: 'bg-neon-amber/20',
  },
};

function FlowArrow({ direction = 'right' }) {
  if (direction === 'down') {
    return (
      <div className="flex justify-center py-1">
        <div className="flex flex-col items-center">
          <div className="w-px h-6 bg-gradient-to-b from-cyber/40 to-matrix/40" />
          <ChevronRight size={14} className="text-cyber/50 rotate-90 -mt-1" />
        </div>
      </div>
    );
  }
  return (
    <div className="hidden lg:flex items-center px-1 flex-shrink-0">
      <div className="flex items-center">
        <div className="w-8 h-px bg-gradient-to-r from-cyber/40 to-matrix/40" />
        <ChevronRight size={14} className="text-cyber/50 -ml-1" />
      </div>
    </div>
  );
}

function ArchitectureNode({ node, onClick, isActive, shouldPulse }) {
  const IconComponent = ICON_MAP[node.icon] || Server;
  const colors = COLOR_MAP[node.color] || COLOR_MAP.cyber;

  return (
    <motion.button
      onClick={() => onClick(node)}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={`relative group w-full lg:flex-1 p-4 rounded-xl text-left
        will-change-[transform,box-shadow,border-color]
        transition-[border-color,box-shadow,background-color] duration-300 ease-out
        ${shouldPulse ? 'skill-pulse' : ''}
      `}
      style={{
        border: `1px solid ${isActive ? colors.line : 'rgba(56,189,248,0.12)'}`,
        backgroundColor: isActive ? `${colors.line}15` : 'rgba(26,32,53,0.4)',
        boxShadow: isActive
          ? `0 0 15px ${colors.line}33, 0 0 30px ${colors.line}11`
          : 'none',
      }}
      id={`node-${node.id}`}
    >
      {/* Icon */}
      <div
        className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center mb-3 transition-shadow duration-300`}
        style={isActive ? { boxShadow: `0 0 10px ${colors.line}44` } : {}}
      >
        <IconComponent size={20} className={colors.text} />
      </div>

      {/* Label */}
      <p className={`text-sm font-medium ${isActive ? 'text-gray-100' : 'text-gray-300'} transition-colors`}>
        {node.label}
      </p>

      {/* Hover hint */}
      <p className={`text-[10px] font-mono mt-2 transition-colors ${isActive ? colors.text : 'text-gray-600'}`}>
        {isActive ? 'Click to close' : 'Click to inspect →'}
      </p>

      {/* Active indicator bar — uses transform for GPU acceleration */}
      {isActive && (
        <motion.div
          layoutId={`active-indicator-${node.id}`}
          className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl"
          style={{
            background: `linear-gradient(90deg, ${colors.line}, transparent)`,
            transform: 'translateZ(0)',
          }}
        />
      )}
    </motion.button>
  );
}

function DetailDrawer({ node, onClose }) {
  if (!node) return null;
  const colors = COLOR_MAP[node.color] || COLOR_MAP.cyber;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="overflow-hidden"
    >
      <div className={`mt-4 p-5 rounded-xl border ${colors.border} ${colors.bg} relative`}>
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1 text-gray-500 hover:text-gray-300 transition-colors"
          aria-label="Close detail"
        >
          <X size={14} />
        </button>
        <div className="flex items-start gap-3">
          <div className={`w-8 h-8 rounded-lg ${colors.bg} flex items-center justify-center flex-shrink-0`}>
            {(() => {
              const Icon = ICON_MAP[node.icon] || Server;
              return <Icon size={16} className={colors.text} />;
            })()}
          </div>
          <div>
            <h4 className={`text-sm font-semibold ${colors.text} mb-2`}>{node.label}</h4>
            <p className="text-sm text-gray-400 leading-relaxed">{node.detail}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectCard({ project, index }) {
  const [activeNode, setActiveNode] = useState(null);
  const [ref, inView] = useInView({ threshold: 0.1 });
  const { highlightedProjects } = useSkillHighlight();

  const shouldPulseProject = highlightedProjects.includes(project.id);

  const handleNodeClick = (node) => {
    setActiveNode(activeNode?.id === node.id ? null : node);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`relative glass-panel rounded-2xl p-6 sm:p-8 transition-all duration-500
        ${shouldPulseProject ? 'ring-1 ring-cyber/30 shadow-lg shadow-cyber/10' : ''}
      `}
      id={`project-${project.id}`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-cyber animate-pulse" />
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
              Project {String(index + 1).padStart(2, '0')}
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-100">
            {project.name}
          </h3>
          <p className="text-sm text-gray-500 font-mono mt-1">{project.subtitle}</p>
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
              <ExternalLink size={12} />
              Live Demo
            </a>
          )}
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            id={`project-${project.id}-github`}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-lg
                       border border-border text-gray-400 hover:text-cyber hover:border-cyber/30 transition-all"
          >
            <GithubIcon size={12} />
            Source
          </a>
        </div>
      </div>

      {/* Tech Tags */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        {project.tech.map((t) => (
          <span
            key={t}
            className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-void-700/60 border border-border text-gray-500"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Architecture Diagram */}
      <div className="relative">
        <div className="flex flex-col lg:flex-row lg:items-stretch gap-2">
          {project.nodes.map((node, i) => (
            <div key={node.id} className="contents">
              <ArchitectureNode
                node={node}
                onClick={handleNodeClick}
                isActive={activeNode?.id === node.id}
                shouldPulse={shouldPulseProject}
              />
              {i < project.nodes.length - 1 && (
                <>
                  <FlowArrow direction="right" />
                  <div className="lg:hidden">
                    <FlowArrow direction="down" />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Detail Drawer */}
        <AnimatePresence>
          {activeNode && (
            <DetailDrawer
              node={activeNode}
              onClose={() => setActiveNode(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.05 });

  return (
    <section id="projects" className="relative py-20 sm:py-28 px-4 sm:px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 sm:mb-16"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-px bg-gradient-to-r from-cyber to-transparent" />
            <span className="text-[10px] font-mono text-cyber uppercase tracking-[0.2em]">
              System Architecture
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-100">
            Project <span className="bg-gradient-to-r from-cyber to-matrix bg-clip-text text-transparent">Blueprints</span>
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
