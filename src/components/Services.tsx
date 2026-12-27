import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BrainCircuit,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

function renderServiceIcon(icon: ServiceItem['icon']) {
  const iconClass =
    'h-6 w-6 stroke-[1.6] text-[#1A1A1A] transition-colors duration-300 group-hover:text-[#F5F2EB]';
  switch (icon) {
    case 'globe':
      return <Globe className={iconClass} />;
    case 'smartphone':
      return <Smartphone className={iconClass} />;
    case 'brain':
      return <BrainCircuit className={iconClass} />;
    case 'cpu':
      return <Cpu className={iconClass} />;
    case 'shield':
      return <ShieldCheck className={iconClass} />;
    case 'layers':
      return <Layers className={iconClass} />;
  }
}

export function Services() {
  return (
    <section
      id="services"
      className="relative border-t border-[#1A1A1A]/10 bg-[#EDE8DE] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="What I Do"
          title="Services"
          description="Focused engineering services spanning full-stack software, intelligent automation, connected devices, and security-minded product delivery."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: (index % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -5 }}
              className="group relative flex flex-col items-start overflow-hidden rounded-2xl border border-[#1A1A1A]/12 bg-[#F5F2EB] p-7 transition-colors duration-300 hover:border-[#1A1A1A] hover:shadow-editorial"
            >
              {/* Animated top hairline bar on hover */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#1A1A1A] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />

              <div className="mb-5 flex w-full items-start justify-between">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#1A1A1A]/15 bg-[#EDE8DE] transition-colors duration-300 group-hover:border-[#1A1A1A] group-hover:bg-[#1A1A1A]">
                  {renderServiceIcon(service.icon)}
                </div>
                <span className="font-mono text-xs font-semibold tabular-nums text-[#1A1A1A]/35 transition-colors duration-300 group-hover:text-[#1A1A1A]">
                  0{index + 1}
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold text-[#1A1A1A]">
                {service.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#1A1A1A]/65">
                {service.description}
              </p>

              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#1A1A1A]/60 transition-colors duration-200 group-hover:text-[#1A1A1A]"
              >
                <span>Inquire</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
