import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Stethoscope, Sparkles, Sun, Camera, HeartHandshake, MessageCircleHeart } from 'lucide-react';

const TRAITS = [
  {
    id: 'dedication',
    title: 'Your Dedication',
    icon: Stethoscope,
    accent: '#243C59',
    tag: 'Medical Spirit',
    paragraphs: [
      'I admire how dedicated you are to your profession.',
      "Even when you're tired, even when your schedule is hectic, you continue showing up and fulfilling your responsibilities.",
      'I know you take your work seriously, and I respect that deeply.',
      'But please remember that the person who takes care of everyone else deserves to be taken care of too.',
    ],
  },
  {
    id: 'awareness',
    title: 'Your Self-Awareness',
    icon: Sparkles,
    accent: '#D66A32',
    tag: 'Emotional Depth',
    paragraphs: [
      'One of my favourite things about you is your ability to reflect on yourself.',
      "You know your opinions, you understand your emotions and you aren't afraid to communicate when something doesn't feel right.",
      "I may not always immediately understand what you're trying to convey, but I genuinely want to.",
      'I love that we can learn from each other.',
    ],
  },
  {
    id: 'spiritual',
    title: 'Your Spiritual Side',
    icon: Sun,
    accent: '#315A45',
    tag: 'Peaceful Grace',
    paragraphs: [
      'I love seeing your spiritual side.',
      'There is something beautiful about the way you connect with your beliefs and find meaning in things beyond everyday responsibilities.',
      'I hope you always retain that peaceful, thoughtful side of yourself.',
    ],
  },
  {
    id: 'outfits',
    title: 'Your Outfit Photos',
    icon: Camera,
    accent: '#A94727',
    tag: 'Style File',
    paragraphs: [
      'Can we talk about how much I love receiving your outfit pictures?',
      'I genuinely enjoy seeing you dress up, choose your outfits and share those little moments with me.',
      "Sometimes I don't even know what to compliment first.",
      'The outfit? The styling? The confidence? Or the girl wearing it?',
      'Keep sending those pictures, baby. Your personal admirer is always available.',
    ],
  },
  {
    id: 'caring',
    title: 'Your Caring Nature',
    icon: HeartHandshake,
    accent: '#D66A32',
    tag: 'Bhavnagar Memories',
    paragraphs: [
      'One thing that stays with me is the way you take care of me whenever I come to Bhavnagar.',
      "The little things you do, the attention you give and the way you make sure I'm comfortable...",
      'Those moments make me fall for you all over again.',
      "You don't need to do anything extraordinary.",
      'Your little gestures already mean so much to me.',
    ],
  },
  {
    id: 'honesty',
    title: 'Your Honesty',
    icon: MessageCircleHeart,
    accent: '#243C59',
    tag: 'Real Conversations',
    paragraphs: [
      "I love that you don't always agree with me.",
      'You challenge my thoughts, correct me and tell me when I am being unreasonable.',
      'Sometimes we disagree, but I would rather have your honest opinion than a version of you that simply agrees with everything I say.',
      'Please never lose that honesty.',
    ],
  },
];

export const Chapter5ThingsINotice: React.FC = () => {
  const [highlighted, setHighlighted] = useState<string>('dedication');

  return (
    <section id="chapter-5" className="scrapbook-paper px-4 py-20 text-[#18283E] sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <p className="text-xs font-bold tracking-[0.2em] text-[#D66A32] uppercase">
            Chapter 05 · Romantic Scrapbook
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-[#243C59] sm:text-4xl md:text-5xl">
            Things About You That Make Me Fall For You Again.
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TRAITS.map((trait, index) => {
            const Icon = trait.icon;
            const isSelected = highlighted === trait.id;
            return (
              <motion.article
                key={trait.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.06 }}
                onClick={() => setHighlighted(trait.id)}
                className={`cursor-pointer rounded-3xl border-2 bg-white/90 p-6 shadow-scrapbook transition duration-300 hover:-translate-y-1 ${
                  isSelected ? 'border-[#F28C28] ring-2 ring-[#E9AD48]/40' : 'border-[#D9D9D5]'
                }`}
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-2xl text-white"
                    style={{ backgroundColor: trait.accent }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-hand text-lg font-semibold text-[#A94727]">{trait.tag}</span>
                </div>

                <h3 className="mb-3 font-serif text-xl font-bold text-[#243C59]">{trait.title}</h3>
                <div className="space-y-2.5 text-sm leading-relaxed text-[#243C59]/90">
                  {trait.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
