import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IntroPreloader } from './components/IntroPreloader';
import { MarqueeBand } from './components/MarqueeBand';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Recursa } from './components/Recursa';
import { ScrollProgress } from './components/ScrollProgress';
import { Services } from './components/Services';
import { Timeline } from './components/Timeline';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5F2EB] text-[#1A1A1A]">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#1A1A1A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F5F2EB]"
        >
          Skip to main content
        </a>

        <IntroPreloader />
        <CustomCursor />
        <Navbar />
        <ScrollProgress />
        <main>
          <Hero />
          <MarqueeBand />
          <Services />
          <About />
          <Projects />
          <Timeline />
          <Recursa />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
