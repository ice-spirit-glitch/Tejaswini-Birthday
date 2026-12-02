import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { FastForward, RotateCcw } from 'lucide-react';
import { CharacterArt } from '../illustrations/CharacterArt';
import { FloatingParticles } from '../ui/FloatingParticles';

const LETTER_TEXT = `My Dearest Tejaswini,

I don't know if I have ever properly explained how much your presence means to me.

When I look back at how our connection started, I realise that there were moments when I didn't understand you as deeply as I should have.

There were times when I might have hurt you through my words, my reactions or simply because I failed to understand what you were trying to communicate.

I know that having good intentions doesn't automatically mean that I always get things right.

And I don't want to pretend that I am perfect.

I am learning.

I am learning how to understand you better, how to communicate more thoughtfully, how to respect your emotional space and how to become a better partner.

But one thing has remained constant: I have never wanted to stop understanding you.

I want you to feel comfortable being your real self with me.

I want you to be able to disagree with me without hesitation.

I want you to share your happiness, frustrations, worries, random thoughts and little achievements.

I want our bond to be a place where neither of us needs to pretend.

I know that the environment in which you grew up may have left you with experiences and thoughts that aren't always easy to carry.

I cannot rewrite your past, and I would never pretend that love alone can erase everything.

But I can choose how I treat you today.

I can give you kindness, patience, respect and beautiful memories.

I hope that, as life goes on, we collect so many little moments that whenever you look back, you find reasons to smile.

And baby, please never think that I admire you only because of your achievements.

I admire you on your ordinary days too.

When you're exhausted after duty.

When you're excited about something.

When you're discussing something spiritual.

When you're sending me an outfit picture.

When you're being stubborn.

When you're correcting my Gujarati.

When you're being your adorable, slightly dramatic self.

And even when you don't feel like talking much.

I don't need you to be Judy Hopps every day.

You can simply be Tejaswini.

And I will always appreciate that.

You have helped me grow in ways that I will probably continue discovering.

Thank you for being a part of my everyday life.

Thank you for the lessons, the memories, the care and the affection.

And thank you for letting me be your Nick.

Happy Birthday, my beautiful Judy.

May you always have the courage to chase your dreams, the strength to overcome difficult days, the freedom to remain yourself and enough happiness to make your heart feel light.

With lots of love, tight hugs and endless kisses,

Your Nick. ❤️`;

export const Chapter7NickLetter: React.FC = () => {
  const [charCount, setCharCount] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!hasStarted || showAll) return;
    if (charCount >= LETTER_TEXT.length) {
      setShowAll(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setCharCount((c) => Math.min(LETTER_TEXT.length, c + 4));
    }, 22);

    return () => clearTimeout(timer);
  }, [charCount, hasStarted, showAll]);

  const displayedText = showAll ? LETTER_TEXT : LETTER_TEXT.slice(0, charCount);

  return (
    <section
      id="chapter-7"
      className="relative overflow-hidden bg-[#18283E] px-4 py-20 text-[#F8F4E9] sm:px-6 lg:py-28"
    >
      <FloatingParticles variant="night" count={12} />

      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          onViewportEnter={() => setHasStarted(true)}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-10 text-center"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#E9D5AD] uppercase">
            Chapter 07 · Under the Starry Sky
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-[#F3E4CA] sm:text-4xl md:text-5xl">
            Something I&apos;ve Wanted To Tell You...
          </h2>

          <div className="mx-auto mt-6 flex justify-center">
            <CharacterArt scene="starry-night" />
          </div>
        </motion.div>

        <div className="scrapbook-paper rounded-3xl border-2 border-[#E9AD48]/50 p-6 text-[#18283E] shadow-2xl sm:p-10 md:p-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#243C59]/15 pb-4">
            <span className="font-hand text-2xl font-bold text-[#A94727]">A Letter From Your Nick</span>
            <div className="flex items-center gap-2">
              {!showAll ? (
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#243C59] px-3.5 py-1.5 text-xs font-semibold text-[#F8F4E9] transition hover:bg-[#D66A32]"
                >
                  <FastForward className="h-3.5 w-3.5" />
                  <span>Read Full Letter Now</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setCharCount(0);
                    setShowAll(false);
                    setHasStarted(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#243C59]/30 px-3.5 py-1.5 text-xs font-semibold text-[#243C59] transition hover:bg-[#F3E4CA]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Replay Typewriter</span>
                </button>
              )}
            </div>
          </div>

          <div className="whitespace-pre-line font-sans text-sm leading-relaxed text-[#243C59] sm:text-base sm:leading-loose">
            {displayedText}
            {!showAll && (
              <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-[#D66A32] align-middle" />
            )}
          </div>

          <div className="mt-8 border-t border-[#243C59]/15 pt-6 text-right">
            <p className="font-hand text-2xl font-bold text-[#A94727] sm:text-3xl">
              Forever your partner in this little Zootopia,
              <span className="block">— Nick 🦊</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
