import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

export function CatMascot() {
  const [quipIndex, setQuipIndex] = useState(0);
  const [isBlinking, setIsBlinking] = useState(false);
  const [clicks, setClicks] = useState(0);

  // Cute natural eye blink interval
  useEffect(() => {
    const interval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 160);
    }, 3400);
    return () => clearInterval(interval);
  }, []);

  const handleBoop = () => {
    setClicks((c) => c + 1);
    setQuipIndex((prev) => (prev + 1) % PROFILE.mascotLines.length);
  };

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Cartoon Speech Bubble */}
      <AnimatePresence mode="wait">
        <motion.div
          key={quipIndex}
          initial={{ opacity: 0, y: 8, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: -1.5 }}
          exit={{ opacity: 0, y: -6, scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 360, damping: 20 }}
          className="relative mb-3 max-w-[260px] bg-[#FFFDF8] border-[2.5px] border-[#161616] rounded-2xl px-4 py-2 shadow-[3px_3px_0px_#161616]"
        >
          <p className="font-hand text-base sm:text-lg text-[#161616] text-center leading-snug">
            &ldquo;{PROFILE.mascotLines[quipIndex]}&rdquo;
          </p>
          {/* Speech bubble tail */}
          <span
            aria-hidden="true"
            className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#FFFDF8] border-r-[2.5px] border-b-[2.5px] border-[#161616] rotate-45"
          />
        </motion.div>
      </AnimatePresence>

      {/* Main Cat + Laptop + Big Coffee Mug Sketchbook Illustration */}
      <motion.button
        type="button"
        onClick={handleBoop}
        aria-label="Interactive cartoon black cat mascot with glasses, coffee mug, and laptop. Click to cycle messages."
        whileHover={{ y: -4, rotate: 0.5 }}
        whileTap={{ scale: 0.96, y: 2 }}
        animate={
          clicks > 0
            ? {
                rotate: [0, -3, 3, -1.5, 0],
                transition: { duration: 0.45 },
              }
            : undefined
        }
        className="group relative cursor-pointer focus:outline-none"
      >
        {/* Paper card backdrop behind character */}
        <div className="sketch-box bg-[#FFFDF8] p-4 sm:p-6 relative overflow-visible">
          {/* Top masking tape */}
          <div
            aria-hidden="true"
            className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 -rotate-2"
          />

          <svg
            viewBox="0 0 380 310"
            className="w-[290px] sm:w-[340px] md:w-[360px] h-auto overflow-visible"
            fill="none"
          >
            {/* Sketchbook desk line */}
            <path
              d="M18 272 Q 190 266 362 273"
              stroke="#161616"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M42 284 Q 160 280 336 285"
              stroke="#161616"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="8 8"
            />

            {/* Floating hand-drawn ink doodles around cat (zero glow) */}
            <motion.g
              animate={{ y: [0, -5, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M36 68 L40 58 L44 68 L54 72 L44 76 L40 86 L36 76 L26 72 Z"
                fill="#E94D88"
                stroke="#161616"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </motion.g>

            <motion.g
              animate={{ y: [0, 5, 0], rotate: [0, -10, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            >
              <circle
                cx="336"
                cy="62"
                r="7"
                fill="#FCE5EE"
                stroke="#161616"
                strokeWidth="2.2"
              />
              <path
                d="M322 44 Q330 34 338 42"
                stroke="#161616"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </motion.g>

            {/* === OFF-WHITE FLUFFY CURVED CAT TAIL === */}
            <motion.g
              style={{ originX: '122px', originY: '215px' }}
              animate={{ rotate: [-5, 7, -5] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M118 220 C 62 225, 34 185, 48 148 C 56 125, 82 124, 86 144 C 89 158, 72 168, 78 184 C 84 200, 108 198, 124 198 Z"
                fill="#FAF6EE"
                stroke="#161616"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              {/* Tail fur stripes */}
              <path
                d="M52 152 Q62 154 66 148"
                stroke="#161616"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M58 176 Q70 174 74 168"
                stroke="#161616"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </motion.g>

            {/* === BLACK CAT BODY === */}
            <path
              d="M118 258 C 114 195, 134 156, 178 156 C 222 156, 240 195, 236 258 Z"
              fill="#191919"
              stroke="#161616"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {/* Cute off-white chest tuft */}
            <path
              d="M162 172 Q178 195 194 172 Q185 178 178 174 Q170 178 162 172 Z"
              fill="#FAF6EE"
            />

            {/* === CAT HEAD === */}
            <motion.g
              animate={{ y: [0, -2.5, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Left Ear: Black outer with Off-White ear tip & inner ear */}
              <motion.g
                style={{ originX: '132px', originY: '98px' }}
                animate={{ rotate: [0, -4, 0, 2, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path
                  d="M122 110 L110 46 L160 80 Z"
                  fill="#191919"
                  stroke="#161616"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                {/* Off-white ear interior & tip */}
                <path
                  d="M125 99 L116 56 L149 82 Z"
                  fill="#FAF6EE"
                  stroke="#161616"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M110 46 L124 62 L114 66 Z"
                  fill="#FAF6EE"
                  stroke="#161616"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </motion.g>

              {/* Right Ear: Black outer with Off-White ear tip & inner ear */}
              <motion.g
                style={{ originX: '224px', originY: '98px' }}
                animate={{ rotate: [0, 5, 0, -2, 0] }}
                transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              >
                <path
                  d="M234 110 L246 46 L196 80 Z"
                  fill="#191919"
                  stroke="#161616"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                {/* Off-white ear interior & tip */}
                <path
                  d="M231 99 L240 56 L207 82 Z"
                  fill="#FAF6EE"
                  stroke="#161616"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M246 46 L232 62 L242 66 Z"
                  fill="#FAF6EE"
                  stroke="#161616"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </motion.g>

              {/* Head Silhouette */}
              <ellipse
                cx="178"
                cy="124"
                rx="60"
                ry="50"
                fill="#191919"
                stroke="#161616"
                strokeWidth="3.5"
              />

              {/* Cheek Blush (Melon Mambo doodle marks) */}
              <path
                d="M133 136 L138 142 M139 135 L144 141"
                stroke="#E94D88"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M214 136 L219 142 M220 135 L225 141"
                stroke="#E94D88"
                strokeWidth="2.6"
                strokeLinecap="round"
              />

              {/* Whiskers (Off-white ink lines extending out) */}
              <path
                d="M124 128 L92 122 M122 136 L90 138"
                stroke="#161616"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M232 128 L264 122 M234 136 L266 138"
                stroke="#161616"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* === ROUND GLASSES ON HER EYES === */}
              {/* Lenses */}
              <circle
                cx="154"
                cy="120"
                r="19"
                fill="#FAF6EE"
                stroke="#E94D88"
                strokeWidth="3.8"
              />
              <circle
                cx="202"
                cy="120"
                r="19"
                fill="#FAF6EE"
                stroke="#E94D88"
                strokeWidth="3.8"
              />
              {/* Glasses Bridge & Temples */}
              <path
                d="M173 118 Q178 113 183 118"
                stroke="#E94D88"
                strokeWidth="3.8"
                strokeLinecap="round"
              />
              <line x1="122" y1="115" x2="135" y2="118" stroke="#E94D88" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="221" y1="118" x2="234" y2="115" stroke="#E94D88" strokeWidth="3.2" strokeLinecap="round" />

              {/* Subtle cartoon lens shine line (flat ink, not glow) */}
              <line x1="143" y1="110" x2="148" y2="106" stroke="#161616" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
              <line x1="191" y1="110" x2="196" y2="106" stroke="#161616" strokeWidth="2" strokeLinecap="round" opacity="0.35" />

              {/* Eyes (blink animation!) */}
              {isBlinking ? (
                <>
                  <path d="M145 121 Q154 126 163 121" stroke="#161616" strokeWidth="3" strokeLinecap="round" />
                  <path d="M193 121 Q202 126 211 121" stroke="#161616" strokeWidth="3" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx="155" cy="121" r="6.2" fill="#161616" />
                  <circle cx="157" cy="119" r="2" fill="#FFFDF8" />
                  <circle cx="203" cy="121" r="6.2" fill="#161616" />
                  <circle cx="205" cy="119" r="2" fill="#FFFDF8" />
                </>
              )}

              {/* Cute Melon Mambo Nose + Cat Mouth */}
              <path
                d="M173 134 L183 134 L178 140 Z"
                fill="#E94D88"
                stroke="#161616"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M178 140 Q173 147 167 143 M178 140 Q183 147 189 143"
                stroke="#FAF6EE"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </motion.g>

            {/* === DOODLE LAPTOP IN FRONT OF CAT === */}
            <g>
              {/* Laptop base/keyboard */}
              <path
                d="M104 268 L244 268 L234 252 L114 252 Z"
                fill="#FAF6EE"
                stroke="#161616"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              {/* Laptop screen (tilted back) */}
              <rect
                x="114"
                y="188"
                width="120"
                height="66"
                rx="8"
                fill="#FFFDF8"
                stroke="#161616"
                strokeWidth="3.2"
              />
              {/* Melon Mambo Sticker on Laptop Back */}
              <circle
                cx="174"
                cy="221"
                r="14"
                fill="#E94D88"
                stroke="#161616"
                strokeWidth="2.5"
              />
              {/* Code symbols on sticker */}
              <path
                d="M168 217 L164 221 L168 225 M180 217 L184 221 L180 225 M175 215 L173 227"
                stroke="#FFFDF8"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Mini heart doodle sticker */}
              <path
                d="M130 205 C127 201 122 204 125 209 L130 214 L135 209 C138 204 133 201 130 205 Z"
                fill="#FCE5EE"
                stroke="#161616"
                strokeWidth="1.8"
              />
            </g>

            {/* Cat paws resting near laptop & mug */}
            <ellipse
              cx="132"
              cy="251"
              rx="13"
              ry="8.5"
              fill="#191919"
              stroke="#161616"
              strokeWidth="2.8"
            />
            <ellipse
              cx="235"
              cy="250"
              rx="13"
              ry="8.5"
              fill="#FAF6EE"
              stroke="#161616"
              strokeWidth="2.8"
            />

            {/* === BIG COFFEE MUG === */}
            <g>
              {/* Animated hand-drawn steam squiggles */}
              <motion.path
                d="M286 176 Q278 164 287 152 Q295 141 286 130"
                stroke="#161616"
                strokeWidth="2.6"
                strokeLinecap="round"
                animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.path
                d="M306 172 Q314 160 305 148 Q297 137 306 126"
                stroke="#E94D88"
                strokeWidth="2.6"
                strokeLinecap="round"
                animate={{ y: [-3, -9, -3], opacity: [0.9, 0.35, 0.9] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              />

              {/* Mug Handle */}
              <path
                d="M326 202 C 350 202, 350 242, 326 242"
                stroke="#161616"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M326 209 C 341 209, 341 235, 326 235"
                stroke="#E94D88"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />

              {/* Big Mug Body */}
              <path
                d="M264 190 L328 190 L323 260 C322 268 270 268 269 260 Z"
                fill="#E94D88"
                stroke="#161616"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              {/* Coffee rim */}
              <ellipse
                cx="296"
                cy="190"
                rx="32"
                ry="7.5"
                fill="#FAF6EE"
                stroke="#161616"
                strokeWidth="3"
              />
              <ellipse cx="296" cy="191" rx="24" ry="4.5" fill="#3B2314" />

              {/* Label badge on big mug */}
              <rect
                x="275"
                y="212"
                width="42"
                height="26"
                rx="6"
                fill="#FAF6EE"
                stroke="#161616"
                strokeWidth="2.2"
              />
              <text
                x="296"
                y="229"
                textAnchor="middle"
                fill="#161616"
                fontSize="11"
                fontWeight="700"
                fontFamily="Patrick Hand, cursive"
              >
                COFFEE
              </text>
            </g>
          </svg>

          <p className="mt-1 text-center font-hand text-sm text-[#4A4A4A]">
            (psst — tap the cat to say hi!)
          </p>
        </div>
      </motion.button>
    </div>
  );
}
