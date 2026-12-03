import { motion } from 'framer-motion';

export function MamboUnderline({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 260 18"
      fill="none"
      className={className}
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.7, delay: 0.35, ease: 'easeOut' }}
    >
      <motion.path
        d="M4 12 C 55 4, 130 16, 195 7 C 222 4, 242 9, 256 6"
        stroke="#E94D88"
        strokeWidth="6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.7, delay: 0.35, ease: 'easeOut' }}
      />
    </motion.svg>
  );
}

export function DoodleStar({
  className = 'w-6 h-6',
  fill = '#E94D88',
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className}>
      <path
        d="M18 3 L21.5 13.5 L32 16.5 L21.8 20.8 L18 32 L14.2 20.8 L4 16.5 L14.5 13.5 Z"
        fill={fill}
        stroke="#161616"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SquiggleDivider({ label }: { label?: string }) {
  return (
    <div className="my-12 flex items-center gap-4">
      <svg viewBox="0 0 180 14" fill="none" className="h-3.5 flex-1">
        <path
          d="M2 7 Q 14 1, 26 7 T 50 7 T 74 7 T 98 7 T 122 7 T 146 7 T 178 7"
          stroke="#161616"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="6 6"
        />
      </svg>
      {label && (
        <span className="font-hand text-lg text-[#161616] px-3 py-0.5 bg-[#FFFDF8] border-2 border-[#161616] rounded-full -rotate-1">
          {label}
        </span>
      )}
      <svg viewBox="0 0 180 14" fill="none" className="h-3.5 flex-1">
        <path
          d="M2 7 Q 14 13, 26 7 T 50 7 T 74 7 T 98 7 T 122 7 T 146 7 T 178 7"
          stroke="#161616"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="6 6"
        />
      </svg>
    </div>
  );
}

export function MaskingTape({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`washi-tape pointer-events-none h-5 w-20 rounded-xs ${className}`}
    />
  );
}

export function GithubIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function LinkedinIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
