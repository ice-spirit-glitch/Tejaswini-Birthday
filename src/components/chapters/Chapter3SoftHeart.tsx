import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import { CharacterArt } from '../illustrations/CharacterArt';
import { FloatingParticles } from '../ui/FloatingParticles';

export const Chapter3SoftHeart: React.FC = () => {
  const [hugCount, setHugCount] = useState(0);
  const [isHugging, setIsHugging] = useState(false);

  const triggerHug = () => {
    setHugCount((c) => c + 1);
    setIsHugging(true);
    window.setTimeout(() => setIsHugging(false), 1800);
  };

  return (
    <section
      id="chapter-3"
      className="relative overflow-hidden bg-gradient-to-b from-[#243C59] to-[#18283E] px-4 py-20 text-[#F8F4E9] sm:px-6 lg:py-28"
    >
      <FloatingParticles variant="romantic" count={10} />

      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-10 text-center"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#E8A6A6] uppercase">
            Chapter 03 · A Quiet Zootopia Evening
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-[#F3E4CA] sm:text-4xl md:text-5xl">
            Even Judy Needs Her Nick.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-3xl border border-[#E9D5AD]/25 bg-[#18283E]/75 p-6 shadow-2xl backdrop-blur-sm sm:p-10"
        >
          <div className="space-y-4 text-sm leading-relaxed text-[#F3E4CA] sm:text-base">
            <p className="font-serif text-xl text-[#E9AD48]">I know you&apos;re strong.</p>
            <p>
              I know you can manage things independently. I know you can face difficult situations, handle
              responsibilities and stand up for yourself.
            </p>
            <p>But I also know that being strong all the time can be exhausting.</p>
            <p>
              Behind that outspoken, confident girl is someone who can be sensitive, who appreciates affection, who
              loves being pampered and who deserves to be taken care of sometimes.
            </p>
            <p className="font-medium text-[#E8A6A6]">And I absolutely adore that side of you.</p>
            <p>You never have to be the strongest person in the room when you&apos;re with me.</p>
            <p>
              You can be silly, emotional, tired, confused, excited, dramatic or completely quiet. You can disagree with
              me. You can tell me when something bothers you. You can share things without worrying about being judged.
            </p>
            <p>I don&apos;t want you to feel that you have to maintain a strong personality every second of the day.</p>
            <p>When the world gets exhausting, I hope my arms can become your favourite little resting place.</p>
            <p className="font-hand text-2xl text-[#E9AD48]">
              Your Nick is always on cuddle duty, baby. No appointments required.
            </p>
          </div>

          <div className="mt-10 flex flex-col items-center border-t border-[#E9D5AD]/15 pt-8">
            <div className="relative">
              <CharacterArt scene="hug-open" isActive={isHugging} />

              <AnimatePresence>
                {isHugging && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: -35 }}
                    exit={{ opacity: 0 }}
                    className="pointer-events-none absolute inset-x-0 top-2 flex justify-center gap-3 text-2xl"
                  >
                    <span>❤️</span>
                    <span>🧡</span>
                    <span>❤️</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {hugCount > 0 && (
              <motion.p
                key={hugCount}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-4 rounded-full bg-[#315A45] px-5 py-2 text-center text-sm font-medium text-[#F8F4E9] tabular-nums"
              >
                One extremely tight Nick hug, specially reserved for Judy. (Hug #{hugCount})
              </motion.p>
            )}

            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={triggerHug}
                className="inline-flex items-center gap-2 rounded-full bg-[#F28C28] px-6 py-3 text-sm font-bold text-[#18283E] shadow-lg transition hover:bg-[#E9AD48] active:scale-95"
              >
                <Heart className="h-4 w-4 fill-current" />
                <span>CLAIM YOUR UNLIMITED HUGS</span>
              </button>

              {hugCount > 0 && (
                <button
                  type="button"
                  onClick={triggerHug}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E9AD48] bg-transparent px-5 py-3 text-sm font-semibold text-[#E9AD48] transition hover:bg-[#E9AD48]/15 active:scale-95"
                >
                  <span>ANOTHER ONE PLEASE!</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
