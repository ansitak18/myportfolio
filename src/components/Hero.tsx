import { motion } from 'framer-motion';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { CatMascot } from './CatMascot';
import { DoodleStar, MamboUnderline } from './DoodleAccents';

export function Hero() {
  return (
    <section
      id="top"
      className="pt-8 pb-12 sm:pt-12 sm:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center"
    >
      {/* Left Intro */}
      <motion.div
        className="lg:col-span-7 space-y-5"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#FCE5EE] border-2 border-[#161616] rounded-full shadow-[2.5px_2.5px_0px_#161616] -rotate-1">
          <DoodleStar className="w-4 h-4" />
          <span className="font-hand text-base sm:text-lg text-[#161616]">
            Sketchbook Portfolio &bull; Artist &times; Code &times; Coffee
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#161616] leading-[1.08]">
            Hi, I&rsquo;m{' '}
            <span className="relative inline-block">
              <span className="relative z-10">{PROFILE.name}</span>
              <MamboUnderline className="absolute -bottom-2 left-0 w-full h-4" />
            </span>
          </h1>

          <div className="pt-2 flex flex-wrap items-center gap-2.5">
            <span className="font-display font-semibold text-xl sm:text-2xl text-[#161616] bg-[#FFFDF8] px-3.5 py-1 border-2 border-[#161616] rounded-xl shadow-[3px_3px_0px_#161616]">
              {PROFILE.role}
            </span>
            <span className="font-hand text-lg sm:text-xl text-[#E94D88] bg-[#FCE5EE] px-3 py-1 border-2 border-dashed border-[#161616] rounded-xl rotate-1">
              ({PROFILE.roleNote})
            </span>
          </div>
        </div>

        <p className="text-base sm:text-lg text-[#161616]/90 max-w-xl leading-relaxed">
          {PROFILE.subBio}
        </p>

        {/* Bouncy CTA Buttons */}
        <div className="pt-2 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="sketch-btn inline-flex items-center gap-2 px-6 py-3 bg-[#E94D88] hover:bg-[#CE3570] text-[#FFFDF8] font-display font-semibold text-base sm:text-lg"
          >
            <span>See My Projects</span>
            <ArrowDownRight className="w-5 h-5" />
          </a>
          <a
            href="#contact"
            className="sketch-btn inline-flex items-center gap-2 px-6 py-3 bg-[#FFFDF8] hover:bg-[#FCE5EE] text-[#161616] font-display font-semibold text-base sm:text-lg"
          >
            <Sparkles className="w-4 h-4 text-[#E94D88]" />
            <span>Say Hello!</span>
          </a>
        </div>
      </motion.div>

      {/* Right Mascot */}
      <motion.div
        className="lg:col-span-5 flex justify-center lg:justify-end"
        initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.15 }}
      >
        <CatMascot />
      </motion.div>
    </section>
  );
}
