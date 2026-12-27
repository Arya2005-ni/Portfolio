import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, Clock, Download, Mail, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { FiArrowUpRight } from 'react-icons/fi';
import { HERO_STATS, PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolio';
import { ScrambleText } from './ScrambleText';

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [display, setDisplay] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    let frameId = 0;
    const duration = 1000;
    const start = performance.now() + 950;

    const tick = (now: number) => {
      if (now < start) {
        frameId = requestAnimationFrame(tick);
        return;
      }
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, prefersReduced]);

  return (
    <span className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

function LiveKolhapurClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const format = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setTime(formatted.toUpperCase());
      } catch {
        setTime('IST');
      }
    };
    format();
    const id = window.setInterval(format, 30000);
    return () => window.clearInterval(id);
  }, []);

  if (!time) return null;

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wider text-[#1A1A1A]/55">
      <Clock className="h-3 w-3" />
      {time} IST
    </span>
  );
}

function renderSocialIcon(id: 'github' | 'linkedin' | 'email' | 'recursa') {
  switch (id) {
    case 'github':
      return <FaGithub className="h-[17px] w-[17px]" />;
    case 'linkedin':
      return <FaLinkedinIn className="h-[16px] w-[16px]" />;
    case 'email':
      return <Mail className="h-[16px] w-[16px]" />;
    case 'recursa':
      return (
        <span className="inline-flex items-center font-display text-xs font-bold tracking-tight">
          R<FiArrowUpRight className="-mr-0.5 h-3 w-3" />
        </span>
      );
  }
}

function RotatingStampSeal({ reduced }: { reduced: boolean }) {
  return (
    <div className="relative flex h-[84px] w-[84px] items-center justify-center rounded-full border-2 border-[#1A1A1A] bg-[#F5F2EB] text-[#1A1A1A] shadow-editorial xl:h-[92px] xl:w-[92px]">
      <svg
        viewBox="0 0 100 100"
        className={`h-full w-full ${reduced ? '' : 'animate-spin'}`}
        style={reduced ? undefined : { animationDuration: '18s' }}
        aria-hidden="true"
      >
        <defs>
          <path
            id="stampCirclePath"
            d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
          />
        </defs>
        <text
          fill="#1A1A1A"
          fontSize="8.8"
          fontWeight="700"
          letterSpacing="3.1"
          className="font-display uppercase"
        >
          <textPath href="#stampCirclePath" startOffset="0%">
            RECURSA • CO-FOUNDER •
          </textPath>
        </text>
      </svg>
      <div className="absolute flex h-9 w-9 items-center justify-center rounded-full bg-[#1A1A1A] text-[#F5F2EB]">
        <FiArrowUpRight className="h-4 w-4" />
      </div>
    </div>
  );
}

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  // Mouse-reactive micro-parallax inside hero
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothX = useSpring(rawMouseX, { stiffness: 120, damping: 20, mass: 0.5 });
  const smoothY = useSpring(rawMouseY, { stiffness: 120, damping: 20, mass: 0.5 });

  const cardParallaxX = useTransform(smoothX, [-1, 1], prefersReduced ? [0, 0] : [-6, 6]);
  const cardParallaxY = useTransform(smoothY, [-1, 1], prefersReduced ? [0, 0] : [-6, 6]);
  const backplateX = useTransform(smoothX, [-1, 1], prefersReduced ? [0, 0] : [10, -10]);
  const backplateY = useTransform(smoothY, [-1, 1], prefersReduced ? [0, 0] : [10, -10]);
  const sealParallaxX = useTransform(smoothX, [-1, 1], prefersReduced ? [0, 0] : [-10, 10]);
  const sealParallaxY = useTransform(smoothY, [-1, 1], prefersReduced ? [0, 0] : [-10, 10]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReduced || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    rawMouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    rawMouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handleMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const watermarkX = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -110]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, prefersReduced ? 1 : 1.06]);
  const orbitScrollRotate = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 90]);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.rotatingRoles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const d = prefersReduced ? 0 : 0.72;

  return (
    <section
      ref={heroRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-x-clip bg-[#F5F2EB] lg:flex lg:min-h-[calc(100vh-76px)] lg:items-stretch"
    >
      {/* Subtle architectural drafting grid backdrop */}
      <div aria-hidden="true" className="hero-drafting-grid pointer-events-none absolute inset-0" />

      {/* Subtle kinetic background outlined wordmark kept faint so foreground reads cleanly */}
      <motion.div
        aria-hidden="true"
        style={{ x: watermarkX }}
        className="text-stroke-subtle pointer-events-none absolute bottom-10 left-0 z-0 hidden select-none whitespace-nowrap font-display text-[9vw] font-extrabold uppercase leading-none tracking-[-0.04em] lg:block"
      >
        DEVELOPER
      </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-stretch px-5 sm:px-8 lg:px-10">
        <div className="grid w-full grid-cols-1 items-center gap-10 py-8 sm:py-10 lg:grid-cols-12 lg:items-stretch lg:gap-0 lg:py-0">
          {/* LEFT COLUMN — Exact 7/12 grid track */}
          <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-7 lg:py-10 lg:pr-12 xl:pr-16">
            {/* Live status pill + real-time IST clock */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: d, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1A1A1A]/20 bg-[#EDE8DE] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A1A1A]">
                <span className="relative flex h-2 w-2">
                  {!prefersReduced && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1A1A1A] opacity-55" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1A1A1A]" />
                </span>
                Available for Work
              </span>
              <LiveKolhapurClock />
            </motion.div>

            {/* Intro kicker */}
            <div className="overflow-hidden pb-1">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, delay: d + 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-xs font-semibold uppercase tracking-[0.26em] text-[#1A1A1A]/55 sm:text-sm"
              >
                Hello, I am
              </motion.p>
            </div>

            {/* Monumental two-line display lockup — unified stroke-outline hover fill + full clearance */}
            <div className="overflow-hidden pb-3 -mb-3 pt-2">
              <motion.h1
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.65, delay: d + 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="group cursor-default font-display text-[2.25rem] font-extrabold leading-[1.18] tracking-[-0.03em] text-[#1A1A1A] sm:text-[3.2rem] lg:text-[3.35rem] xl:text-[3.9rem]"
              >
                <span className="text-stroke-charcoal block pb-1">Arya Sanjay</span>
                <span className="text-stroke-charcoal block pb-1">
                  Nigavekar<span className="text-[#1A1A1A]">.</span>
                </span>
              </motion.h1>
            </div>

            {/* Cybersecurity-inspired character-scramble rotating role */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: d + 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 inline-flex w-fit max-w-full items-center gap-2.5 rounded-lg border border-[#1A1A1A]/15 bg-[#EDE8DE] px-4 py-2.5"
            >
              <span className="shrink-0 font-mono text-xs font-bold text-[#1A1A1A]/45">&gt;_</span>
              <ScrambleText
                text={PERSONAL_INFO.rotatingRoles[roleIndex]}
                className="truncate font-mono text-sm font-bold tracking-tight text-[#1A1A1A] sm:text-[0.98rem]"
              />
              {!prefersReduced && (
                <span
                  aria-hidden="true"
                  className="inline-block h-4 w-[2px] shrink-0 animate-pulse bg-[#1A1A1A]"
                />
              )}
            </motion.div>

            {/* Concise Description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: d + 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-lg text-sm leading-relaxed text-[#1A1A1A]/75 sm:text-[0.96rem]"
            >
              {PERSONAL_INFO.heroDescription}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: d + 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-wrap items-center gap-3.5"
            >
              <motion.a
                href="#contact"
                whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#1A1A1A] bg-[#1A1A1A] px-7 text-sm font-semibold text-[#F5F2EB] transition-colors duration-200 hover:bg-[#F5F2EB] hover:text-[#1A1A1A] sm:px-8"
              >
                <span>Hire Me</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </motion.a>
              <motion.a
                href={PERSONAL_INFO.cvUrl}
                download={PERSONAL_INFO.cvFileName}
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#1A1A1A]/30 bg-transparent px-6 text-sm font-semibold text-[#1A1A1A] transition-colors duration-200 hover:border-[#1A1A1A] hover:bg-[#EDE8DE] sm:px-7"
              >
                <Download className="h-4 w-4" />
                Download CV
              </motion.a>
            </motion.div>

            {/* Properly Aligned Footer Bar: Socials Left | Equal-Width Stats Right */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: d + 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mt-7 flex w-full max-w-lg flex-col gap-5 border-t border-[#1A1A1A]/15 pt-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map((social, idx) => (
                  <motion.a
                    key={social.id}
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    title={social.label}
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: d + 0.52 + idx * 0.05 }}
                    whileHover={prefersReduced ? undefined : { y: -3, scale: 1.07 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1A1A1A]/20 bg-[#F5F2EB] text-[#1A1A1A] transition-colors duration-200 hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
                  >
                    {renderSocialIcon(social.id)}
                  </motion.a>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-6 sm:gap-5">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label} className="flex flex-col">
                    <span className="font-display text-xl font-extrabold leading-none text-[#1A1A1A] sm:text-2xl">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </span>
                    <span className="mt-1.5 text-[10px] font-medium uppercase tracking-wider text-[#1A1A1A]/55">
                      {stat.label
                        .replace('Featured ', '')
                        .replace('Core ', '')
                        .replace('Technologies Used', 'Tools')}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN — UNIFIED WARM CREAM CANVAS WITH ANIMATED CIRCULAR PORTRAIT */}
          <div className="relative order-1 flex items-center justify-center lg:order-2 lg:col-span-5 lg:py-12">
            {/* Subtle top-right coordinates aligned cleanly on the cream canvas */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-6 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/40 lg:block"
            >
              16.7050° N, 74.2433° E
            </div>

            {/* Circular Editorial Portrait Frame with Animated Orbit Rings */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: d + 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex w-full max-w-[330px] flex-col items-center px-4 py-6 sm:max-w-[370px] lg:max-w-[380px] lg:p-0 xl:max-w-[410px]"
            >
              <motion.div
                style={{ x: cardParallaxX, y: cardParallaxY }}
                className="relative w-full max-w-[260px] sm:max-w-[295px] lg:max-w-[325px] xl:max-w-[355px]"
              >
                {/* Rotating venture seal anchored cleanly on the upper-left rim of the circle */}
                <motion.div
                  style={{ x: sealParallaxX, y: sealParallaxY }}
                  className="absolute -left-5 -top-3 z-30 hidden sm:block lg:-left-8 lg:top-0"
                >
                  <motion.a
                    href="#recursa"
                    data-cursor="OPEN"
                    aria-label="Co-Founder at Recursa Technologies"
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.55, rotate: -25 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.65, delay: d + 0.4, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={prefersReduced ? undefined : { scale: 1.08 }}
                    className="block"
                  >
                    <RotatingStampSeal reduced={Boolean(prefersReduced)} />
                  </motion.a>
                </motion.div>

                {/* Gentle breathing tonal halo pulse behind circle */}
                {!prefersReduced && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ scale: [1, 1.07, 1], opacity: [0.06, 0.14, 0.06] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -inset-3 rounded-full bg-[#1A1A1A] blur-xl"
                  />
                )}

                {/* Outer counter-rotating satellite ring with orbiting dots */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-7 hidden rounded-full border border-[#1A1A1A]/18 sm:block ${
                    prefersReduced ? '' : 'animate-spin'
                  }`}
                  style={
                    prefersReduced
                      ? undefined
                      : { animationDuration: '20s', animationDirection: 'reverse' }
                  }
                >
                  <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#1A1A1A]" />
                  <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#1A1A1A]/50" />
                  <span className="absolute -left-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border border-[#1A1A1A]/70 bg-[#F5F2EB]" />
                </div>

                {/* Middle scroll-linked + continuously rotating dashed orbit ring */}
                <motion.div
                  aria-hidden="true"
                  style={{ rotate: orbitScrollRotate }}
                  className="pointer-events-none absolute -inset-4 rounded-full"
                >
                  <div
                    className={`h-full w-full rounded-full border border-dashed border-[#1A1A1A]/35 ${
                      prefersReduced ? '' : 'animate-spin'
                    }`}
                    style={prefersReduced ? undefined : { animationDuration: '28s' }}
                  />
                </motion.div>

                {/* Offset crisp hairline ring */}
                <motion.div
                  style={{ x: backplateX, y: backplateY }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1.5 rounded-full border border-[#1A1A1A]/20"
                />

                {/* Balanced Circular Portrait with subtle vertical float */}
                <motion.div
                  animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="portrait-halftone-bg relative aspect-square w-full overflow-hidden rounded-full border-[3px] border-[#1A1A1A] shadow-editorial"
                >
                  {/* Soft radial lighting overlay */}
                  <div
                    aria-hidden="true"
                    className="portrait-spotlight pointer-events-none absolute inset-0"
                  />

                  {/* Untouched transparent monochrome portrait cropped cleanly to head, tie & shoulders */}
                  <motion.img
                    style={{ scale: portraitScale }}
                    src={PERSONAL_INFO.portraitUrl}
                    alt={PERSONAL_INFO.name}
                    width={1069}
                    height={1472}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="hero-portrait-editorial relative z-10 h-full w-full origin-top select-none object-cover object-[50%_4%]"
                  />
                </motion.div>
              </motion.div>

              {/* Clean separate caption footer BELOW the circle & orbits — zero overlap */}
              <div className="mt-11 flex w-full max-w-[300px] items-center justify-between border-t border-[#1A1A1A]/15 pt-3 text-[#1A1A1A]">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em]">
                  <MapPin className="h-3 w-3 text-[#1A1A1A]/65" />
                  Kolhapur, IN
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#1A1A1A]/60">
                  B.Tech CSE
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
