import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shuffle } from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS, type SkillItem } from '../data/portfolio';

type CategoryFilter = (typeof SKILL_CATEGORIES)[number];

const GROUP_ORDER: SkillItem['category'][] = [
  'Programming Languages',
  'Frontend Development',
  'Tools & Workflow',
];

const GROUP_BADGES: Record<SkillItem['category'], string> = {
  'Programming Languages': '01 // Languages',
  'Frontend Development': '02 // Frontend Craft',
  'Tools & Workflow': '03 // Tools & Deploy',
};

export function SkillsWall() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [shakeCount, setShakeCount] = useState(0);

  const visibleGroups =
    activeCategory === 'All'
      ? GROUP_ORDER
      : GROUP_ORDER.filter((group) => group === activeCategory);

  return (
    <section id="skills" className="scroll-mt-24 py-6">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-hand text-lg text-[#E94D88] block">
            02 // sticker wall
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#161616]">
            Skills &amp; Toolbox
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShakeCount((c) => c + 1)}
          className="sketch-btn self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 bg-[#FCE5EE] hover:bg-[#E94D88] hover:text-[#FFFDF8] text-[#161616] font-display font-semibold text-sm cursor-pointer"
        >
          <Shuffle className="w-4 h-4" />
          <span>Jiggle Stickers</span>
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div className="mb-8 flex flex-wrap gap-2.5">
        {SKILL_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`sketch-btn px-4 py-1.5 font-display text-sm font-medium cursor-pointer ${
                isActive
                  ? 'bg-[#E94D88] text-[#FFFDF8]'
                  : 'bg-[#FFFDF8] text-[#161616] hover:bg-[#FCE5EE]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Structured Sticker Boards */}
      <div className="space-y-6">
        {visibleGroups.map((group) => {
          const items = SKILLS.filter((skill) => skill.category === group);

          return (
            <motion.div
              key={group}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              className="sketch-box p-5 sm:p-7 bg-[#FFFDF8]"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#161616]/25 pb-3">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#161616]">
                  {group}
                </h3>
                <span className="font-hand text-base text-[#E94D88] bg-[#FCE5EE] px-3 py-0.5 rounded-full border-2 border-[#161616]">
                  {GROUP_BADGES[group]}
                </span>
              </div>

              <div className="flex flex-wrap gap-3.5 pt-1">
                {items.map((skill, idx) => (
                  <motion.div
                    key={`${skill.name}-${shakeCount}`}
                    initial={{ scale: 0.88, opacity: 0, rotate: skill.tilt * 2 }}
                    animate={{
                      scale: 1,
                      opacity: 1,
                      rotate:
                        shakeCount > 0
                          ? [skill.tilt, -skill.tilt * 2.5, skill.tilt * 1.5, skill.tilt]
                          : skill.tilt,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 320,
                      damping: 16,
                      delay: idx * 0.035,
                    }}
                    whileHover={{
                      scale: 1.07,
                      rotate: 0,
                      y: -4,
                    }}
                    whileTap={{ scale: 0.95 }}
                    className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border-[2.5px] border-[#161616] shadow-[3px_3px_0px_#161616] cursor-default select-none transition-colors ${
                      skill.highlight
                        ? 'bg-[#FCE5EE] hover:bg-[#E94D88] hover:text-[#FFFDF8]'
                        : 'bg-[#FAF6EE] hover:bg-[#FFFDF8]'
                    }`}
                  >
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#FFFDF8] border-2 border-[#161616] font-display font-bold text-xs text-[#161616]">
                      {skill.doodle}
                    </span>
                    <span className="font-display font-semibold text-sm sm:text-base">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
