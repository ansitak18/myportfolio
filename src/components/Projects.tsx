import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { GithubIcon, MaskingTape } from './DoodleAccents';

function ProjectDoodle({ type }: { type: ProjectItem['doodleType'] }) {
  if (type === 'dogstudio') {
    return (
      <svg viewBox="0 0 280 120" className="w-full h-32" fill="none">
        {/* Hand-drawn studio window */}
        <rect
          x="16"
          y="14"
          width="248"
          height="92"
          rx="12"
          fill="#FFFDF8"
          stroke="#161616"
          strokeWidth="2.5"
        />
        <line x1="16" y1="36" x2="264" y2="36" stroke="#161616" strokeWidth="2.2" />
        <circle cx="32" cy="25" r="3.5" fill="#E94D88" stroke="#161616" strokeWidth="1.5" />
        <circle cx="45" cy="25" r="3.5" fill="#FAF6EE" stroke="#161616" strokeWidth="1.5" />
        <circle cx="58" cy="25" r="3.5" fill="#161616" />

        {/* Cute cartoon dog head sketch */}
        <g transform="translate(88, 43)">
          {/* Floppy ears */}
          <ellipse cx="14" cy="28" rx="9" ry="16" fill="#161616" transform="rotate(14 14 28)" />
          <ellipse cx="66" cy="28" rx="9" ry="16" fill="#161616" transform="rotate(-14 66 28)" />
          {/* Face */}
          <circle cx="40" cy="28" r="22" fill="#FAF6EE" stroke="#161616" strokeWidth="2.8" />
          {/* Eyes */}
          <circle cx="32" cy="24" r="3.2" fill="#161616" />
          <circle cx="48" cy="24" r="3.2" fill="#161616" />
          {/* Nose */}
          <ellipse cx="40" cy="31" rx="5" ry="3.5" fill="#E94D88" stroke="#161616" strokeWidth="1.8" />
          <path d="M40 34.5 Q35 40 31 37 M40 34.5 Q45 40 49 37" stroke="#161616" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Doodle accent lines */}
        <path d="M188 58 L238 58 M188 70 L226 70 M188 82 L215 82" stroke="#161616" strokeWidth="2.8" strokeLinecap="round" />
        <rect x="188" y="45" width="38" height="7" rx="3.5" fill="#E94D88" stroke="#161616" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 120" className="w-full h-32" fill="none">
      {/* Comic speech bubbles + letter tiles */}
      <rect
        x="16"
        y="14"
        width="248"
        height="92"
        rx="12"
        fill="#FFFDF8"
        stroke="#161616"
        strokeWidth="2.5"
      />
      {/* Word tile blocks */}
      <g transform="translate(36, 46)">
        <rect x="0" y="0" width="34" height="34" rx="8" fill="#E94D88" stroke="#161616" strokeWidth="2.5" />
        <text x="17" y="24" textAnchor="middle" fill="#FFFDF8" fontWeight="700" fontSize="18" fontFamily="Fredoka, sans-serif">
          W
        </text>
      </g>
      <g transform="translate(76, 38) rotate(-4)">
        <rect x="0" y="0" width="34" height="34" rx="8" fill="#FAF6EE" stroke="#161616" strokeWidth="2.5" />
        <text x="17" y="24" textAnchor="middle" fill="#161616" fontWeight="700" fontSize="18" fontFamily="Fredoka, sans-serif">
          O
        </text>
      </g>
      <g transform="translate(116, 48) rotate(3)">
        <rect x="0" y="0" width="34" height="34" rx="8" fill="#FCE5EE" stroke="#161616" strokeWidth="2.5" />
        <text x="17" y="24" textAnchor="middle" fill="#161616" fontWeight="700" fontSize="18" fontFamily="Fredoka, sans-serif">
          R
        </text>
      </g>
      <g transform="translate(156, 40) rotate(-3)">
        <rect x="0" y="0" width="34" height="34" rx="8" fill="#161616" stroke="#161616" strokeWidth="2.5" />
        <text x="17" y="24" textAnchor="middle" fill="#FFFDF8" fontWeight="700" fontSize="18" fontFamily="Fredoka, sans-serif">
          D
        </text>
      </g>
      {/* Cartoon speech pop */}
      <path
        d="M206 34 H246 A8 8 0 0 1 254 42 V64 A8 8 0 0 1 246 72 H222 L212 82 L214 72 H206 A8 8 0 0 1 198 64 V42 A8 8 0 0 1 206 34 Z"
        fill="#FCE5EE"
        stroke="#161616"
        strokeWidth="2.3"
      />
      <text x="226" y="58" textAnchor="middle" fill="#161616" fontSize="13" fontWeight="700" fontFamily="Patrick Hand, cursive">
        toon!
      </text>
    </svg>
  );
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-6">
      <div className="mb-8">
        <span className="font-hand text-lg text-[#E94D88] block">
          03 // featured builds
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#161616]">
          Projects
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              type: 'spring',
              stiffness: 220,
              damping: 19,
              delay: idx * 0.1,
            }}
            whileHover={{ y: -5 }}
            className="sketch-box relative p-5 sm:p-6 bg-[#FFFDF8] flex flex-col justify-between"
          >
            <MaskingTape
              className={`absolute -top-3 left-1/2 -translate-x-1/2 ${
                idx % 2 === 0 ? '-rotate-2' : 'rotate-2'
              }`}
            />

            <div>
              {/* Doodle Preview Header */}
              <div
                className="rounded-2xl border-2 border-[#161616] p-3 mb-5"
                style={{ backgroundColor: project.accentBg }}
              >
                <ProjectDoodle type={project.doodleType} />
              </div>

              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <span className="font-hand text-base text-[#E94D88]">
                    {project.tagline}
                  </span>
                  <h3 className="font-display font-bold text-2xl text-[#161616]">
                    {project.title}
                  </h3>
                </div>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} GitHub repository`}
                  className="p-2 rounded-xl border-2 border-[#161616] bg-[#FAF6EE] hover:bg-[#E94D88] hover:text-[#FFFDF8] transition-colors"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
              </div>

              <p className="text-sm sm:text-base text-[#4A4A4A] leading-relaxed mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-hand text-sm px-2.5 py-0.5 bg-[#FAF6EE] border-[1.8px] border-[#161616] rounded-lg"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sketch-btn inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-[#E94D88] hover:bg-[#CE3570] text-[#FFFDF8] font-display font-semibold text-sm sm:text-base"
            >
              <span>View {project.title} on GitHub</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
