import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCw } from 'lucide-react';
import { CharacterArt, SceneName } from '../illustrations/CharacterArt';

interface LessonCardData {
  id: string;
  frontLabel: string;
  title: string;
  scene: SceneName;
  backParagraphs: string[];
}

const LESSONS: LessonCardData[] = [
  {
    id: 'lesson-1',
    frontLabel: 'Lesson No. 001 · Gujarati Language Department',
    title: 'The Khavu to Jamvu Lesson',
    scene: 'gujarati-lesson',
    backParagraphs: [
      'Remember how you corrected my Gujarati?',
      "You taught me that I should say 'jamvu' instead of 'khavu' in the way we discussed.",
      'It might seem like a tiny correction to anyone else, but not to me.',
      'Now, before lunch or dinner, whenever I remember that little lesson, I remember you.',
      "It's funny how someone can become part of your daily routine without even being physically present.",
      'Every time I remember it, I smile.',
      'My personal Gujarati teacher deserves a special award.',
    ],
  },
  {
    id: 'lesson-2',
    frontLabel: 'Lesson No. 002 · Operation: Better Skin',
    title: 'The Skincare Revolution',
    scene: 'skincare-lesson',
    backParagraphs: [
      "Baby, look what you've done.",
      'You introduced your Nick to skincare!',
      "Earlier, I probably wouldn't have paid so much attention to these little things. But now, whenever I do my skincare routine, I remember you telling me to take care of myself.",
      'And yes, I actually follow your instructions.',
      'Every little improvement in my skin makes me remember that my Tejaswini had a role in it.',
      'My skin might be improving, but the credit goes to my personal skincare consultant.',
    ],
  },
  {
    id: 'lesson-3',
    frontLabel: 'Lesson No. 003 · Wake-Up Call Department',
    title: 'The Early Morning Duty Calls',
    scene: 'alarm-lesson',
    backParagraphs: [
      'Remember those mornings when I used to wake you up before your medical duties?',
      'I genuinely loved doing that.',
      "I wasn't doing it to earn appreciation or to remind you that I had done something for you.",
      'I simply liked being a small part of your morning.',
      'Knowing that I could help you start your day, even from a distance, made me happy.',
      'Those little morning calls are some of my favourite memories.',
    ],
  },
  {
    id: 'lesson-4',
    frontLabel: 'Lesson No. 004 · Judy Is Always Right... Sometimes!',
    title: 'The Reality Check Department',
    scene: 'clipboard-lesson',
    backParagraphs: [
      'You have corrected me on so many occasions.',
      'Sometimes I agree immediately. Sometimes I need a little time to process things. And sometimes we end up disagreeing.',
      "But I've genuinely grown through those conversations.",
      'You have taught me to look at things differently, understand my own behaviour and work on myself.',
      "I appreciate that you don't simply tell me what I want to hear.",
      'You give me honest reality checks.',
      'And I hope you know that I never want to lose that part of our connection.',
      'I am still learning, still improving and still trying to become a better version of myself.',
      'Thank you for being honest with me.',
    ],
  },
];

export const Chapter4LittleThings: React.FC = () => {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="chapter-4" className="beige-paper px-4 py-20 text-[#18283E] sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <p className="text-xs font-bold tracking-[0.2em] text-[#315A45] uppercase">
            Chapter 04 · Nick &amp; Judy&apos;s Everyday Life
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-[#243C59] sm:text-4xl md:text-5xl">
            Look What My Judy Has Done To Her Nick.
          </h2>
          <p className="mt-4 text-sm text-[#A94727] sm:text-base">
            Some people enter your life and change your world through grand gestures. You changed mine through the
            smallest everyday things.
          </p>
          <p className="mt-2 font-hand text-xl text-[#315A45]">
            Tap any lesson card below to flip it open ↻
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {LESSONS.map((card) => {
            const isFlipped = !!flippedIds[card.id];
            return (
              <div key={card.id} className="perspective-1200">
                <button
                  type="button"
                  onClick={() => toggleCard(card.id)}
                  aria-pressed={isFlipped}
                  className="w-full text-left focus:outline-none"
                >
                  <div
                    className={`transform-style-3d grid transition-transform duration-700 ${
                      isFlipped ? 'rotate-y-180' : ''
                    }`}
                  >
                    {/* FRONT FACE */}
                    <div className="backface-hidden col-start-1 row-start-1 flex flex-col items-center justify-between rounded-3xl border-2 border-[#D66A32]/30 bg-[#F8F4E9] p-6 text-center shadow-scrapbook sm:p-8">
                      <p className="text-xs font-bold tracking-wider text-[#A94727] uppercase">
                        {card.frontLabel}
                      </p>
                      <div className="my-5 flex justify-center">
                        <CharacterArt scene={card.scene} />
                      </div>
                      <div>
                        <h3 className="font-serif text-2xl font-bold text-[#243C59]">{card.title}</h3>
                        <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D66A32]">
                          <RotateCw className="h-3.5 w-3.5" />
                          <span>Tap to read Nick&apos;s note</span>
                        </p>
                      </div>
                    </div>

                    {/* BACK FACE */}
                    <div className="backface-hidden rotate-y-180 col-start-1 row-start-1 flex flex-col justify-between rounded-3xl border-2 border-[#E9AD48] bg-[#243C59] p-6 text-[#F8F4E9] shadow-scrapbook sm:p-8">
                      <div>
                        <div className="mb-4 flex items-center justify-between border-b border-[#E9D5AD]/20 pb-3">
                          <span className="font-hand text-xl text-[#E9AD48]">{card.title}</span>
                          <RotateCw className="h-4 w-4 text-[#E9D5AD]" />
                        </div>
                        <div className="space-y-2.5 text-sm leading-relaxed text-[#F3E4CA]">
                          {card.backParagraphs.map((para, idx) => (
                            <p key={idx}>{para}</p>
                          ))}
                        </div>
                      </div>
                      <p className="mt-4 text-right text-xs text-[#E9AD48]">Tap to flip back</p>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        <p className="mt-12 text-center font-serif text-xl font-semibold italic text-[#243C59] sm:text-2xl">
          “Four little lessons. A thousand little smiles. One very special teacher.”
        </p>
      </div>
    </section>
  );
};
