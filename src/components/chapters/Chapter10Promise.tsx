import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Wind, Heart } from 'lucide-react';
import { CharacterArt } from '../illustrations/CharacterArt';

const PILLARS = [
  {
    id: 'trust',
    title: 'TRUST',
    icon: Shield,
    text: 'Let’s make honesty and understanding the foundation of our little world.',
    extra: 'Even when we see things differently, knowing we can talk openly means everything.',
  },
  {
    id: 'freedom',
    title: 'FREEDOM',
    icon: Wind,
    text: 'Let’s allow each other to grow, explore, disagree and remain ourselves.',
    extra: 'You never have to shrink your voice or personality to fit beside me.',
  },
  {
    id: 'affection',
    title: 'AFFECTION',
    icon: Heart,
    text: 'Let’s never forget the little hugs, silly jokes, compliments and everyday love.',
    extra: 'Always room for skincare reminders, Gujarati lessons, and extra hugs.',
  },
];

export const Chapter10Promise: React.FC = () => {
  const [selectedPillar, setSelectedPillar] = useState<string>('trust');

  return (
    <section id="chapter-10" className="scrapbook-paper px-4 py-20 text-[#18283E] sm:px-6 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center"
        >
          <p className="text-xs font-bold tracking-[0.2em] text-[#243C59] uppercase">
            Chapter 10 · The Nick &amp; Judy Promise
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-[#243C59] sm:text-4xl md:text-5xl">
            Let&apos;s Build Our Own Little Zootopia.
          </h2>

          <div className="mx-auto mt-8 flex justify-center">
            <CharacterArt scene="skyline-walk" />
          </div>
        </motion.div>

        <div className="mx-auto mt-10 max-w-3xl space-y-4 rounded-3xl border border-[#243C59]/15 bg-white/90 p-6 text-sm leading-relaxed text-[#243C59] shadow-scrapbook sm:p-9 sm:text-base">
          <p>I know neither of us is perfect.</p>
          <p>
            Sometimes I may misunderstand you. Sometimes we may disagree. Sometimes life may get busy, and sometimes we
            might need a little space.
          </p>
          <p className="font-semibold text-[#A94727]">
            But I want us to keep learning how to understand one another.
          </p>
          <p>
            I want to be someone with whom you can be yourself. Someone who appreciates your independence but also
            reminds you that you deserve care. Someone who celebrates your achievements without making you feel that you
            must always achieve something to be appreciated. Someone who can laugh with you, learn from you, disagree
            with you respectfully and hold you close when you need comfort.
          </p>
          <p className="font-serif text-lg font-bold text-[#243C59]">
            I don&apos;t want to change my Judy. I want to keep discovering her.
          </p>
          <p>And I hope I can continue becoming someone with whom she feels happy, respected and comfortable.</p>
          <p>
            Just like Nick and Judy, I want us to remember that being different doesn&apos;t mean being distant. We can
            be two different individuals and still create something beautiful together.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            const active = selectedPillar === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedPillar(pillar.id)}
                className={`rounded-3xl border-2 p-6 text-left transition ${
                  active
                    ? 'border-[#F28C28] bg-[#243C59] text-[#F8F4E9] shadow-xl'
                    : 'border-[#D9D9D5] bg-[#F8F4E9] text-[#18283E] hover:border-[#D66A32]'
                }`}
              >
                <div
                  className={`mb-3 inline-flex rounded-2xl p-3 ${
                    active ? 'bg-[#F28C28] text-[#18283E]' : 'bg-[#F3E4CA] text-[#A94727]'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-xl font-bold tracking-wide">{pillar.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${active ? 'text-[#F3E4CA]' : 'text-[#243C59]'}`}>
                  {pillar.text}
                </p>
                {active && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-3 border-t border-[#E9D5AD]/20 pt-2 font-hand text-lg text-[#E9AD48]"
                  >
                    {pillar.extra}
                  </motion.p>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
