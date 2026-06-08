import ProgressBar from '@/components/ProgressBar';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Stats from '@/components/Stats';
import Contact from '@/components/Contact';

export default function HomePage() {
  return (
    <>
      {/* Fixed left-edge scroll progress */}
      <ProgressBar />

      {/* Fixed top navigation */}
      <Navbar />

      {/* Main page content */}
      <main className="relative z-10">
        <Hero />
        <Projects />
        <Skills />
        <Stats />
        <Contact />
      </main>
    </>
  );
}
