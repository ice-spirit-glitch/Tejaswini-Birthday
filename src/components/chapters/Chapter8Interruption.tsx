import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { BIRTHDAY_CONFIG, MemoryPhoto } from '../../config/birthdayConfig';
import { CharacterArt } from '../illustrations/CharacterArt';
import { FloatingParticles } from '../ui/FloatingParticles';

interface Chapter8InterruptionProps {
  galleryPhotos: MemoryPhoto[];
}

export const Chapter8Interruption: React.FC<Chapter8InterruptionProps> = ({ galleryPhotos }) => {
  const [complimentIdx, setComplimentIdx] = useState<number | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const carouselItems = [
    {
      id: 'nick-charm',
      type: 'art' as const,
      title: 'Nick Wilde: Officially Enchanted',
      caption: 'Trying to act normal whenever you send an outfit photo.',
    },
    ...galleryPhotos
      .filter((p) => p.category === 'My favourite pictures of you' || p.imageUrl)
      .slice(0, 4)
      .map((p) => ({
        id: p.id,
        type: p.imageUrl ? ('photo' as const) : ('frame' as const),
        imageUrl: p.imageUrl,
        title: p.title,
        caption: p.caption,
      })),
  ];

  const currentSlide = carouselItems[slideIdx % carouselItems.length];

  const pickCompliment = () => {
    const total = BIRTHDAY_CONFIG.compliments.length;
    let next = Math.floor(Math.random() * total);
    if (next === complimentIdx && total > 1) {
      next = (next + 1) % total;
    }
    setComplimentIdx(next);
  };

  return (
    <section
      id="chapter-8"
      className="relative overflow-hidden bg-gradient-to-b from-[#243C59] via-[#18283E] to-[#243C59] px-4 py-20 text-[#F8F4E9] sm:px-6 lg:py-28"
    >
      <FloatingParticles variant="romantic" count={14} />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-10 text-center"
        >
          <p className="text-xs font-bold tracking-[0.2em] text-[#E9AD48] uppercase">
            Chapter 08 · A Little Interruption 😏
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-[#F3E4CA] sm:text-4xl md:text-5xl">
            Okay, Enough Emotional Stuff.
            <span className="block text-[#E9AD48]">Can We Talk About How Gorgeous You Are?</span>
          </h2>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-4 rounded-3xl border border-[#E9AD48]/30 bg-[#18283E]/75 p-6 text-sm leading-relaxed text-[#F3E4CA] shadow-xl backdrop-blur-sm sm:p-8 sm:text-base lg:col-span-6">
            <p>
              Baby, I have been talking about your personality, your dedication and all the beautiful things inside
              you.
            </p>
            <p>But let&apos;s not ignore the obvious problem.</p>
            <p className="font-serif text-xl font-bold tracking-wide text-[#E9AD48]">
              YOU ARE EXTREMELY GORGEOUS.
            </p>
            <p>I mean, seriously.</p>
            <p>
              Sometimes I look at your pictures and wonder how someone manages to look this effortlessly glamorous.
            </p>
            <p>
              Your outfits, your expressions, your smile, your confidence and the way you carry yourself... You have
              this charm that makes it very difficult for your Nick to act normal.
            </p>
            <p>
              And I particularly love it when you share your pictures with me. You could be dressed up for an occasion
              or simply sending an ordinary picture, and somehow you still manage to make my day.
            </p>
            <p>I hope you never underestimate how beautiful you look through my eyes.</p>
            <p className="font-hand text-2xl text-[#E8A6A6]">
              Your Nick is officially your biggest admirer.
            </p>

            <div className="mt-6 border-t border-[#E9D5AD]/20 pt-6">
              <AnimatePresence mode="wait">
                {complimentIdx !== null && (
                  <motion.div
                    key={complimentIdx}
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-4 rounded-2xl border border-[#E9AD48] bg-[#243C59] p-4 text-center shadow-glow"
                  >
                    <p className="font-serif text-lg font-semibold text-[#E9AD48]">
                      “{BIRTHDAY_CONFIG.compliments[complimentIdx]}”
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={pickCompliment}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F28C28] to-[#E9AD48] px-5 py-3 text-xs font-bold text-[#18283E] shadow-lg transition hover:scale-105 active:scale-95 sm:text-sm"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>How Gorgeous Am I Today?</span>
                </button>

                {complimentIdx !== null && (
                  <button
                    type="button"
                    onClick={pickCompliment}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E9AD48] px-5 py-3 text-xs font-semibold text-[#E9AD48] transition hover:bg-[#E9AD48]/15 sm:text-sm"
                  >
                    <span>Compliment Me Again!</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl border-2 border-[#E9AD48]/60 bg-[#F8F4E9] p-5 text-[#18283E] shadow-2xl">
              <div className="flex min-h-[290px] flex-col items-center justify-center rounded-2xl bg-[#18283E] p-4 text-center text-[#F8F4E9]">
                {currentSlide.type === 'art' ? (
                  <CharacterArt scene="nick-charming" />
                ) : currentSlide.type === 'photo' && currentSlide.imageUrl ? (
                  <img
                    src={currentSlide.imageUrl}
                    alt={currentSlide.title}
                    referrerPolicy="no-referrer"
                    className="max-h-72 w-full rounded-xl object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center p-6">
                    <span className="mb-2 text-4xl">✨📸✨</span>
                    <p className="font-serif text-xl font-bold text-[#E9AD48]">{currentSlide.title}</p>
                    <p className="mt-2 text-xs text-[#F3E4CA]">
                      Add Tejaswini&apos;s outfit or favourite photos in Chapter 6 or `birthdayConfig.ts` to showcase
                      them in this spotlight frame.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSlideIdx((i) => (i - 1 + carouselItems.length) % carouselItems.length)
                  }
                  aria-label="Previous spotlight frame"
                  className="rounded-full bg-[#243C59] p-2 text-[#F8F4E9] hover:bg-[#F28C28] hover:text-[#18283E]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="text-center">
                  <p className="font-serif text-sm font-bold text-[#243C59]">{currentSlide.title}</p>
                  <p className="font-hand text-lg text-[#A94727]">{currentSlide.caption}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSlideIdx((i) => (i + 1) % carouselItems.length)}
                  aria-label="Next spotlight frame"
                  className="rounded-full bg-[#243C59] p-2 text-[#F8F4E9] hover:bg-[#F28C28] hover:text-[#18283E]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
