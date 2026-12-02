import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';
import { CharacterArt } from '../illustrations/CharacterArt';

export const Chapter2MyJudy: React.FC = () => {
  const [saluted, setSaluted] = useState(false);

  const handleSalute = () => {
    setSaluted(true);
    window.setTimeout(() => setSaluted(false), 2600);
  };

  return (
    <section
      id="chapter-2"
      className="scrapbook-paper relative px-4 py-20 text-[#18283E] sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <p className="text-xs font-bold tracking-[0.2em] text-[#315A45] uppercase">
            Chapter 02 · Zootopia Medical &amp; Police HQ
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-balance font-serif text-3xl font-bold leading-tight text-[#243C59] sm:text-4xl md:text-5xl">
            Not Every Hero Wears a Cape.
            <span className="block text-[#D66A32]">Mine Wears a Stethoscope.</span>
          </h2>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center lg:col-span-5"
          >
            <CharacterArt scene="police-salute" isActive={saluted} />

            <button
              type="button"
              onClick={handleSalute}
              className="mt-6 flex items-center gap-2.5 rounded-2xl border-2 border-[#E9AD48] bg-[#243C59] px-5 py-3.5 text-left text-xs font-bold tracking-wide text-[#F8F4E9] shadow-lg transition hover:scale-[1.03] hover:bg-[#18283E] active:scale-95 sm:text-sm"
            >
              <ShieldCheck className="h-6 w-6 shrink-0 text-[#E9AD48]" />
              <span>TEJASWINI — OFFICIALLY THE COOLEST JUDY IN MY ZOOTOPIA</span>
            </button>

            <p className="mt-2 font-hand text-lg text-[#315A45]">
              {saluted
                ? 'Officer Tejaswini reporting for brilliance! 🫡🐰'
                : 'Tap the badge for an official Judy salute!'}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-[#243C59]/15 bg-white/85 p-6 shadow-scrapbook sm:p-9 lg:col-span-7"
          >
            <div className="space-y-4 text-sm leading-relaxed text-[#243C59] sm:text-base">
              <p className="font-serif text-lg font-semibold text-[#A94727]">
                Do you know what I admire most about you?
              </p>
              <p>
                It&apos;s not just how beautiful you look, how intelligent you are or how wonderfully you carry
                yourself.
              </p>
              <p className="font-semibold">It&apos;s the person you are.</p>
              <p>
                You are strong-headed, outspoken and independent. You don&apos;t hesitate to express your opinions,
                stand up for yourself or correct someone when you feel something isn&apos;t right.
              </p>
              <p>You have your own thoughts, your own ambitions and your own way of looking at the world.</p>
              <p className="font-medium text-[#D66A32]">And honestly? I love that about you.</p>
              <p>
                You have that Judy Hopps spirit. You are ambitious, determined and deeply committed to what you do.
                Just like Judy dominates her world of police work, you make your own mark in the medical world.
              </p>
              <p>
                I see how seriously you take your responsibilities. I see how dedicated you are to your duties. I see
                how much effort you put into becoming better at what you do.
              </p>
              <p>And I want you to know that I am incredibly proud of you.</p>
              <p>Not only when you achieve something. Not only when you outperform others.</p>
              <p>I am proud of you even on the ordinary days when nobody notices how hard you&apos;ve worked.</p>
              <p className="rounded-xl bg-[#F3E4CA] px-4 py-3 font-serif font-semibold text-[#18283E]">
                You don&apos;t have to prove anything to me, baby. I already admire the person you are.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
