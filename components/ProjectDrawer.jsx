'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Server } from 'lucide-react';
import {
  FileUp, Brain, Database, Shield, LayoutDashboard, Monitor, Zap, Sparkles,
} from 'lucide-react';

const ICON_MAP = {
  FileUp, Server, Brain, Database, Shield, LayoutDashboard, Monitor, Zap, Sparkles,
};

const COLOR_MAP = {
  cyber: { bg: 'rgba(56,189,248,0.08)', border: '#38bdf8', text: '#38bdf8', line: '#38bdf8' },
  matrix: { bg: 'rgba(16,185,129,0.08)', border: '#10b981', text: '#10b981', line: '#10b981' },
  purple: { bg: 'rgba(167,139,250,0.08)', border: '#a78bfa', text: '#a78bfa', line: '#a78bfa' },
  amber: { bg: 'rgba(251,191,36,0.08)', border: '#fbbf24', text: '#fbbf24', line: '#fbbf24' },
  pink: { bg: 'rgba(244,114,182,0.08)', border: '#f472b6', text: '#f472b6', line: '#f472b6' },
};

export default function ProjectDrawer({ node, onClose }) {
  if (!node) return null;
  const colors = COLOR_MAP[node.color] || COLOR_MAP.cyber;
  const IconComponent = ICON_MAP[node.icon] || Server;

  return (
    <AnimatePresence>
      <motion.div
        key={node.id}
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        exit={{ opacity: 0, height: 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
        style={{ willChange: 'transform, opacity' }}
      >
        <div
          className="mt-4 p-5 rounded-xl relative"
          style={{
            background: colors.bg,
            border: `1px solid ${colors.border}33`,
          }}
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-1 text-gray-500 hover:text-gray-300 transition-colors"
            aria-label="Close detail"
          >
            <X size={14} />
          </button>
          <div className="flex items-start gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: colors.bg }}
            >
              <IconComponent size={16} style={{ color: colors.text }} />
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-2" style={{ color: colors.text }}>
                {node.label}
              </h4>
              <p className="text-sm text-gray-400 leading-relaxed font-mono">{node.detail}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
