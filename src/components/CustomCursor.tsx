import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowDown, ArrowUp } from 'lucide-react';

type CursorVariant = 'default' | 'pointer' | 'label' | 'text';
type ScrollDirection = 'down' | 'up' | null;

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [scrollDir, setScrollDir] = useState<ScrollDirection>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Instant crisp center dot
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45, mass: 0.35 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45, mass: 0.35 });

  // Smooth trailing outer ring / scroll capsule
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.6 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.6 });

  const lastScrollY = useRef(0);
  const scrollTimer = useRef<number | null>(null);

  // Enable only on fine-pointer (mouse/trackpad) desktop devices
  useEffect(() => {
    if (prefersReduced) {
      setEnabled(false);
      return;
    }

    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const update = () => setEnabled(mq.matches);
    update();

    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [prefersReduced]);

  // Toggle native cursor suppression only while custom cursor is active
  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-custom-cursor');
      return;
    }
    document.body.classList.add('has-custom-cursor');
    return () => {
      document.body.classList.remove('has-custom-cursor');
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    lastScrollY.current = window.scrollY;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setVariant('default');
        setCursorLabel(null);
        return;
      }

      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        setVariant('text');
        setCursorLabel(null);
        return;
      }

      const labeledEl = target.closest<HTMLElement>('[data-cursor]');
      if (labeledEl?.dataset.cursor) {
        setVariant('label');
        setCursorLabel(labeledEl.dataset.cursor);
        return;
      }

      if (target.closest('a, button, [role="tab"], [role="button"], label')) {
        setVariant('pointer');
        setCursorLabel(null);
        return;
      }

      setVariant('default');
      setCursorLabel(null);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    const triggerScrollState = (dir: ScrollDirection) => {
      if (!dir) return;
      setScrollDir(dir);
      if (scrollTimer.current !== null) {
        window.clearTimeout(scrollTimer.current);
      }
      scrollTimer.current = window.setTimeout(() => {
        setScrollDir(null);
      }, 280);
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;
      if (Math.abs(delta) > 2) {
        triggerScrollState(delta > 0 ? 'down' : 'up');
      }
      lastScrollY.current = currentY;
    };

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > 1) {
        triggerScrollState(e.deltaY > 0 ? 'down' : 'up');
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleWheel);
      if (scrollTimer.current !== null) {
        window.clearTimeout(scrollTimer.current);
      }
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled) return null;

  const isScrolling = scrollDir !== null && variant !== 'text';
  const showDot = visible && variant !== 'text' && variant !== 'label' && !isScrolling;

  // Dynamic ring geometry based on state
  const ringWidth = isScrolling
    ? 44
    : variant === 'label'
    ? 64
    : variant === 'pointer'
    ? 48
    : 32;

  const ringHeight = isScrolling
    ? 68
    : variant === 'label'
    ? 64
    : variant === 'pointer'
    ? 48
    : 32;

  const ringRadius = isScrolling ? 9999 : 9999;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] mix-blend-difference"
    >
      {/* Trailing Outer Ring / Scroll Indicator Capsule / View Pill */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringWidth,
          height: ringHeight,
          borderRadius: ringRadius,
          opacity: visible && variant !== 'text' ? 1 : 0,
          scale: pressed ? 0.88 : 1,
          backgroundColor:
            variant === 'label'
              ? '#F5F2EB'
              : isScrolling
              ? 'rgba(245, 242, 235, 0.14)'
              : variant === 'pointer'
              ? 'rgba(245, 242, 235, 0.16)'
              : 'rgba(245, 242, 235, 0)',
          borderWidth: variant === 'label' ? 0 : 1.5,
        }}
        transition={{
          type: 'spring',
          stiffness: 380,
          damping: 26,
          mass: 0.5,
        }}
        className="absolute left-0 top-0 flex items-center justify-center border border-[#F5F2EB]"
      >
        <AnimatePresence mode="wait">
          {isScrolling && (
            <motion.div
              key={`scroll-${scrollDir}`}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.14 }}
              className="flex flex-col items-center justify-center gap-0.5 text-[#F5F2EB]"
            >
              {scrollDir === 'up' ? (
                <>
                  <ArrowUp className="h-3.5 w-3.5 stroke-[2.2]" />
                  <span className="font-mono text-[7px] font-bold tracking-[0.14em]">
                    UP
                  </span>
                </>
              ) : (
                <>
                  <span className="font-mono text-[7px] font-bold tracking-[0.1em]">
                    DOWN
                  </span>
                  <ArrowDown className="h-3.5 w-3.5 stroke-[2.2]" />
                </>
              )}
            </motion.div>
          )}

          {!isScrolling && variant === 'label' && cursorLabel && (
            <motion.span
              key={`label-${cursorLabel}`}
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.75 }}
              transition={{ duration: 0.14 }}
              className="font-display text-[10px] font-bold uppercase tracking-[0.14em] text-[#1A1A1A]"
            >
              {cursorLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Crisp Center Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: showDot ? (pressed ? 1.5 : variant === 'pointer' ? 0.65 : 1) : 0,
          opacity: showDot ? 1 : 0,
        }}
        transition={{ duration: 0.15 }}
        className="absolute left-0 top-0 h-2 w-2 rounded-full bg-[#F5F2EB]"
      />
    </div>
  );
}
