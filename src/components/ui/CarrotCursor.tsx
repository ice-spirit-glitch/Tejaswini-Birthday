import React, { useEffect, useState } from 'react';

export const CarrotCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add('custom-carrot-active');

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    const handleDown = () => setClicked(true);
    const handleUp = () => setClicked(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      document.body.classList.remove('custom-carrot-active');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] transition-transform duration-75 ease-out"
      style={{
        transform: `translate3d(${pos.x - 6}px, ${pos.y - 4}px, 0) scale(${clicked ? 0.85 : 1}) rotate(-28deg)`,
      }}
    >
      <svg width="28" height="28" viewBox="0 0 36 36" fill="none" className="drop-shadow-md">
        <path d="M18 9C16 4 12 3 11 5C10 7 14 9 17 10Z" fill="#315A45" />
        <path d="M18 9C18 3 21 2 22 4C23 6 20 9 18 10Z" fill="#467E61" />
        <path
          d="M12 12C12 9.5 24 9.5 24 12L19.5 31C19 32.8 17 32.8 16.5 31L12 12Z"
          fill="#F28C28"
          stroke="#18283E"
          strokeWidth="1.4"
        />
        <path d="M14.5 16H18.5M15.5 21H19.5" stroke="#A94727" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </div>
  );
};
