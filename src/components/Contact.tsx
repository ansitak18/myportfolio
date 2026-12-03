import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MaskingTape,
} from './DoodleAccents';

function SocialIcon({ id }: { id: string }) {
  switch (id) {
    case 'github':
      return <GithubIcon className="w-5 h-5" />;
    case 'linkedin':
      return <LinkedinIcon className="w-5 h-5" />;
    case 'instagram':
      return <InstagramIcon className="w-5 h-5" />;
    default:
      return <ExternalLink className="w-5 h-5" />;
  }
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentToast, setSentToast] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mail client if clipboard is blocked
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Hello from ${name.trim() || 'a visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Ansita,\n\n${message.trim()}\n\n— ${name.trim()} (${senderEmail.trim()})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentToast(true);
    setTimeout(() => setSentToast(false), 4500);
  };

  return (
    <section id="contact" className="scroll-mt-24 py-6">
      <div className="mb-8">
        <span className="font-hand text-lg text-[#E94D88] block">
          04 // drop a postcard
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#161616]">
          Contact &amp; Links
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Clickable Email & Social Stickers */}
        <div className="lg:col-span-5 space-y-4">
          {/* Email Sticker Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            className="sketch-box p-5 bg-[#FCE5EE]"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="p-2.5 rounded-xl bg-[#FFFDF8] border-2 border-[#161616]">
                <Mail className="w-5 h-5 text-[#E94D88]" />
              </span>
              <div>
                <p className="font-hand text-base text-[#4A4A4A]">Direct Email</p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-display font-bold text-base sm:text-lg text-[#161616] hover:text-[#E94D88] underline decoration-2 underline-offset-4 break-all"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="sketch-btn inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#E94D88] hover:bg-[#CE3570] text-[#FFFDF8] font-display font-semibold text-sm"
              >
                <Mail className="w-4 h-4" />
                <span>Open Mail App</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="sketch-btn inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#FFFDF8] hover:bg-[#FAF6EE] text-[#161616] font-display font-semibold text-sm cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#E94D88]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Clickable Social Links */}
          <div className="space-y-3">
            {SOCIAL_LINKS.map((social, idx) => (
              <motion.a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: 'spring',
                  stiffness: 240,
                  damping: 18,
                  delay: idx * 0.07,
                }}
                whileHover={{ x: 4, y: -2 }}
                className="sketch-box-sm p-4 bg-[#FFFDF8] hover:bg-[#FCE5EE] flex items-center justify-between gap-3 transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <span className="p-2.5 rounded-xl bg-[#FAF6EE] border-2 border-[#161616] group-hover:bg-[#E94D88] group-hover:text-[#FFFDF8] transition-colors">
                    <SocialIcon id={social.id} />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-base text-[#161616]">
                        {social.label}
                      </span>
                      <span className="font-hand text-sm text-[#E94D88]">
                        {social.handle}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#4A4A4A]">
                      {social.note}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#161616] shrink-0" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Right: Clickable Frontend-Only Lined Postcard Form */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 210, damping: 20, delay: 0.1 }}
          className="lg:col-span-7 sketch-box relative p-6 sm:p-8 bg-[#FFFDF8]"
        >
          <MaskingTape className="absolute -top-3 left-10 -rotate-2" />

          {/* Postcard Stamp Corner */}
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <h3 className="font-display font-bold text-2xl text-[#161616]">
                Send a Sketchbook Postcard
              </h3>
              <p className="font-hand text-base text-[#4A4A4A]">
                Fills out an email straight to {PROFILE.email}
              </p>
            </div>
            <div
              aria-hidden="true"
              className="hidden sm:flex flex-col items-center justify-center w-16 h-20 bg-[#FCE5EE] border-2 border-dashed border-[#161616] rounded-lg rotate-3 shrink-0"
            >
              <span className="text-xl">🐾</span>
              <span className="font-hand text-xs font-bold text-[#161616]">
                MAMBO
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-display font-semibold text-sm text-[#161616] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Doodle Fan"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border-2 border-[#161616] text-[#161616] placeholder:text-[#4A4A4A]/60 focus:outline-none focus:bg-[#FFFDF8] focus:border-[#E94D88]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-display font-semibold text-sm text-[#161616] mb-1.5"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border-2 border-[#161616] text-[#161616] placeholder:text-[#4A4A4A]/60 focus:outline-none focus:bg-[#FFFDF8] focus:border-[#E94D88]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-display font-semibold text-sm text-[#161616] mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hey Ansita! Loved your sketchbook cat & projects..."
                className="notebook-lines w-full px-3.5 py-2 rounded-xl border-2 border-[#161616] text-[#161616] placeholder:text-[#4A4A4A]/60 focus:outline-none focus:border-[#E94D88] resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className="sketch-btn inline-flex items-center gap-2 px-6 py-2.5 bg-[#E94D88] hover:bg-[#CE3570] text-[#FFFDF8] font-display font-semibold text-base cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Postcard</span>
              </button>

              <AnimatePresence>
                {sentToast && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
                    animate={{ opacity: 1, scale: 1, rotate: -1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="font-hand text-base text-[#161616] bg-[#FCE5EE] border-2 border-[#161616] rounded-xl px-3.5 py-1 shadow-[2px_2px_0px_#161616]"
                  >
                    Stamped! Opening your mail client...
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
