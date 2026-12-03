import { MotionConfig } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { SkillsWall } from './components/SkillsWall';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { SquiggleDivider } from './components/DoodleAccents';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col text-[#161616]">
        <Navbar />

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6 pb-16">
          <Hero />
          <SquiggleDivider label="about" />
          <About />
          <SquiggleDivider label="stickers" />
          <SkillsWall />
          <SquiggleDivider label="builds" />
          <Projects />
          <SquiggleDivider label="say hi" />
          <Contact />
        </main>

        <footer className="border-t-[2.5px] border-[#161616] bg-[#FFFDF8] py-6 px-4">
          <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-hand text-lg text-[#161616] text-center sm:text-left">
              Sketched &amp; coded with ☕ &amp; Melo Mambo ink by{' '}
              <span className="font-bold text-[#E94D88]">Ansita Kumari</span>
            </p>
            <a
              href="#top"
              className="sketch-btn inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#FAF6EE] hover:bg-[#FCE5EE] font-display font-semibold text-sm"
            >
              <span>Back to top</span>
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
