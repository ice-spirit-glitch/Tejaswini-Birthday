import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, RotateCcw } from 'lucide-react';
import { CharacterArt } from '../illustrations/CharacterArt';
import { ConfettiBurst } from '../ui/ConfettiBurst';
import { FloatingParticles } from '../ui/FloatingParticles';
import { EasterEggCarrot } from '../ui/EasterEggCarrot';

interface Chapter11FinalGiftProps {
  onReplay: () => void;
}

export const Chapter11FinalGift: React.FC<Chapter11FinalGiftProps> = ({ onReplay }) => {
  const [giftOpened, setGiftOpened] = useState(false);
  const [confettiTheme, setConfettiTheme] = useState<'gold' | 'hearts'>('gold');
  const [burstActive, setBurstActive] = useState(false);
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);

  const triggerBurst = (theme: 'gold' | 'hearts', message?: string) => {
    setConfettiTheme(theme);
    setBurstActive(false);
    window.setTimeout(() => setBurstActive(true), 20);
    window.setTimeout(() => setBurstActive(false), 3200);
    if (message) {
      setFeedbackToast(message);
    }
  };

  const handleOpenGift = () => {
    setGiftOpened(true);
    triggerBurst('gold');
  };

  return (
    <footer
      id="chapter-11"
      className="relative overflow-hidden bg-gradient-to-b from-[#18283E] via-[#122033] to-[#0b1421] px-4 pb-20 pt-24 text-center text-[#F8F4E9] sm:px-6 lg:pt-32"
    >
      <ConfettiBurst active={burstActive} theme={confettiTheme} />
      <FloatingParticles variant="night" count={16} />

      <div className="relative z-10 mx-auto max-w-3xl">
        <p className="text-xs font-bold tracking-[0.2em] text-[#E9AD48] uppercase">
          Chapter 11 · The Final Birthday Surprise
        </p>

        {!giftOpened ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 flex flex-col items-center"
          >
            <h2 className="text-balance font-serif text-3xl font-bold text-[#F3E4CA] sm:text-4xl">
              Judy, One Last Surprise Awaits...
            </h2>

            <motion.button
              type="button"
              onClick={handleOpenGift}
              whileHover={{ scale: 1.07, rotate: [0, -3, 3, 0] }}
              whileTap={{ scale: 0.94 }}
              aria-label="Open your birthday gift"
              className="my-10 flex h-40 w-40 flex-col items-center justify-center rounded-3xl border-2 border-[#E9AD48] bg-gradient-to-br from-[#F28C28] via-[#D66A32] to-[#A94727] shadow-[0_0_45px_rgba(233,173,72,0.45)]"
            >
              <Gift className="h-16 w-16 text-[#F8F4E9]" />
              <span className="mt-2 font-hand text-xl font-bold text-[#F8F4E9]">Tap to Open</span>
            </motion.button>

            <button
              type="button"
              onClick={handleOpenGift}
              className="rounded-full bg-[#E9AD48] px-8 py-4 text-sm font-bold tracking-wider text-[#18283E] shadow-xl transition hover:bg-[#F28C28]"
            >
              OPEN YOUR BIRTHDAY GIFT 🎁
            </button>
          </motion.div>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mt-8"
            >
              <div className="mx-auto mb-8 flex justify-center">
                <CharacterArt scene="final-embrace" />
              </div>

              <div className="rounded-3xl border border-[#E9AD48]/50 bg-[#18283E]/85 p-6 text-left shadow-glow backdrop-blur-md sm:p-10">
                <h2 className="font-serif text-2xl font-bold text-[#E9AD48] sm:text-3xl">
                  Happy Birthday, My Beautiful Tejaswini! ❤️
                </h2>

                <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#F3E4CA] sm:text-base">
                  <p>
                    I hope this new year of your life brings you beautiful opportunities, professional success, peaceful
                    mornings, good health, wonderful adventures and countless reasons to smile.
                  </p>
                  <p>
                    May you always have the courage of Judy, the wisdom to trust yourself and the confidence to chase
                    everything your heart desires.
                  </p>
                  <p className="font-semibold text-[#F8F4E9]">Never stop being outspoken.</p>
                  <p className="font-semibold text-[#F8F4E9]">Never stop being ambitious.</p>
                  <p className="font-semibold text-[#F8F4E9]">Never stop being curious.</p>
                  <p className="font-semibold text-[#F8F4E9]">
                    Never stop being that independent, strong-headed girl I admire so much.
                  </p>
                  <p>
                    And whenever you feel like putting the world aside for a little while... Remember that your Nick is
                    always ready with a warm hug.
                  </p>
                  <p>Lots and lots of hugs, kisses and blessings for you, baby.</p>
                  <p>I am so proud of you. I am so grateful for you.</p>
                  <p>And I am incredibly happy that my little Zootopia has you in it.</p>
                  <p className="pt-2 font-serif text-xl font-bold text-[#E9AD48]">
                    HAPPY BIRTHDAY, MY JUDY! 🐰❤️
                  </p>
                  <p className="font-hand text-2xl text-[#E8A6A6]">— YOUR NICK 🦊</p>
                </div>

                {feedbackToast && (
                  <motion.div
                    key={feedbackToast}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 rounded-2xl border border-[#E8A6A6]/40 bg-[#243C59] p-3.5 text-center font-hand text-xl text-[#E9AD48]"
                  >
                    {feedbackToast}
                  </motion.div>
                )}

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      triggerBurst(
                        'hearts',
                        'Sending one giant, cozy, Nick-approved bear hug straight to Tejaswini! 🤗❤️'
                      )
                    }
                    className="rounded-full bg-[#F28C28] px-5 py-3 text-xs font-bold text-[#18283E] shadow-md transition hover:bg-[#E9AD48] active:scale-95 sm:text-sm"
                  >
                    ONE MORE HUG 🤗
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      triggerBurst(
                        'hearts',
                        'Special Zootopia delivery: Endless forehead kisses & love for my Judy! 😘✨'
                      )
                    }
                    className="rounded-full bg-[#E8A6A6] px-5 py-3 text-xs font-bold text-[#18283E] shadow-md transition hover:bg-[#F3E4CA] active:scale-95 sm:text-sm"
                  >
                    SEND ME A KISS 😘
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setGiftOpened(false);
                      setFeedbackToast(null);
                      onReplay();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E9AD48] px-5 py-3 text-xs font-semibold text-[#E9AD48] transition hover:bg-[#E9AD48]/15 active:scale-95 sm:text-sm"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>REPLAY OUR LITTLE WORLD ❤️</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        )}

        <div className="mt-16 flex flex-col items-center gap-4 border-t border-[#E9D5AD]/15 pt-8">
          <EasterEggCarrot />
          <p className="text-xs text-[#D9D9D5]/60">
            A Little World Called Us · Made with affection for Tejaswini 🐰🦊
          </p>
        </div>
      </div>
    </footer>
  );
};
