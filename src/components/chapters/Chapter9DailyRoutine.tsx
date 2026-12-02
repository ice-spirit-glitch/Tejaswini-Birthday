import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CharacterArt } from '../illustrations/CharacterArt';

const ROUTINE_STAGES = [
  {
    id: 'morning',
    time: 'MORNING',
    thought: 'Thinking about my Judy.',
    note: 'Starting the day hoping your morning feels peaceful and smooth.',
  },
  {
    id: 'skincare',
    time: 'SKINCARE',
    thought: "Following Judy's instructions.",
    note: 'Actually listening to my personal skincare consultant without skipping steps!',
  },
  {
    id: 'lunch',
    time: 'LUNCH',
    thought: 'Jamvu, not khavu!',
    note: 'My daily Gujarati reminder popping up right before every meal.',
  },
  {
    id: 'evening',
    time: 'EVENING',
    thought: 'Wondering how her day went.',
    note: 'Smiling the second your name lights up my phone screen.',
  },
  {
    id: 'night',
    time: 'NIGHT',
    thought: 'One last thought about my favourite girl.',
    note: 'Wishing my Judy good rest after another hardworking day.',
  },
];

export const Chapter9DailyRoutine: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section id="chapter-9" className="beige-paper px-4 py-20 text-[#18283E] sm:px-6 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <p className="text-xs font-bold tracking-[0.2em] text-[#315A45] uppercase">
            Chapter 09 · Ordinary Days Made Brighter
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-[#243C59] sm:text-4xl md:text-5xl">
            You&apos;re Not An Addiction.
            <span className="block text-[#D66A32]">You&apos;re An Essential Part Of My Day.</span>
          </h2>
        </motion.div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-3.5 rounded-3xl border border-[#243C59]/15 bg-white/90 p-6 text-sm leading-relaxed text-[#243C59] shadow-scrapbook sm:p-8 sm:text-base lg:col-span-6">
            <p className="font-semibold">I want you to understand something.</p>
            <p>I don&apos;t believe love should mean becoming dependent on someone or losing yourself in them.</p>
            <p>I have my own world, my work, my responsibilities and my little routines.</p>
            <p className="font-medium text-[#A94727]">
              But somehow, you&apos;ve become a beautiful part of those routines.
            </p>
            <p>When my phone rings and I see your name, there&apos;s an immediate smile on my face.</p>
            <p>When something interesting happens, I feel like sharing it with you.</p>
            <p>When I do my skincare, I remember your advice.</p>
            <p>When I eat, I remember your little Gujarati correction.</p>
            <p>When I think about Bhavnagar, I remember how lovingly you take care of me.</p>
            <p>
              And when a day passes without talking to you, it sometimes feels like something lovely was missing from
              that day.
            </p>
            <p>
              I am not asking you to be available every moment. I simply want you to know that your presence makes my
              ordinary days better.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-6">
            <p className="mb-2 font-hand text-xl text-[#315A45]">
              Tap each moment in Nick&apos;s day:
            </p>
            {ROUTINE_STAGES.map((stage, idx) => {
              const isSelected = activeStage === idx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition ${
                    isSelected
                      ? 'border-[#F28C28] bg-[#243C59] text-[#F8F4E9] shadow-lg'
                      : 'border-[#D9D9D5] bg-[#F8F4E9] text-[#18283E] hover:border-[#D66A32]'
                  }`}
                >
                  <div className="shrink-0">
                    <CharacterArt scene="mini-nick" />
                  </div>
                  <div className="flex-1">
                    <span
                      className={`text-[11px] font-bold tracking-widest uppercase ${
                        isSelected ? 'text-[#E9AD48]' : 'text-[#D66A32]'
                      }`}
                    >
                      {stage.time}
                    </span>
                    <h3 className="font-serif text-lg font-bold">“{stage.thought}”</h3>
                    {isSelected && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-1 text-xs leading-relaxed text-[#F3E4CA]"
                      >
                        {stage.note}
                      </motion.p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
