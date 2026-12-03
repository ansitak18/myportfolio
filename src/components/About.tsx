import { motion } from 'framer-motion';
import { FUN_FACTS, PROFILE } from '../data/portfolio';
import { MaskingTape } from './DoodleAccents';

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-6">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <span className="font-hand text-lg text-[#E94D88] block">
            01 // sketchbook note
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#161616]">
            About Me
          </h2>
        </div>
      </div>

      {/* Taped Bio Note */}
      <motion.div
        initial={{ opacity: 0, y: 20, rotate: -0.5 }}
        whileInView={{ opacity: 1, y: 0, rotate: -0.4 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        className="sketch-box relative p-6 sm:p-8 bg-[#FFFDF8] mb-8"
      >
        <MaskingTape className="absolute -top-3 left-8 -rotate-3" />
        <MaskingTape className="hidden sm:block absolute -top-3 right-8 rotate-3" />

        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <div className="shrink-0 w-16 h-16 rounded-2xl bg-[#FCE5EE] border-[2.5px] border-[#161616] shadow-[3px_3px_0px_#161616] flex items-center justify-center text-3xl -rotate-3">
            ☕
          </div>
          <div className="space-y-2">
            <p className="font-hand text-2xl sm:text-3xl text-[#161616] leading-snug">
              &ldquo;{PROFILE.bio}&rdquo;
            </p>
            <p className="text-sm sm:text-base text-[#4A4A4A]">
              Currently focused on crafting crisp, animated frontend experiences while learning backend architecture step by step.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Fun Facts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FUN_FACTS.map((fact, idx) => (
          <motion.div
            key={fact.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              type: 'spring',
              stiffness: 240,
              damping: 18,
              delay: idx * 0.06,
            }}
            whileHover={{ y: -5, rotate: idx % 2 === 0 ? -1.5 : 1.5 }}
            className="sketch-box-sm p-5 bg-[#FFFDF8] flex flex-col gap-2 cursor-default"
          >
            <span className="inline-flex w-11 h-11 items-center justify-center rounded-xl bg-[#FCE5EE] border-2 border-[#161616] text-2xl">
              {fact.emoji}
            </span>
            <h3 className="font-display font-bold text-lg text-[#161616] mt-1">
              {fact.title}
            </h3>
            <p className="text-sm text-[#4A4A4A] leading-relaxed">
              {fact.detail}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
