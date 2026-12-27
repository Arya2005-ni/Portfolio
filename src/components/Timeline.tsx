import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GraduationCap,
  MapPin,
  Pause,
  Play,
  Users,
} from 'lucide-react';
import { TIMELINE, type TimelineItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const AUTOPLAY_MS = 5000;

function renderTimelineIcon(type: TimelineItem['type'], className = 'h-4 w-4') {
  switch (type) {
    case 'Startup':
    case 'Internship':
      return <Briefcase className={className} />;
    case 'Education':
      return <GraduationCap className={className} />;
    case 'Community':
      return <Users className={className} />;
  }
}

export function Timeline() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.3 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hovered, setHovered] = useState(false);

  const activeItem = TIMELINE[activeIndex];
  const isAdvancing = autoPlay && inView && !hovered && !prefersReduced;

  useEffect(() => {
    if (!isAdvancing) return;
    const timer = window.setTimeout(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % TIMELINE.length);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isAdvancing]);

  const selectChapter = (nextIndex: number) => {
    if (nextIndex === activeIndex) return;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveIndex(nextIndex);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + TIMELINE.length) % TIMELINE.length);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % TIMELINE.length);
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative border-t border-[#1A1A1A]/10 bg-[#F5F2EB] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Journey"
          title="Experience & Education"
          description="Verified milestones across software entrepreneurship, computer science education, and developer community volunteering."
        />

        {/* Interactive Chapter Selector + Auto-Transitioning 3D Editorial Dossier */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Chapter Index Navigation */}
          <div className="flex flex-col gap-3 lg:col-span-4">
            {/* Live Chapter Counter + Auto-Play Toggle */}
            <div className="mb-1 flex items-center justify-between border-b border-[#1A1A1A]/12 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1A1A1A]/50">
                  Chapter
                </span>
                {!prefersReduced && (
                  <button
                    type="button"
                    onClick={() => setAutoPlay((prev) => !prev)}
                    aria-label={autoPlay ? 'Pause auto transition' : 'Play auto transition'}
                    title={autoPlay ? 'Pause auto transition' : 'Play auto transition'}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#1A1A1A]/20 bg-[#EDE8DE] text-[#1A1A1A] transition-colors hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
                  >
                    {autoPlay ? (
                      <Pause className="h-3 w-3" />
                    ) : (
                      <Play className="h-3 w-3 translate-x-[0.5px]" />
                    )}
                  </button>
                )}
              </div>

              <div className="flex items-baseline gap-1 font-display font-bold tabular-nums text-[#1A1A1A]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeIndex}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.24 }}
                    className="text-2xl"
                  >
                    {String(activeIndex + 1).padStart(2, '0')}
                  </motion.span>
                </AnimatePresence>
                <span className="text-sm text-[#1A1A1A]/40">
                  / {String(TIMELINE.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            {TIMELINE.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => selectChapter(index)}
                  aria-pressed={isActive}
                  initial={prefersReduced ? false : { opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative flex items-start gap-4 overflow-hidden rounded-2xl border p-4 text-left transition-colors duration-200 sm:p-5 ${
                    isActive
                      ? 'border-[#1A1A1A] text-[#F5F2EB]'
                      : 'border-[#1A1A1A]/12 bg-[#EDE8DE] text-[#1A1A1A] hover:border-[#1A1A1A]/50'
                  }`}
                >
                  {/* Smooth sliding charcoal pill background */}
                  {isActive && (
                    <motion.span
                      layoutId="activeChapterBg"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#1A1A1A]"
                    />
                  )}

                  {/* Auto-advance progress line inside active selector button */}
                  {isActive && isAdvancing && (
                    <motion.span
                      key={`progress-${activeIndex}`}
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                      className="absolute bottom-0 left-0 right-0 z-20 h-[2.5px] origin-left bg-[#F5F2EB]/60"
                    />
                  )}

                  <span
                    className={`relative z-10 mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isActive
                        ? 'border-[#F5F2EB]/25 bg-[#F5F2EB]/10 text-[#F5F2EB]'
                        : 'border-[#1A1A1A]/15 bg-[#F5F2EB] text-[#1A1A1A]'
                    }`}
                  >
                    {renderTimelineIcon(item.type)}
                  </span>

                  <div className="relative z-10 min-w-0 flex-1">
                    <span
                      className={`font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${
                        isActive ? 'text-[#F5F2EB]/65' : 'text-[#1A1A1A]/50'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')} &middot; {item.type}
                    </span>
                    <p className="mt-1 truncate font-display text-sm font-bold sm:text-[0.95rem]">
                      {item.organization}
                    </p>
                    <p
                      className={`mt-0.5 truncate text-xs ${
                        isActive ? 'text-[#F5F2EB]/70' : 'text-[#1A1A1A]/60'
                      }`}
                    >
                      {item.title}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right: 3D Perspective Auto-Transitioning Dossier Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ perspective: 1200 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#1A1A1A]/15 bg-[#EDE8DE] p-7 sm:p-9 lg:col-span-8 lg:p-10"
          >
            {/* Top sweeping chapter progress bar */}
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-[#1A1A1A]/10">
              {isAdvancing ? (
                <motion.div
                  key={`top-bar-${activeIndex}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                  className="h-full origin-left bg-[#1A1A1A]"
                />
              ) : (
                <motion.div
                  animate={{
                    scaleX: (activeIndex + 1) / TIMELINE.length,
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full origin-left bg-[#1A1A1A]"
                />
              )}
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.article
                key={activeItem.id}
                custom={direction}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : {
                        opacity: 0,
                        y: 18,
                        rotateY: direction * 9,
                        scale: 0.97,
                        filter: 'blur(3px)',
                      }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                  rotateY: 0,
                  scale: 1,
                  filter: 'blur(0px)',
                }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        y: -14,
                        rotateY: direction * -9,
                        scale: 0.97,
                        filter: 'blur(3px)',
                      }
                }
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex h-full flex-col justify-between"
              >
                {/* Monumental background index numeral */}
                <motion.span
                  aria-hidden="true"
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.85, x: 16 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="text-stroke-subtle pointer-events-none absolute -right-2 -top-6 select-none font-display text-[7rem] font-extrabold leading-none sm:text-[9rem]"
                >
                  {String(activeIndex + 1).padStart(2, '0')}
                </motion.span>

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1A1A1A] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F2EB]">
                      {renderTimelineIcon(activeItem.type, 'h-3.5 w-3.5')}
                      {activeItem.type}
                    </span>
                    <span className="rounded-full border border-[#1A1A1A]/20 bg-[#F5F2EB] px-3 py-1 font-mono text-[11px] font-medium text-[#1A1A1A]/75">
                      {activeItem.period}
                    </span>
                  </div>

                  {/* Masked slide-up title reveal */}
                  <div className="mt-6 overflow-hidden pb-2 -mb-2">
                    <motion.h3
                      initial={prefersReduced ? false : { y: '100%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                      className="max-w-2xl font-display text-2xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-3xl"
                    >
                      {activeItem.title}
                    </motion.h3>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-[#1A1A1A]/75">
                    {activeItem.link ? (
                      <a
                        href={activeItem.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#1A1A1A] underline decoration-[#1A1A1A]/30 underline-offset-4 transition-colors hover:decoration-[#1A1A1A]"
                      >
                        {activeItem.organization}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="font-semibold text-[#1A1A1A]">
                        {activeItem.organization}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-[#1A1A1A]/60">
                      <MapPin className="h-3.5 w-3.5 text-[#1A1A1A]" />
                      {activeItem.location}
                    </span>
                  </div>

                  <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#1A1A1A]/75 sm:text-base">
                    {activeItem.description}
                  </p>

                  {/* Staggered Highlight Cards */}
                  <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeItem.highlights.map((highlight, idx) => (
                      <motion.li
                        key={highlight}
                        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.35,
                          delay: 0.14 + idx * 0.07,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex items-start gap-3 rounded-xl border border-[#1A1A1A]/10 bg-[#F5F2EB] p-4 text-xs leading-relaxed text-[#1A1A1A]/85 sm:text-sm"
                      >
                        <span className="mt-0.5 shrink-0 font-mono text-[10px] font-bold text-[#1A1A1A]/45">
                          0{idx + 1}
                        </span>
                        <span>{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            </AnimatePresence>

            {/* Footer Controls: Dot indicator + Status hint + Prev / Next */}
            <div className="relative z-10 mt-8 flex items-center justify-between border-t border-[#1A1A1A]/12 pt-5">
              <div className="flex items-center gap-2">
                {TIMELINE.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectChapter(idx)}
                    aria-label={`View ${item.organization}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-7 bg-[#1A1A1A]'
                        : 'w-2 bg-[#1A1A1A]/25 hover:bg-[#1A1A1A]/55'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous milestone"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1A1A1A]/20 bg-[#F5F2EB] text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next milestone"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1A1A1A]/20 bg-[#F5F2EB] text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
