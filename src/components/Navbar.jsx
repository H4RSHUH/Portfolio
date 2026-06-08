import { useState, useEffect } from 'react';
import { Code2, Menu, X } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';
import { NAV_ITEMS, PROFILE } from '../data';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 will-change-[background-color,backdrop-filter,border-color] ${
        scrolled
          ? 'bg-void-900/90 backdrop-blur-xl border-b border-border'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group" id="nav-logo">
            <div className="relative w-9 h-9 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-cyber to-matrix rounded-lg opacity-20 group-hover:opacity-40 transition-opacity" />
              <span className="font-mono font-bold text-cyber text-lg relative z-10">H</span>
            </div>
            <span className="font-mono text-sm text-gray-400 hidden sm:block tracking-wider">
              <span className="text-cyber">&gt;</span> harsh.dev
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                id={`nav-${item.label.toLowerCase()}`}
                className="relative px-4 py-2 text-sm font-mono text-gray-400 hover:text-cyber transition-colors duration-300 group"
              >
                <span className="text-cyber/50 mr-1">//</span>
                {item.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-cyber group-hover:w-3/4 transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Social Icons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              id="nav-github"
              className="p-2 text-gray-500 hover:text-cyber transition-colors duration-300 hover:bg-cyber/5 rounded-lg"
              aria-label="GitHub"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              id="nav-linkedin"
              className="p-2 text-gray-500 hover:text-cyber transition-colors duration-300 hover:bg-cyber/5 rounded-lg"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              id="nav-leetcode"
              className="p-2 text-gray-500 hover:text-matrix transition-colors duration-300 hover:bg-matrix/5 rounded-lg"
              aria-label="LeetCode"
            >
              <Code2 size={18} />
            </a>
          </div>

          {/* Mobile Menu */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-gray-400 hover:text-cyber transition-colors"
            id="mobile-menu-toggle"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-80 border-b border-border' : 'max-h-0'
        } bg-void-900/95 backdrop-blur-xl`}
      >
        <div className="px-4 py-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 text-sm font-mono text-gray-400 hover:text-cyber hover:bg-cyber/5 rounded-lg transition-all"
            >
              <span className="text-cyber/50 mr-2">&gt;</span>
              {item.label}
            </a>
          ))}
          <div className="flex items-center gap-4 pt-3 px-4 border-t border-border">
            <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-cyber transition-colors">
              <GithubIcon size={18} />
            </a>
            <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-cyber transition-colors">
              <LinkedinIcon size={18} />
            </a>
            <a href={PROFILE.links.leetcode} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-matrix transition-colors">
              <Code2 size={18} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
