import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ChevronRight, Sparkles, Send } from 'lucide-react';
import { PROFILE, SKILLS } from '../data';
import { useTypewriter } from '../hooks';

const QUICK_COMMANDS = [
  { cmd: '/skills', label: 'Skills', icon: '⚡' },
  { cmd: '/stats', label: 'Stats', icon: '📊' },
  { cmd: '/about', label: 'About', icon: '👤' },
  { cmd: '/contact', label: 'Contact', icon: '📬' },
];

function getResponse(input) {
  const cmd = input.toLowerCase().trim();

  if (cmd === '/skills' || cmd === 'skills') {
    const skillLines = Object.entries(SKILLS)
      .map(([cat, data]) => `  ├─ ${cat}: ${data.items.join(', ')}`)
      .join('\n');
    return {
      type: 'skills',
      text: `╔══════════════════════════════════╗\n║   SKILL INVENTORY v2.0          ║\n╚══════════════════════════════════╝\n\n${skillLines}\n\n  └─ Total: ${Object.values(SKILLS).reduce((a, c) => a + c.items.length, 0)} technologies loaded.`,
    };
  }

  if (cmd === '/stats' || cmd === 'stats') {
    return {
      type: 'stats',
      text: null,
      stats: [
        { label: 'CP Problems Solved', value: PROFILE.stats.cpProblems, suffix: '+' },
        { label: 'LeetCode Streak', value: PROFILE.stats.leetcodeStreak, suffix: ' Days' },
        { label: 'CGPA', value: 7.82, suffix: '', decimal: true },
      ],
    };
  }

  if (cmd === '/about' || cmd === 'about' || cmd === 'who are you' || cmd === 'tell me about yourself') {
    return {
      type: 'text',
      text: `Hey! I'm ${PROFILE.name}, a ${PROFILE.education.degree} student at ${PROFILE.education.institution} (Batch ${PROFILE.education.batch}). I specialize in building full-stack applications powered by AI — from RAG pipelines with LangChain & Qdrant to real-time chat systems with Gemini API. Based in ${PROFILE.location}.`,
    };
  }

  if (cmd === '/contact' || cmd === 'contact' || cmd === 'email') {
    return {
      type: 'text',
      text: `📧 Email: ${PROFILE.email}\n🔗 GitHub: github.com/H4RSHUH\n🔗 LinkedIn: linkedin.com/in/harsh-3055-garg\n🔗 LeetCode: leetcode.com/u/H4RSHH`,
    };
  }

  if (cmd.includes('project') || cmd.includes('work')) {
    return {
      type: 'text',
      text: `I've built 3 key projects:\n\n  1. DocFinder — RAG-based PDF QA system (LangChain + Qdrant + Gemini)\n  2. Brainly — Knowledge management app (React + Express + MongoDB + JWT)\n  3. MaskChat — AI persona chat app (Gemini API + Prompt Engineering)\n\nScroll down to explore their architecture diagrams! ↓`,
    };
  }

  if (cmd.includes('hello') || cmd.includes('hi') || cmd.includes('hey')) {
    return {
      type: 'text',
      text: `Hello! 👋 I'm Harsh's AI assistant. Try typing /skills, /stats, or /about to learn more. You can also ask me anything about Harsh's work!`,
    };
  }

  return {
    type: 'text',
    text: `Interesting query: "${input}"\n\nI'm Harsh's portfolio assistant. Here's what I can help with:\n  • /skills — View full tech inventory\n  • /stats — See competitive programming stats\n  • /about — Learn about Harsh\n  • /contact — Get contact info\n  • Ask about "projects" or "work"`,
  };
}

function StatCounter({ label, value, suffix, decimal }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 1500;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = decimal
        ? (eased * (end - start) + start).toFixed(2)
        : Math.floor(eased * (end - start) + start);
      setCount(current);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [value, decimal]);

  return (
    <div className="flex flex-col items-center p-4 bg-void-700/50 rounded-xl border border-border">
      <span className="text-3xl sm:text-4xl font-bold font-mono bg-gradient-to-r from-cyber to-matrix bg-clip-text text-transparent">
        {count}{suffix}
      </span>
      <span className="text-xs text-gray-500 mt-1 font-mono">{label}</span>
    </div>
  );
}

function TypedMessage({ text, onDone }) {
  const [displayed, done] = useTypewriter(text, 12, true);

  useEffect(() => {
    if (done && onDone) onDone();
  }, [done, onDone]);

  return (
    <pre className="whitespace-pre-wrap font-mono text-xs sm:text-sm text-gray-300 leading-relaxed">
      {displayed}
      {!done && <span className="text-cyber animate-blink">▊</span>}
    </pre>
  );
}

export default function AISandbox() {
  const [messages, setMessages] = useState([
    {
      role: 'system',
      content: {
        type: 'text',
        text: `Welcome to Harsh's AI Control Center. Type a command or ask anything.\n\nQuick commands: /skills • /stats • /about • /contact`,
      },
      typed: true,
    },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (cmdOverride) => {
    const text = cmdOverride || input.trim();
    if (!text) return;

    const userMsg = { role: 'user', content: { type: 'text', text }, typed: true };
    const response = getResponse(text);
    const botMsg = { role: 'system', content: response, typed: false };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto" id="ai-sandbox">
      {/* Terminal Chrome */}
      <div className="rounded-xl overflow-hidden border border-border bg-void-800/80 backdrop-blur-sm shadow-2xl shadow-cyber/5">
        {/* Title Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-void-900/80 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <span className="ml-3 text-xs font-mono text-gray-500 flex items-center gap-1.5">
              <Terminal size={12} className="text-cyber/60" />
              harsh-ai-sandbox
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Sparkles size={12} className="text-matrix/60" />
            <span className="text-[10px] font-mono text-gray-600">v2.0</span>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="h-64 sm:h-72 overflow-y-auto p-4 space-y-3 scrollbar-thin">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : ''}`}
              >
                {msg.role === 'system' && (
                  <div className="flex-shrink-0 w-5 h-5 rounded-md bg-cyber/10 flex items-center justify-center mt-0.5">
                    <ChevronRight size={12} className="text-cyber" />
                  </div>
                )}
                <div
                  className={`max-w-full ${
                    msg.role === 'user'
                      ? 'bg-cyber/10 border border-cyber/20 rounded-xl rounded-tr-sm px-3 py-2'
                      : ''
                  }`}
                >
                  {msg.content.type === 'stats' ? (
                    <div className="grid grid-cols-3 gap-2 sm:gap-3">
                      {msg.content.stats.map((s, j) => (
                        <StatCounter key={j} {...s} />
                      ))}
                    </div>
                  ) : msg.typed ? (
                    <pre className="whitespace-pre-wrap font-mono text-xs sm:text-sm text-gray-300 leading-relaxed">
                      {msg.content.text}
                    </pre>
                  ) : (
                    <TypedMessage
                      text={msg.content.text}
                      onDone={() => {
                        setMessages((prev) =>
                          prev.map((m, idx) => (idx === i ? { ...m, typed: true } : m))
                        );
                      }}
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Quick Commands */}
        <div className="px-4 py-2 border-t border-border/50 flex gap-2 overflow-x-auto scrollbar-thin">
          {QUICK_COMMANDS.map((qc) => (
            <button
              key={qc.cmd}
              onClick={() => handleSubmit(qc.cmd)}
              id={`cmd-${qc.cmd.replace('/', '')}`}
              className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-lg
                         bg-void-700/50 border border-border hover:border-cyber/40 hover:bg-cyber/5
                         text-gray-400 hover:text-cyber transition-all duration-200"
            >
              <span>{qc.icon}</span>
              <span>{qc.cmd}</span>
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="flex items-center gap-2 px-4 py-3 border-t border-border bg-void-900/40">
          <span className="text-cyber font-mono text-sm flex-shrink-0">❯</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command or ask anything..."
            id="sandbox-input"
            className="flex-1 bg-transparent text-sm font-mono text-gray-200 placeholder-gray-600
                       outline-none caret-cyber"
          />
          <button
            onClick={() => handleSubmit()}
            className="p-1.5 text-gray-500 hover:text-cyber transition-colors"
            aria-label="Send"
            id="sandbox-send"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
