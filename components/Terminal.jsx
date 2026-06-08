'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, ChevronRight, Sparkles, Send, Loader2 } from 'lucide-react';
import { PROFILE, SKILLS } from '@/lib/data';

const QUICK_COMMANDS = [
  { cmd: '/skills', label: 'Skills', icon: '⚡' },
  { cmd: '/stats', label: 'Stats', icon: '📊' },
  { cmd: '/about', label: 'About', icon: '👤' },
  { cmd: '/contact', label: 'Contact', icon: '📬' },
];

// Static fallback responses for when the API is unavailable
function getStaticResponse(input) {
  const cmd = input.toLowerCase().trim();
  if (cmd === '/skills' || cmd === 'skills') {
    const skillLines = Object.entries(SKILLS)
      .map(([cat, data]) => `  ├─ ${cat}: ${data.items.join(', ')}`)
      .join('\n');
    return `╔══════════════════════════════════╗\n║   SKILL INVENTORY v2.0          ║\n╚══════════════════════════════════╝\n\n${skillLines}\n\n  └─ Total: ${Object.values(SKILLS).reduce((a, c) => a + c.items.length, 0)} technologies loaded.`;
  }
  if (cmd === '/stats' || cmd === 'stats') {
    return `📊 Competitive Programming Stats\n\n  ├─ Problems Solved: 700+\n  ├─ LeetCode Streak: 150 Days\n  ├─ LeetCode Badges: 50 Days, 100 Days\n  └─ CGPA: ${PROFILE.education.cgpa} @ ${PROFILE.education.institution}`;
  }
  if (cmd === '/about' || cmd === 'about') {
    return `Hey! I'm ${PROFILE.name}, a ${PROFILE.education.degree} student at ${PROFILE.education.institution} (Batch ${PROFILE.education.batch}).\n\nI specialize in building full-stack applications powered by AI — from RAG pipelines with LangChain & Qdrant to real-time chat systems with Gemini API.\n\nBased in ${PROFILE.location}.`;
  }
  if (cmd === '/contact' || cmd === 'contact') {
    return `📧 Email: ${PROFILE.email}\n🔗 GitHub: github.com/H4RSHUH\n🔗 LinkedIn: linkedin.com/in/harsh-3055-garg\n🔗 LeetCode: leetcode.com/u/H4RSHH`;
  }
  if (cmd.includes('project') || cmd.includes('work')) {
    return `I've built 3 key projects:\n\n  1. DocFinder — RAG-based PDF QA (LangChain + Qdrant + Gemini)\n  2. Brainly — Knowledge management app (React + Express + MongoDB)\n  3. MaskChat — AI persona chat (Gemini API + Prompt Engineering)\n\nScroll down to explore their architecture blueprints ↓`;
  }
  return `I'm Harsh's portfolio assistant. Try:\n  • /skills — Full tech inventory\n  • /stats — Competitive programming stats\n  • /about — Learn about Harsh\n  • /contact — Get contact details\n  • Ask about "projects" or "work"`;
}

// ────────────────────────────────────────────
// ────────────────────────────────────────────
// Inline markdown renderer — **bold**, *italic*, `code`
// ────────────────────────────────────────────
function inlineMd(text) {
  // Split on **bold**, *italic*, `code` tokens
  const parts = [];
  const regex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIdx = 0;
  let match;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      parts.push({ type: 'text', content: text.slice(lastIdx, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith('**')) {
      parts.push({ type: 'bold', content: raw.slice(2, -2) });
    } else if (raw.startsWith('`')) {
      parts.push({ type: 'code', content: raw.slice(1, -1) });
    } else {
      parts.push({ type: 'italic', content: raw.slice(1, -1) });
    }
    lastIdx = match.index + raw.length;
  }
  if (lastIdx < text.length) {
    parts.push({ type: 'text', content: text.slice(lastIdx) });
  }
  if (parts.length === 0) return text;
  return parts.map((p, i) => {
    if (p.type === 'bold') return <strong key={i} className="text-cyber font-bold">{p.content}</strong>;
    if (p.type === 'italic') return <em key={i} className="text-gray-200 not-italic font-medium">{p.content}</em>;
    if (p.type === 'code') return <code key={i} className="text-matrix bg-matrix/10 px-1 py-0.5 rounded text-[10px]">{p.content}</code>;
    return p.content;
  });
}

// ────────────────────────────────────────────
// Rich message renderer — parses special blocks
// ────────────────────────────────────────────
function FormattedMessage({ text, isUser }) {
  if (isUser) {
    return (
      <span className="text-sm font-mono text-gray-100 leading-relaxed">{text}</span>
    );
  }

  // Split into lines and detect patterns
  const lines = text.split('\n');

  const rendered = lines.map((line, idx) => {
    // Box-drawing header lines (╔, ╚, ║)
    if (/^[╔╚║]/.test(line)) {
      return (
        <div key={idx} className="font-mono text-[11px] text-cyber/70 leading-tight">
          {line}
        </div>
      );
    }

    // Section header — lines starting with # or all-caps followed by stats
    if (/^📊|^📧|^🔗|^🔑/.test(line)) {
      const emoji = line.match(/^(📊|📧|🔗|🔑)/)?.[0] || '';
      const rest = line.replace(/^(📊|📧|🔗|🔑)\s*/, '');
      return (
        <div key={idx} className="flex items-center gap-2 font-mono text-xs text-cyber font-semibold mt-1">
          <span>{emoji}</span>
          <span>{rest}</span>
        </div>
      );
    }

    // Tree branch items (├─, └─)
    if (/^\s*[├└]─/.test(line)) {
      const isLast = line.trimStart().startsWith('└─');
      const indent = line.match(/^(\s*)/)?.[0] || '';
      const content = line.trimStart().replace(/^[├└]─\s*/, '');
      // Split "key: value" pairs
      const colonIdx = content.indexOf(':');
      if (colonIdx > -1) {
        const key = content.substring(0, colonIdx);
        const val = content.substring(colonIdx + 1).trim();
        return (
          <div key={idx} className="flex items-start gap-1.5 font-mono text-xs leading-relaxed">
            <span className={`flex-shrink-0 ${isLast ? 'text-matrix/50' : 'text-cyber/40'}`} style={{ paddingLeft: indent.length * 4 }}>
              {isLast ? '└─' : '├─'}
            </span>
            <span>
              <span className="text-matrix/90">{key}</span>
              <span className="text-gray-600">:</span>
              <span className="text-gray-300"> {val}</span>
            </span>
          </div>
        );
      }
      return (
        <div key={idx} className="flex items-start gap-1.5 font-mono text-xs leading-relaxed">
          <span className={`flex-shrink-0 ${isLast ? 'text-matrix/50' : 'text-cyber/40'}`} style={{ paddingLeft: indent.length * 4 }}>
            {isLast ? '└─' : '├─'}
          </span>
          <span className="text-gray-300">{inlineMd(content)}</span>
        </div>
      );
    }

    // Bullet points (•, -, *)
    if (/^\s*[•\-\*]\s/.test(line)) {
      const content = line.replace(/^\s*[•\-\*]\s/, '');
      const dashIdx = content.indexOf(' — ');
      if (dashIdx > -1) {
        const cmd = content.substring(0, dashIdx);
        const desc = content.substring(dashIdx + 3);
        return (
          <div key={idx} className="flex items-start gap-2 font-mono text-xs leading-relaxed ml-1">
            <span className="flex-shrink-0 text-cyber/60 mt-0.5">▸</span>
            <span>
              <span className="text-cyber font-semibold">{cmd}</span>
              <span className="text-gray-500"> — </span>
              <span className="text-gray-400">{desc}</span>
            </span>
          </div>
        );
      }
      return (
        <div key={idx} className="flex items-start gap-2 font-mono text-xs leading-relaxed ml-1">
          <span className="flex-shrink-0 text-cyber/60 mt-0.5">▸</span>
          <span className="text-gray-300">{inlineMd(content)}</span>
        </div>
      );
    }

    // Numbered list items
    if (/^\s*\d+\.\s/.test(line)) {
      const num = line.match(/^\s*(\d+)\./)?.[1];
      const content = line.replace(/^\s*\d+\.\s/, '');
      const dashIdx = content.indexOf(' — ');
      if (dashIdx > -1) {
        const name = content.substring(0, dashIdx);
        const desc = content.substring(dashIdx + 3);
        return (
          <div key={idx} className="flex items-start gap-2 font-mono text-xs leading-relaxed ml-1">
            <span className="flex-shrink-0 text-cyber/60 w-4 text-right">{num}.</span>
            <span>
              <span className="text-cyber font-semibold">{name}</span>
              <span className="text-gray-500"> — </span>
              <span className="text-gray-400">{desc}</span>
            </span>
          </div>
        );
      }
      return (
        <div key={idx} className="flex items-start gap-2 font-mono text-xs leading-relaxed ml-1">
          <span className="flex-shrink-0 text-cyber/60 w-4 text-right">{num}.</span>
          <span className="text-gray-300">{content}</span>
        </div>
      );
    }

    // Empty line → small gap
    if (line.trim() === '') {
      return <div key={idx} className="h-1" />;
    }

    // Default plain text
    return (
      <div key={idx} className="font-mono text-xs text-gray-300 leading-relaxed">
        {inlineMd(line)}
      </div>
    );
  });

  return <div className="flex flex-col gap-0.5">{rendered}</div>;
}

export default function Terminal() {
  const [messages, setMessages] = useState([
    {
      role: 'system',
      text: `Welcome to Harsh's AI Terminal.\nType a command or ask anything about Harsh.\n\n  • /skills — Full tech inventory\n  • /stats — Competitive programming stats\n  • /about — Learn about Harsh\n  • /contact — Get contact details`,
      typed: true,
    },
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = useCallback(async (cmdOverride) => {
    const text = (cmdOverride || input).trim();
    if (!text || isStreaming) return;

    setInput('');
    setIsStreaming(true);

    // Add user message
    setMessages((prev) => [
      ...prev,
      { role: 'user', text, typed: true },
    ]);

    // Add processing indicator
    const processingId = Date.now();
    setMessages((prev) => [
      ...prev,
      { role: 'system', text: '', typed: false, streaming: true, id: processingId },
    ]);

    try {
      const controller = new AbortController();
      abortRef.current = controller;

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text }),
        signal: controller.signal,
      });

      // Check for JSON error response
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || contentType.includes('application/json')) {
        const errData = await res.json();
        throw new Error(errData.error || 'API error');
      }

      // Stream token-by-token
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        accumulated += chunk;

        setMessages((prev) =>
          prev.map((m) =>
            m.id === processingId
              ? { ...m, text: accumulated, streaming: true }
              : m
          )
        );
      }

      // Mark streaming done
      setMessages((prev) =>
        prev.map((m) =>
          m.id === processingId ? { ...m, streaming: false, typed: true } : m
        )
      );
    } catch (err) {
      if (err.name === 'AbortError') {
        setMessages((prev) => prev.filter((m) => m.id !== processingId));
        setIsStreaming(false);
        return;
      }
      // Graceful static fallback
      const fallback = getStaticResponse(text);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === processingId
            ? { ...m, text: fallback, streaming: false, typed: true, fallback: true }
            : m
        )
      );
    } finally {
      setIsStreaming(false);
    }
  }, [input, isStreaming]);

  const handleQuickCommand = (cmd) => {
    setInput(cmd);
    setTimeout(() => {
      handleSubmitDirect(cmd);
    }, 0);
  };

  const handleSubmitDirect = async (cmd) => {
    const text = cmd.trim();
    if (!text || isStreaming) return;
    setInput('');
    setIsStreaming(true);

    setMessages((prev) => [...prev, { role: 'user', text, typed: true }]);
    const processingId = Date.now();
    setMessages((prev) => [
      ...prev,
      { role: 'system', text: '', typed: false, streaming: true, id: processingId },
    ]);

    try {
      const controller = new AbortController();
      abortRef.current = controller;

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text }),
        signal: controller.signal,
      });

      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || contentType.includes('application/json')) {
        const errData = await res.json();
        throw new Error(errData.error || 'API error');
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        accumulated += chunk;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === processingId ? { ...m, text: accumulated, streaming: true } : m
          )
        );
      }
      setMessages((prev) =>
        prev.map((m) =>
          m.id === processingId ? { ...m, streaming: false, typed: true } : m
        )
      );
    } catch (err) {
      if (err.name === 'AbortError') {
        setMessages((prev) => prev.filter((m) => m.id !== processingId));
        setIsStreaming(false);
        return;
      }
      const fallback = getStaticResponse(text);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === processingId
            ? { ...m, text: fallback, streaming: false, typed: true, fallback: true }
            : m
        )
      );
    } finally {
      setIsStreaming(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto" id="terminal">
      {/* Terminal Chrome */}
      <div className="rounded-xl overflow-hidden border border-white/5 bg-void-800/80 backdrop-blur-sm shadow-2xl shadow-cyber/5">

        {/* Title Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-void-900/80 border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
            </div>
            <span className="ml-3 text-xs font-mono text-gray-500 flex items-center gap-1.5">
              <TerminalIcon size={12} className="text-cyber/60" />
              harsh-ai-terminal
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Sparkles size={12} className="text-matrix/60" />
          </div>
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="h-64 sm:h-80 overflow-y-auto p-4 space-y-3 scrollbar-thin"
        >
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                style={{ willChange: 'transform, opacity' }}
              >
                {/* System avatar */}
                {msg.role === 'system' && (
                  <div className="flex-shrink-0 w-5 h-5 rounded-md bg-cyber/10 border border-cyber/20 flex items-center justify-center mt-0.5">
                    <ChevronRight size={11} className="text-cyber" />
                  </div>
                )}

                <div
                  className={`max-w-[88%] ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-br from-cyber/10 to-cyber/5 border border-cyber/25 rounded-2xl rounded-tr-sm px-3.5 py-2.5 shadow-sm'
                      : 'bg-void-700/30 border border-white/5 rounded-2xl rounded-tl-sm px-3.5 py-2.5'
                  }`}
                >
                  {msg.streaming && msg.text === '' ? (
                    /* Processing indicator */
                    <div className="flex items-center gap-2 text-xs font-mono text-gray-500">
                      <Loader2 size={12} className="animate-spin text-cyber/60" />
                      <span className="text-cyber/70">Processing</span>
                      <span className="stream-blink text-cyber">▊</span>
                    </div>
                  ) : (
                    <div>
                      <FormattedMessage text={msg.text} isUser={msg.role === 'user'} />
                      {msg.streaming && (
                        <span className="stream-blink text-cyber ml-0.5 text-xs">▊</span>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Quick Commands */}
        <div className="px-4 py-2 border-t border-white/5 flex gap-2 overflow-x-auto scrollbar-thin">
          {QUICK_COMMANDS.map((qc) => (
            <button
              key={qc.cmd}
              onClick={() => handleQuickCommand(qc.cmd)}
              disabled={isStreaming}
              id={`cmd-${qc.cmd.replace('/', '')}`}
              className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-lg
                         bg-void-700/50 border border-white/5 hover:border-cyber/40 hover:bg-cyber/5
                         text-gray-400 hover:text-cyber transition-all duration-200
                         disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <span>{qc.icon}</span>
              <span>{qc.cmd}</span>
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="flex items-center gap-2 px-4 py-3 border-t border-white/5 bg-void-900/40">
          <span className="text-cyber font-mono text-sm flex-shrink-0">❯</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command or ask anything..."
            id="terminal-input"
            disabled={isStreaming}
            className="flex-1 bg-transparent text-sm font-mono text-gray-200 placeholder-gray-600
                       outline-none caret-cyber disabled:opacity-50"
          />
          <button
            onClick={() => handleSubmit()}
            disabled={isStreaming || !input.trim()}
            className="p-1.5 text-gray-500 hover:text-cyber transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Send"
            id="terminal-send"
          >
            {isStreaming ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
}
