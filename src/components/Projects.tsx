import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, LayoutGrid, List } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { ProjectModal } from './ProjectModal';
import { ProjectPreview } from './ProjectPreview';
import { SectionHeading } from './SectionHeading';

function getStatusBadgeClass(status: ProjectItem['status']) {
  switch (status) {
    case 'Working Application':
      return 'border-[#1A1A1A] bg-[#1A1A1A] text-[#F5F2EB]';
    case 'Prototype':
      return 'border-[#1A1A1A]/30 bg-[#1A1A1A]/[0.08] text-[#1A1A1A]';
    case 'Concept':
      return 'border-[#1A1A1A]/20 bg-transparent text-[#1A1A1A]/75';
  }
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="relative border-t border-[#1A1A1A]/10 bg-[#EDE8DE] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects"
          description="Web applications, connected IoT builds, and computer vision concepts — clearly labeled by development stage."
        />

        {/* Controls Bar: Filters Left | Count & List/Grid Toggle Right */}
        <div className="mb-8 flex flex-col items-center justify-between gap-4 border-y border-[#1A1A1A]/12 py-4 sm:mb-10 sm:flex-row">
          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg border px-4 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    isActive
                      ? 'border-[#1A1A1A] bg-[#1A1A1A] text-[#F5F2EB]'
                      : 'border-[#1A1A1A]/15 bg-[#F5F2EB] text-[#1A1A1A]/70 hover:border-[#1A1A1A] hover:text-[#1A1A1A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-medium text-[#1A1A1A]/60 tabular-nums">
              {filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'project' : 'projects'}
            </span>

            {/* List / Grid View Switcher */}
            <div
              role="group"
              aria-label="Project view layout"
              className="inline-flex items-center rounded-lg border border-[#1A1A1A]/15 bg-[#F5F2EB] p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-pressed={viewMode === 'list'}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  viewMode === 'list'
                    ? 'bg-[#1A1A1A] text-[#F5F2EB]'
                    : 'text-[#1A1A1A]/65 hover:text-[#1A1A1A]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                List
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#1A1A1A] text-[#F5F2EB]'
                    : 'text-[#1A1A1A]/65 hover:text-[#1A1A1A]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Grid
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            /* GRID VIEW */
            <motion.div
              key="grid-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: (index % 2) * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#1A1A1A]/12 bg-[#F5F2EB] transition-all duration-300 hover:-translate-y-1 hover:border-[#1A1A1A] hover:shadow-editorial"
                >
                  {/* Preview Thumbnail — full uncropped screenshot with matched canvas backdrop */}
                  <button
                    type="button"
                    data-cursor="VIEW"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Open details for ${project.title}`}
                    style={{ backgroundColor: project.imageBg ?? '#1A1A1A' }}
                    className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#1A1A1A]/10 text-left focus-visible:outline-none"
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain object-center grayscale-[30%] transition-all duration-500 group-hover:scale-[1.02] group-hover:grayscale-0"
                      />
                    ) : (
                      <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
                        <ProjectPreview type={project.previewType} />
                      </div>
                    )}
                  </button>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-bold text-[#1A1A1A]/45">
                            {project.number}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${getStatusBadgeClass(
                              project.status
                            )}`}
                          >
                            {project.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] font-medium text-[#1A1A1A]/55">
                          <span>{project.categories.join(' · ')}</span>
                          {project.gallery && project.gallery.length > 1 && (
                            <span className="rounded-full border border-[#1A1A1A]/15 bg-[#EDE8DE] px-2 py-0.5 font-mono text-[10px] text-[#1A1A1A]/75">
                              {project.gallery.length} photos
                            </span>
                          )}
                        </div>
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#1A1A1A]">
                        {project.title}
                      </h3>
                      {project.team && (
                        <p className="mt-0.5 font-mono text-[11px] font-medium text-[#1A1A1A]/50">
                          {project.team}
                        </p>
                      )}
                      <p className="mt-2 text-sm leading-relaxed text-[#1A1A1A]/65">
                        {project.tagline}
                      </p>

                      {/* Tech Tags */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#1A1A1A]/12 bg-[#EDE8DE] px-2.5 py-1 text-[11px] font-medium text-[#1A1A1A]/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Row */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#1A1A1A]/10 pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A1A1A] transition-opacity hover:opacity-70"
                      >
                        Details
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>

                      <div className="flex flex-wrap items-center gap-2">
                        {project.overviewUrl && (
                          <a
                            href={project.overviewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1A1A1A]/20 bg-[#F5F2EB] px-3 py-1.5 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#EDE8DE]"
                          >
                            {project.overviewLabel || 'Overview'}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1A1A1A] px-3.5 py-1.5 text-xs font-semibold text-[#F5F2EB] transition-opacity hover:opacity-85"
                          >
                            Live Demo
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            /* EDITORIAL LIST VIEW */
            <motion.div
              key="list-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="divide-y divide-[#1A1A1A]/15 overflow-hidden rounded-2xl border border-[#1A1A1A]/15 bg-[#F5F2EB]"
            >
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col gap-5 p-6 transition-colors hover:bg-[#EDE8DE]/60 md:flex-row md:items-center md:justify-between md:p-7"
                >
                  <div className="flex min-w-0 items-start gap-5 md:items-center">
                    <span className="font-mono text-sm font-bold text-[#1A1A1A]/40 tabular-nums">
                      {project.number}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-bold text-[#1A1A1A]">
                          {project.title}
                        </h3>
                        <span className="rounded-full border border-[#1A1A1A]/20 bg-[#EDE8DE] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#1A1A1A]/80">
                          {project.categories[0]}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${getStatusBadgeClass(
                            project.status
                          )}`}
                        >
                          {project.status}
                        </span>
                      </div>
                      <p className="mt-1.5 max-w-2xl text-sm text-[#1A1A1A]/65">
                        {project.tagline}
                      </p>
                      {project.team && (
                        <p className="mt-1 font-mono text-[11px] text-[#1A1A1A]/45">
                          {project.team}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2.5 pl-9 md:pl-0">
                    {project.overviewUrl && (
                      <a
                        href={project.overviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#1A1A1A]/20 bg-[#EDE8DE] px-3.5 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#1A1A1A]"
                      >
                        {project.overviewLabel || 'Overview'}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#1A1A1A] px-4 py-2 text-xs font-semibold text-[#F5F2EB] transition-opacity hover:opacity-85"
                      >
                        Live Demo
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#1A1A1A]/20 bg-[#F5F2EB] px-4 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
                    >
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
