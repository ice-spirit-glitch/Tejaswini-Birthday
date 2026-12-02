import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ConfettiBurstProps {
  active: boolean;
  theme?: 'birthday' | 'gold' | 'hearts';
}

const COLORS_BIRTHDAY = ['#F28C28', '#E9AD48', '#E8A6A6', '#F8F4E9', '#D66A32', '#315A45'];
const COLORS_GOLD = ['#E9AD48', '#E9D5AD', '#F28C28', '#F8F4E9'];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ active, theme = 'birthday' }) => {
  const pieces = useMemo(() => {
    const palette = theme === 'gold' ? COLORS_GOLD : COLORS_BIRTHDAY;
    return Array.from({ length: 48 }).map((_, i) => ({
      id: i,
      x: (i * 19 + 7) % 100,
      delay: (i % 10) * 0.05,
      duration: 2.3 + (i % 5) * 0.35,
      rotate: (i * 47) % 360,
      drift: ((i % 7) - 3) * 32,
      color: palette[i % palette.length],
      isCircle: i % 4 === 0,
    }));
  }, [theme]);

  return (
    <AnimatePresence>
      {active && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
        >
          {pieces.map((p) => (
            <motion.div
              key={p.id}
              initial={{ y: -20, x: `${p.x}vw`, opacity: 1, rotate: 0, scale: 0.9 }}
              animate={{
                y: '105vh',
                x: `calc(${p.x}vw + ${p.drift}px)`,
                opacity: [1, 1, 0],
                rotate: p.rotate + 360,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: 'easeOut',
              }}
              className="absolute top-0"
              style={{
                width: theme === 'hearts' ? 14 : p.isCircle ? 9 : 10,
                height: theme === 'hearts' ? 14 : p.isCircle ? 9 : 15,
                backgroundColor: theme === 'hearts' ? 'transparent' : p.color,
                borderRadius: p.isCircle ? '9999px' : '2px',
              }}
            >
              {theme === 'hearts' && <span className="text-sm leading-none">❤️</span>}
            </motion.div>
          ))}
        </div>
      )}
    </AnimatePresence>
  );
};
