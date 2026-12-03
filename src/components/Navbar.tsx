import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 pb-2">
      <nav
        aria-label="Primary navigation"
        className="mx-auto max-w-5xl bg-[#FFFDF8]/95 backdrop-blur-xs border-[2.5px] border-[#161616] rounded-2xl shadow-[4px_4px_0px_#161616] px-4 sm:px-6 py-2.5 flex items-center justify-between"
      >
        {/* Brand Badge */}
        <a
          href="#top"
          className="inline-flex items-center gap-2 font-display font-bold text-lg sm:text-xl text-[#161616] group"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#E94D88] text-[#FFFDF8] border-2 border-[#161616] shadow-[2px_2px_0px_#161616] group-hover:-rotate-6 transition-transform">
            A
          </span>
          <span>
            ansita<span className="text-[#E94D88]">.sketch</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden sm:flex items-center gap-2">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-display font-medium text-sm md:text-base px-3.5 py-1.5 rounded-xl border-2 border-transparent hover:border-[#161616] hover:bg-[#FCE5EE] transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="sm:hidden p-1.5 rounded-lg border-2 border-[#161616] bg-[#FAF6EE] active:translate-y-0.5"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="sm:hidden mx-auto max-w-5xl mt-2 bg-[#FFFDF8] border-[2.5px] border-[#161616] rounded-2xl shadow-[4px_4px_0px_#161616] p-3"
          >
            <ul className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block font-display font-medium px-3 py-2 rounded-xl hover:bg-[#FCE5EE] border-2 border-transparent hover:border-[#161616]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
