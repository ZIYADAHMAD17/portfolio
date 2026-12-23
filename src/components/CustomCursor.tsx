import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [pressed, setPressed] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 420, mass: 0.45 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        setLabel(cursorEl.getAttribute('data-cursor'));
      } else if (target?.closest('a, button, [role="button"]')) {
        setLabel('•');
      } else {
        setLabel(null);
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  const isExpanded = Boolean(label && label !== '•');
  const isInteractive = label === '•';

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block" aria-hidden="true">
      {/* Crisp center dot */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isExpanded ? 0 : pressed ? 0.65 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-[#FF5A1F]"
      />

      {/* Following ring / contextual pill */}
      <motion.div
        style={{ x: smoothX, y: smoothY }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isExpanded ? 74 : isInteractive ? 42 : 28,
          height: isExpanded ? 28 : isInteractive ? 42 : 28,
          scale: pressed ? 0.9 : 1,
          backgroundColor: isExpanded ? '#FF5A1F' : 'rgba(255, 90, 31, 0)',
          borderColor: isExpanded
            ? '#FF5A1F'
            : isInteractive
            ? 'rgba(255, 90, 31, 0.8)'
            : 'rgba(245, 243, 238, 0.35)',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border"
      >
        {isExpanded && (
          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#101010] uppercase">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
}

