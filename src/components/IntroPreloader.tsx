import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * Split architectural shutter transition:
 * Draws a razor-thin center seam line, reveals the AN. monogram, then parts left & right panels.
 */
export function IntroPreloader() {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<'seam' | 'open' | 'done'>(
    prefersReduced ? 'done' : 'seam'
  );

  useEffect(() => {
    if (prefersReduced) {
      setPhase('done');
      return;
    }

    document.body.style.overflow = 'hidden';

    // Part the two charcoal panels right after the center seam & monogram flash
    const openTimer = window.setTimeout(() => {
      setPhase('open');
    }, 680);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      document.body.style.overflow = '';
    }, 1500);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = '';
    };
  }, [prefersReduced]);

  if (phase === 'done') return null;

  const isOpen = phase === 'open';

  return (
    <div
      role="presentation"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] overflow-hidden"
    >
      {/* Left Shutter Panel */}
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: isOpen ? '-100%' : '0%' }}
        transition={{ duration: 0.78, ease: [0.77, 0, 0.175, 1] }}
        className="absolute inset-y-0 left-0 w-1/2 bg-[#1A1A1A]"
      />

      {/* Right Shutter Panel */}
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: isOpen ? '100%' : '0%' }}
        transition={{ duration: 0.78, ease: [0.77, 0, 0.175, 1] }}
        className="absolute inset-y-0 right-0 w-1/2 bg-[#1A1A1A]"
      />

      {/* Center vertical hairline seam drawing top -> bottom before parting */}
      <motion.div
        initial={{ scaleY: 0, opacity: 1 }}
        animate={{
          scaleY: 1,
          opacity: isOpen ? 0 : 0.45,
        }}
        transition={{
          scaleY: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.25 },
        }}
        className="absolute inset-y-0 left-1/2 w-[1px] origin-top -translate-x-1/2 bg-[#F5F2EB]"
      />

      {/* Crisp AN. Monogram Lockup pulsing cleanly in center before shutter parts */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#F5F2EB]/30 bg-[#1A1A1A]">
              <span className="font-display text-4xl font-extrabold tracking-[-0.06em] text-[#F5F2EB]">
                AN<span className="text-[#F5F2EB]/45">.</span>
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
