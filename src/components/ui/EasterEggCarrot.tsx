import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

export const EasterEggCarrot: React.FC = () => {
  const [taps, setTaps] = useState(0);
  const [showSecret, setShowSecret] = useState(false);

  const handleTap = () => {
    const next = taps + 1;
    if (next >= 5) {
      setShowSecret(true);
      setTaps(0);
    } else {
      setTaps(next);
    }
  };

  return (
    <>
      <div className="inline-flex flex-col items-center">
        <motion.button
          type="button"
          onClick={handleTap}
          whileTap={{ scale: 0.82, rotate: -14 }}
          whileHover={{ scale: 1.08 }}
          aria-label="Tiny carrot secret"
          title={taps > 0 ? `${5 - taps} more taps...` : 'A curious little carrot'}
          className="group relative inline-flex items-center gap-2 rounded-full border border-[#E9AD48]/30 bg-[#243C59]/60 px-4 py-2 text-xs text-[#E9D5AD] transition hover:border-[#F28C28]"
        >
          <span className="text-base leading-none">🥕</span>
          <span className="font-hand text-base text-[#E9D5AD]/90">
            {taps === 0
              ? 'Judy’s carrot'
              : `Tap ${5 - taps} more time${5 - taps === 1 ? '' : 's'}...`}
          </span>
        </motion.button>
      </div>

      <AnimatePresence>
        {showSecret && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSecret(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#18283E]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.85, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl border-2 border-[#E9AD48] bg-[#F8F4E9] p-7 text-center text-[#18283E] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setShowSecret(false)}
                aria-label="Close secret note"
                className="absolute right-4 top-4 rounded-full bg-[#243C59]/10 p-1.5 text-[#243C59] hover:bg-[#F28C28] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-3 text-4xl">🥕🦊🐰</div>
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#D66A32]">
                Secret Zootopia File Unlocked
              </p>
              <p className="font-serif text-lg leading-relaxed text-[#243C59]">
                “Psst... Judy, Nick has a little confession.
              </p>
              <p className="mt-3 font-serif text-xl font-semibold leading-relaxed text-[#A94727]">
                No matter how many carrots exist in Zootopia, you&apos;re still his favourite thing. ❤️”
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
