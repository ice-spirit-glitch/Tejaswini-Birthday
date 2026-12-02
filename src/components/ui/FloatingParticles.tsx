import React, { useMemo } from 'react';
import { motion } from 'motion/react';

interface FloatingParticlesProps {
  variant?: 'night' | 'romantic' | 'carrots';
  count?: number;
}

export const FloatingParticles: React.FC<FloatingParticlesProps> = ({
  variant = 'night',
  count = 14,
}) => {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: `${(i * 7.3 + 5) % 94}%`,
        top: `${(i * 11.7 + 8) % 88}%`,
        delay: (i % 5) * 0.7,
        duration: 4.5 + (i % 4) * 1.3,
        size: 10 + (i % 3) * 4,
        type: i % 3 === 0 ? 'carrot' : i % 3 === 1 ? 'heart' : 'star',
      })),
    [count]
  );

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute opacity-60"
          style={{ left: p.left, top: p.top }}
          animate={{
            y: [-10, 12, -10],
            opacity: [0.3, 0.75, 0.3],
            rotate: p.type === 'carrot' ? [-8, 10, -8] : [0, 6, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {p.type === 'carrot' && (variant === 'night' || variant === 'carrots') ? (
            <svg width={p.size + 4} height={p.size + 4} viewBox="0 0 24 24" fill="none">
              <path d="M12 5C10 2 8 2 8 4C8 5 10 6 12 6Z" fill="#467E61" />
              <path d="M9 7H15L12.6 20C12.4 21 11.6 21 11.4 20L9 7Z" fill="#F28C28" />
            </svg>
          ) : p.type === 'heart' ? (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="#E8A6A6">
              <path d="M12 21s-7.5-4.8-9.5-9C.9 8.7 3 5 6.8 5c2 0 3.7 1 5.2 2.7C13.5 6 15.2 5 17.2 5 21 5 23.1 8.7 21.5 12c-2 4.2-9.5 9-9.5 9z" />
            </svg>
          ) : (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="#E9AD48">
              <path d="M12 2l2.2 6.5L21 9l-5.2 4 2 6.5L12 15.6 6.2 19.5l2-6.5L3 9l6.8-.5L12 2z" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
};
