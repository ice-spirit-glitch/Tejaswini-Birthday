import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Volume2, VolumeX } from 'lucide-react';
import { FloatingParticles } from '../ui/FloatingParticles';
import { ConfettiBurst } from '../ui/ConfettiBurst';
import { CharacterArt } from '../illustrations/CharacterArt';

interface Chapter1SurpriseProps {
  musicOn: boolean;
  onToggleMusic: () => void;
  onEnterWorld: () => void;
}

export const Chapter1Surprise: React.FC<Chapter1SurpriseProps> = ({
  musicOn,
  onToggleMusic,
  onEnterWorld,
}) => {
  const [entered, setEntered] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleEnter = () => {
    setEntered(true);
    setShowConfetti(true);
    onEnterWorld();
    window.setTimeout(() => setShowConfetti(false), 3600);
  };

  const scrollToChapter2 = () => {
    const el = document.getElementById('chapter-2');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="chapter-1"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#18283E] via-[#243C59] to-[#18283E] px-4 pb-16 pt-24 text-center text-[#F8F4E9]"
    >
      <ConfettiBurst active={showConfetti} theme="birthday" />
      <FloatingParticles variant="night" count={18} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 opacity-25"
        style={{
          background: 'linear-gradient(to top, #0f1a29 0%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-3 text-xs font-semibold tracking-[0.22em] text-[#E9AD48] uppercase"
        >
          Chapter 01 · For My Judy, From Her Nick
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mx-auto my-5 flex justify-center"
        >
          <CharacterArt scene="skyline-duo" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-balance font-serif text-4xl font-bold tracking-tight text-[#F8F4E9] sm:text-5xl md:text-6xl"
        >
          Hey, My Judy! <span aria-hidden="true">🐰</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-3 font-hand text-2xl text-[#E9D5AD] sm:text-3xl"
        >
          Someone very special has a birthday today...
        </motion.p>

        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={onToggleMusic}
            className="inline-flex items-center gap-2 rounded-full border border-[#E9D5AD]/30 bg-[#243C59]/75 px-4 py-1.5 text-xs font-medium text-[#F3E4CA] transition hover:border-[#F28C28]"
          >
            {musicOn ? <Volume2 className="h-3.5 w-3.5 text-[#E9AD48]" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{musicOn ? 'Gentle Melody Playing' : 'Tap to Play Gentle Background Music'}</span>
          </button>
        </div>

        {!entered ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-8"
          >
            <button
              type="button"
              onClick={handleEnter}
              className="group relative inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#F28C28] via-[#E9AD48] to-[#D66A32] px-8 py-4 text-sm font-bold tracking-wider text-[#18283E] shadow-[0_0_30px_rgba(242,140,40,0.45)] transition hover:scale-105 active:scale-95 sm:text-base"
            >
              <span>ENTER YOUR LITTLE WORLD ❤️</span>
            </button>
          </motion.div>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="mx-auto mt-8 max-w-2xl rounded-3xl border border-[#E9AD48]/40 bg-[#18283E]/85 p-6 text-left shadow-glow backdrop-blur-md sm:p-9"
            >
              <h2 className="font-serif text-2xl font-bold text-[#E9AD48] sm:text-3xl">
                Happy Birthday, Tejaswini! ❤️
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#F3E4CA] sm:text-base">
                <p>
                  Today isn&apos;t just another date on the calendar. Today is the day the world got someone who is
                  strong enough to face it, kind enough to care for others, and special enough to make someone&apos;s
                  ordinary days feel extraordinary.
                </p>
                <p>And somehow, I got lucky enough to call you my Judy.</p>
                <p className="font-hand text-xl text-[#E9D5AD] sm:text-2xl">
                  So, baby, welcome to a little world I&apos;ve made just for you.
                </p>
              </div>

              <div className="mt-7 flex justify-center">
                <button
                  type="button"
                  onClick={scrollToChapter2}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F28C28] px-6 py-3 text-sm font-bold text-[#18283E] shadow-lg transition hover:bg-[#E9AD48]"
                >
                  <span>Let&apos;s explore, Judy!</span>
                  <ChevronDown className="h-4 w-4 animate-bounce" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
};
