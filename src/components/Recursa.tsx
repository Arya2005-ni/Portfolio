import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  CloudCog,
  Code2,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  RECURSA_OFFERINGS,
  type RecursaOffering,
} from '../data/portfolio';

function renderOfferingIcon(icon: RecursaOffering['icon']) {
  const cls = 'h-5 w-5 text-[#F5F2EB]';
  switch (icon) {
    case 'code':
      return <Code2 className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'cloud':
      return <CloudCog className={cls} />;
    case 'activity':
      return <Activity className={cls} />;
    case 'devices':
      return <Smartphone className={cls} />;
  }
}

export function Recursa() {
  return (
    <section
      id="recursa"
      className="relative border-t border-[#1A1A1A]/10 bg-[#EDE8DE] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Inverted Charcoal block on Warm Cream section — striking dual-tone centerpiece */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl bg-[#1A1A1A] p-7 text-[#F5F2EB] sm:p-10 lg:p-12"
        >
          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Intro */}
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full border border-[#F5F2EB]/25 bg-[#F5F2EB]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5F2EB]">
                Co-Founded Venture
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F5F2EB] sm:text-4xl">
                {PERSONAL_INFO.company}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F5F2EB]/70 sm:text-base">
                {PERSONAL_INFO.companyFullName} is a software development and digital product engineering company based in Kolhapur, Maharashtra, India — partnering with teams to build dependable modern products.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={PERSONAL_INFO.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F5F2EB] px-6 py-3 text-sm font-semibold text-[#1A1A1A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EDE8DE]"
                >
                  Visit Recursa
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-lg border border-[#F5F2EB]/25 bg-transparent px-5 py-3 text-sm font-semibold text-[#F5F2EB] transition-colors hover:border-[#F5F2EB] hover:bg-[#F5F2EB]/10"
                >
                  Discuss a Project
                </a>
              </div>
            </div>

            {/* Right Offerings Grid */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {RECURSA_OFFERINGS.map((offering, index) => (
                <motion.div
                  key={offering.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`rounded-xl border border-[#F5F2EB]/12 bg-[#F5F2EB]/[0.05] p-5 transition-colors hover:border-[#F5F2EB]/40 ${
                    index === RECURSA_OFFERINGS.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#F5F2EB]/15 bg-[#F5F2EB]/10">
                    {renderOfferingIcon(offering.icon)}
                  </div>
                  <h3 className="font-display text-sm font-semibold text-[#F5F2EB] sm:text-[0.95rem]">
                    {offering.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5F2EB]/65 sm:text-sm">
                    {offering.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
