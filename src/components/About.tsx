import { motion } from 'framer-motion';
import {
  Briefcase,
  Cpu,
  Download,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import {
  SiArduino,
  SiCplusplus,
  SiDocker,
  SiFirebase,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOpencv,
  SiPython,
  SiReact,
  SiTypescript,
} from 'react-icons/si';
import { PERSONAL_INFO, SKILLS } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

function renderSkillIcon(iconKey: string) {
  const cls = 'h-5 w-5 shrink-0 text-[#1A1A1A]';
  switch (iconKey) {
    case 'python':
      return <SiPython className={cls} />;
    case 'typescript':
      return <SiTypescript className={cls} />;
    case 'javascript':
      return <SiJavascript className={cls} />;
    case 'cplusplus':
      return <SiCplusplus className={cls} />;
    case 'react':
      return <SiReact className={cls} />;
    case 'nextjs':
      return <SiNextdotjs className={cls} />;
    case 'html5':
      return <SiHtml5 className={cls} />;
    case 'nodejs':
      return <SiNodedotjs className={cls} />;
    case 'mongodb':
      return <SiMongodb className={cls} />;
    case 'firebase':
      return <SiFirebase className={cls} />;
    case 'opencv':
      return <SiOpencv className={cls} />;
    case 'arduino':
      return <SiArduino className={cls} />;
    case 'docker':
      return <SiDocker className={cls} />;
    case 'linux':
      return <SiLinux className={cls} />;
    case 'git':
      return <SiGit className={cls} />;
    default:
      return <Cpu className={cls} />;
  }
}

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-[#1A1A1A]/10 bg-[#F5F2EB] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Get To Know Me"
          title="About Me"
          description="Computer science student, builder, and startup co-founder focused on pragmatic software, security fundamentals, and AI/IoT innovation."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Introduction & Quick Facts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-[#1A1A1A]/12 bg-[#EDE8DE] p-7 sm:p-9 lg:col-span-6"
          >
            <div>
              <div className="space-y-4 text-sm leading-relaxed text-[#1A1A1A]/75 sm:text-[0.95rem]">
                {PERSONAL_INFO.aboutParagraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {/* Core Focus Areas */}
              <div className="mt-7">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1A1A1A]/55">
                  Areas of Interest
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PERSONAL_INFO.interests.map((interest, idx) => (
                    <motion.span
                      key={interest}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.35, delay: idx * 0.04 }}
                      className="rounded-full border border-[#1A1A1A]/15 bg-[#F5F2EB] px-3.5 py-1.5 text-xs font-medium text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
                    >
                      {interest}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>

            {/* Verified Metadata Footer */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#1A1A1A]/12 pt-6 sm:grid-cols-2">
              <div className="flex items-center gap-2.5 text-xs text-[#1A1A1A]/80 sm:text-sm">
                <MapPin className="h-4 w-4 shrink-0 text-[#1A1A1A]" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#1A1A1A]/80 sm:text-sm">
                <GraduationCap className="h-4 w-4 shrink-0 text-[#1A1A1A]" />
                <span>B.Tech CSE</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#1A1A1A]/80 sm:text-sm sm:col-span-2">
                <Briefcase className="h-4 w-4 shrink-0 text-[#1A1A1A]" />
                <span>Co-Founder &amp; Designated Partner, {PERSONAL_INFO.companyFullName}</span>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={PERSONAL_INFO.cvUrl}
                download={PERSONAL_INFO.cvFileName}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1A1A1A] px-6 py-2.5 text-sm font-semibold text-[#F5F2EB] transition-all duration-200 hover:bg-[#1A1A1A]/85 hover:shadow-editorial"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </motion.div>

          {/* Right Column: Official Technology Icons in strict monochrome Charcoal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[#1A1A1A]/12 bg-[#EDE8DE] p-7 sm:p-9 lg:col-span-6"
          >
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#1A1A1A]">
                  Tools &amp; Technologies
                </h3>
                <p className="mt-1 text-xs text-[#1A1A1A]/60 sm:text-sm">
                  Core stack across software, AI, IoT, and infrastructure.
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-[#1A1A1A]/20 bg-[#F5F2EB] px-3 py-1 text-xs font-semibold text-[#1A1A1A] tabular-nums">
                {SKILLS.length} Listed
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SKILLS.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.32, delay: (idx % 6) * 0.04 }}
                  whileHover={{ y: -3 }}
                  className="group flex items-center gap-3 rounded-xl border border-[#1A1A1A]/12 bg-[#F5F2EB] px-3.5 py-3 transition-colors duration-200 hover:border-[#1A1A1A]"
                >
                  <span className="transition-transform duration-200 group-hover:scale-110">
                    {renderSkillIcon(skill.iconKey)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#1A1A1A] sm:text-[0.8rem]">
                      {skill.name}
                    </p>
                    <p className="truncate text-[10px] text-[#1A1A1A]/55">
                      {skill.category}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
