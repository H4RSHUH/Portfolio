import { JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SkillHighlightProvider } from '@/context/SkillHighlightContext';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata = {
  title: 'Harsh | MERN-Stack & Gen AI Engineer',
  description:
    'Harsh Garg — MERN-Stack & Gen AI Engineer. Building intelligent systems with RAG, LangChain, React, and Node.js. 700+ competitive programming problems solved.',
  keywords: [
    'Harsh Garg',
    'Full-Stack Developer',
    'MERN Stack',
    'AI Engineer',
    'RAG',
    'LangChain',
    'React',
    'Node.js',
    'Portfolio',
  ],
  authors: [{ name: 'Harsh Garg' }],
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    title: 'Harsh | MERN-Stack & Gen AI Engineer',
    description: 'Building intelligent systems — from RAG pipelines to real-time web apps.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <body className={`${jetbrainsMono.className} bg-void-900 text-gray-100`}>
        {/* Blueprint dot-grid background */}
        <div className="blueprint-grid" aria-hidden="true" />
        <SkillHighlightProvider>
          {children}
        </SkillHighlightProvider>
      </body>
    </html>
  );
}
