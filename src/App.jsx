import { SkillHighlightProvider } from './context/SkillHighlightContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import SkillsMatrix from './components/SkillsMatrix';
import Contact from './components/Contact';

export default function App() {
  return (
    <SkillHighlightProvider>
      {/* Blueprint grid background */}
      <div className="blueprint-grid" aria-hidden="true" />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        <Projects />
        <SkillsMatrix />
        <Contact />
      </main>
    </SkillHighlightProvider>
  );
}
