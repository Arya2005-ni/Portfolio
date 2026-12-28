import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { PERSONAL_INFO, type ProjectItem } from '../data/portfolio';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function getStatusStyles(status: ProjectItem['status']) {
  switch (status) {
    case 'Working Application':
      return 'border-[#1A1A1A] bg-[#1A1A1A] text-[#F5F2EB]';
    case 'Prototype':
      return 'border-[#1A1A1A]/30 bg-[#1A1A1A]/[0.08] text-[#1A1A1A]';
    case 'Concept':
      return 'border-[#1A1A1A]/20 bg-transparent text-[#1A1A1A]/75';
  }
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setSlideIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (project.gallery && project.gallery.length > 1) {
        if (e.key === 'ArrowRight') {
          setSlideIndex((prev) => (prev + 1) % project.gallery!.length);
        } else if (e.key === 'ArrowLeft') {
          setSlideIndex(
            (prev) => (prev - 1 + project.gallery!.length) % project.gallery!.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const gallery = project?.gallery && project.gallery.length > 0 ? project.gallery : null;
  const activeSlide = gallery ? gallery[slideIndex] ?? gallery[0] : null;
  const hasMultipleSlides = Boolean(gallery && gallery.length > 1);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/70 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#1A1A1A]/20 bg-[#F5F2EB] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#1A1A1A]/12 px-6 py-5 sm:px-7">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3
                    id="project-modal-title"
                    className="font-display text-xl font-bold text-[#1A1A1A] sm:text-2xl"
                  >
                    {project.title}
                  </h3>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getStatusStyles(
                      project.status
                    )}`}
                  >
                    {project.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#1A1A1A]/65">{project.tagline}</p>
                {project.team && (
                  <p className="mt-1 font-mono text-[11px] font-medium text-[#1A1A1A]/50">
                    Team: {project.team}
                  </p>
                )}
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1A1A1A]/15 bg-[#EDE8DE] text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-6 py-6 sm:px-7">
              {activeSlide ? (
                <div className="mb-6">
                  <div
                    style={{ backgroundColor: project.imageBg ?? '#EDE8DE' }}
                    className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#1A1A1A]/12"
                  >
                    <img
                      src={activeSlide.src}
                      alt={activeSlide.caption}
                      className="h-full w-full object-contain"
                    />

                    {hasMultipleSlides && gallery && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setSlideIndex((prev) => (prev - 1 + gallery.length) % gallery.length)
                          }
                          aria-label="Previous project image"
                          className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#1A1A1A]/20 bg-[#F5F2EB]/95 text-[#1A1A1A] shadow-md transition-colors hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setSlideIndex((prev) => (prev + 1) % gallery.length)}
                          aria-label="Next project image"
                          className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#1A1A1A]/20 bg-[#F5F2EB]/95 text-[#1A1A1A] shadow-md transition-colors hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                        <span className="absolute bottom-3 right-3 rounded-full bg-[#1A1A1A]/85 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#F5F2EB]">
                          {slideIndex + 1} / {gallery.length}
                        </span>
                      </>
                    )}
                  </div>

                  <p className="mt-2.5 text-xs text-[#1A1A1A]/60">{activeSlide.caption}</p>

                  {hasMultipleSlides && gallery && (
                    <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                      {gallery.map((item, idx) => (
                        <button
                          key={item.src}
                          type="button"
                          onClick={() => setSlideIndex(idx)}
                          aria-label={`View image ${idx + 1}: ${item.caption}`}
                          className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                            idx === slideIndex
                              ? 'border-[#1A1A1A] opacity-100'
                              : 'border-transparent opacity-55 hover:opacity-90'
                          }`}
                        >
                          <img
                            src={item.src}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <div className="mb-3 aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#1A1A1A]/12">
                    <ProjectPreview type={project.previewType} />
                  </div>
                  <p className="mb-6 text-xs text-[#1A1A1A]/55">
                    Concept preview illustrating the architecture and workflow for {project.title}.
                  </p>
                </>
              )}

              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1A1A1A]/55">
                    Overview
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#1A1A1A]/80">
                    {project.overview}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#1A1A1A]/12 bg-[#EDE8DE] p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1A1A1A]/55">
                      Problem Statement
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#1A1A1A]/75">
                      {project.problemStatement}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#1A1A1A]/12 bg-[#EDE8DE] p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1A1A1A]/55">
                      Proposed Solution
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#1A1A1A]/75">
                      {project.proposedSolution}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1A1A1A]/55">
                    Key Features
                  </h4>
                  <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {project.keyFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 rounded-lg border border-[#1A1A1A]/10 bg-[#EDE8DE] px-3.5 py-2.5 text-sm text-[#1A1A1A]/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1A1A1A]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1A1A1A]/55">
                    Technologies
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#1A1A1A]/15 bg-[#EDE8DE] px-3 py-1 text-xs font-medium text-[#1A1A1A]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1A1A1A]/12 bg-[#EDE8DE] px-6 py-4 sm:px-7">
              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#1A1A1A]/20 bg-[#F5F2EB] px-4 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
                  >
                    <FaGithub className="h-4 w-4" />
                    View Repository
                  </a>
                ) : (
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#1A1A1A]/20 bg-[#F5F2EB] px-4 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
                  >
                    <FaGithub className="h-4 w-4" />
                    Browse GitHub Profile
                  </a>
                )}

                {project.overviewUrl && (
                  <a
                    href={project.overviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#1A1A1A]/20 bg-[#F5F2EB] px-4 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
                  >
                    {project.overviewLabel || 'Project Overview'}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1A1A1A] px-4 py-2 text-xs font-semibold text-[#F5F2EB] transition-colors hover:bg-[#1A1A1A]/85"
                  >
                    Live Demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-lg px-4 py-2 text-xs font-semibold text-[#1A1A1A]/65 transition-colors hover:text-[#1A1A1A]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
