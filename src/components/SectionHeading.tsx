import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 md:mb-14 ${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}`}
    >
      {eyebrow && (
        <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#1A1A1A]/55">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-sm leading-relaxed text-[#1A1A1A]/65 sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}
