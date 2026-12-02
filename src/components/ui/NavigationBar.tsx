import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Volume2, VolumeX } from 'lucide-react';
import { BIRTHDAY_CONFIG, CHAPTERS } from '../../config/birthdayConfig';

interface NavigationBarProps {
  musicOn: boolean;
  onToggleMusic: () => void;
  scrollProgress: number;
  activeChapterId: string;
}

const QUICK_LINKS = [
  { id: 'chapter-2', label: 'My Judy' },
  { id: 'chapter-4', label: 'Little Things' },
  { id: 'chapter-6', label: 'Memories' },
  { id: 'chapter-7', label: 'Nick’s Letter' },
  { id: 'chapter-11', label: 'Final Gift' },
];

export const NavigationBar: React.FC<NavigationBarProps> = ({
  musicOn,
  onToggleMusic,
  scrollProgress,
  activeChapterId,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [countdownLabel, setCountdownLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!BIRTHDAY_CONFIG.birthdayDateISO) {
      setCountdownLabel(null);
      return;
    }
    const target = new Date(`${BIRTHDAY_CONFIG.birthdayDateISO}T00:00:00`);
    if (Number.isNaN(target.getTime())) {
      setCountdownLabel(null);
      return;
    }

    const update = () => {
      const now = new Date();
      const diff = target.getTime() - now.getTime();
      if (diff <= 0) {
        setCountdownLabel("It's Judy's Birthday");
      } else {
        const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
        setCountdownLabel(`${days}d until Birthday`);
      }
    };
    update();
    const timer = window.setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleJump = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Top Progress Bar */}
      <div className="fixed left-0 right-0 top-0 z-50 h-1 bg-[#18283E]/60">
        <div
          className="h-full bg-gradient-to-r from-[#F28C28] via-[#E9AD48] to-[#D66A32] transition-all duration-150"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
        />
      </div>

      {/* Top Navigation Bar */}
      <header className="fixed left-0 right-0 top-1 z-40 border-b border-[#E9D5AD]/15 bg-[#18283E]/90 px-4 py-2.5 text-[#F8F4E9] backdrop-blur-md sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => handleJump('chapter-1')}
            className="whitespace-nowrap shrink-0 font-serif text-sm font-bold tracking-wide text-[#E9D5AD] transition hover:text-[#F28C28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9AD48] sm:text-base"
          >
            A Little World Called Us
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav aria-label="Quick chapters" className="hidden items-center gap-6 lg:flex">
            {QUICK_LINKS.map((link) => {
              const active = activeChapterId === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleJump(link.id)}
                  className={`whitespace-nowrap shrink-0 border-b-2 py-0.5 text-sm font-medium transition ${
                    active
                      ? 'border-[#F28C28] text-[#F8F4E9]'
                      : 'border-transparent text-[#D9D9D5] hover:border-[#E9D5AD]/40 hover:text-[#F8F4E9]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Actions */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              onClick={onToggleMusic}
              type="button"
              aria-label={musicOn ? 'Mute background music' : 'Play gentle background music'}
              className={`inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9AD48] ${
                musicOn
                  ? 'border-[#E9AD48] bg-[#E9AD48]/20 text-[#E9AD48]'
                  : 'border-[#D9D9D5]/25 bg-[#243C59]/70 text-[#D9D9D5] hover:border-[#F28C28]'
              }`}
            >
              {musicOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{musicOn ? 'Music On' : 'Music Off'}</span>
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              type="button"
              aria-label="Open chapter navigation"
              className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-full bg-[#F28C28] px-4 py-1.5 text-xs font-semibold text-[#18283E] transition hover:bg-[#E9AD48] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F4E9]"
            >
              <Menu className="h-3.5 w-3.5" />
              <span>Chapters</span>
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Chapter Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-[#18283E]/70 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              aria-label="Story Chapters"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-sm flex-col justify-between overflow-y-auto border-l border-[#E9D5AD]/20 bg-[#18283E] p-6 text-[#F8F4E9] shadow-2xl"
            >
              <div>
                <div className="mb-6 flex items-center justify-between border-b border-[#E9D5AD]/15 pb-4">
                  <div>
                    <p className="font-hand text-xl text-[#E9AD48]">Our Story Map</p>
                    <h2 className="font-serif text-lg font-bold">Chapters of Our World</h2>
                  </div>
                  <button
                    onClick={() => setMenuOpen(false)}
                    type="button"
                    aria-label="Close navigation menu"
                    className="rounded-full bg-[#243C59] p-2 text-[#F8F4E9] hover:bg-[#D66A32]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {countdownLabel && (
                  <p className="mb-4 text-xs font-medium text-[#E9AD48]">{countdownLabel}</p>
                )}

                {/* Progress Indicator */}
                <div className="mb-5 rounded-xl bg-[#243C59]/60 p-3">
                  <div className="mb-1.5 flex items-center justify-between text-xs text-[#E9D5AD]">
                    <span>Journey Progress</span>
                    <span className="tabular-nums">{Math.round(scrollProgress * 100)}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#18283E]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#F28C28] to-[#E9AD48]"
                      style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                    />
                  </div>
                </div>

                <ul className="space-y-1.5">
                  {CHAPTERS.map((chap) => {
                    const isActive = activeChapterId === chap.id;
                    return (
                      <li key={chap.id}>
                        <button
                          type="button"
                          onClick={() => handleJump(chap.id)}
                          className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                            isActive
                              ? 'bg-[#F28C28] font-semibold text-[#18283E]'
                              : 'text-[#F3E4CA] hover:bg-[#243C59]'
                          }`}
                        >
                          <span
                            className={`font-mono text-xs tabular-nums ${
                              isActive ? 'text-[#18283E]' : 'text-[#E9AD48]'
                            }`}
                          >
                            {chap.number}
                          </span>
                          <span>{chap.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <p className="mt-6 border-t border-[#E9D5AD]/15 pt-4 text-center font-hand text-base text-[#E9D5AD]">
                For My Judy, From Her Nick 🐰❤️🦊
              </p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
