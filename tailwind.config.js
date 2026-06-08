/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './context/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void: {
          900: '#0B0F19',
          800: '#111827',
          700: '#1a2035',
          600: '#232d45',
        },
        cyber: {
          DEFAULT: '#38bdf8',
          dim: '#38bdf822',
          glow: '#38bdf844',
          bright: '#7dd3fc',
        },
        matrix: {
          DEFAULT: '#10b981',
          dim: '#10b98122',
          glow: '#10b98144',
          bright: '#34d399',
        },
        neon: {
          purple: '#a78bfa',
          pink: '#f472b6',
          amber: '#fbbf24',
        },
        border: {
          DEFAULT: 'rgba(56, 189, 248, 0.12)',
          bright: 'rgba(56, 189, 248, 0.25)',
          matrix: 'rgba(16, 185, 129, 0.12)',
        },
      },
      fontFamily: {
        sans: ['var(--font-jetbrains)', 'JetBrains Mono', 'Fira Code', 'monospace'],
        mono: ['var(--font-jetbrains)', 'JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'grid-scroll': 'gridScroll 20s linear infinite',
        'blink': 'blink 1s step-end infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'fade-in': 'fadeIn 0.6s ease-out',
        'typing': 'typing 0.05s steps(1)',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(56, 189, 248, 0.2), 0 0 10px rgba(56, 189, 248, 0.1)' },
          '100%': { boxShadow: '0 0 20px rgba(56, 189, 248, 0.4), 0 0 40px rgba(56, 189, 248, 0.2)' },
        },
        gridScroll: {
          '0%': { transform: 'translate(0, 0)' },
          '100%': { transform: 'translate(40px, 40px)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
        slideInRight: {
          '0%': { transform: 'translateX(20px)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'grid-pattern': `
          linear-gradient(rgba(56, 189, 248, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(56, 189, 248, 0.03) 1px, transparent 1px)
        `,
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
    },
  },
  plugins: [],
};
