import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectStagePreview } from './ProjectStagePreview';

interface CaseStudyOverlayProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigateProject: (project: ProjectItem) => void;
}

export function CaseStudyOverlay({
  project,
  onClose,
  onNavigateProject,
}: CaseStudyOverlayProps) {
  useEffect(() => {
    if (!project) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  const currentIdx = project
    ? PROJECTS.findIndex((p) => p.id === project.id)
    : -1;
  const prevProject =
    currentIdx >= 0
      ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length]
      : null;
  const nextProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
          className="fixed inset-0 z-50 bg-[#09090B] text-[#F4EFE6] overflow-y-auto"
        >
          {/* Sticky Top Bar */}
          <div className="sticky top-0 z-20 px-5 sm:px-8 lg:px-14 py-5 bg-[#09090B]/90 backdrop-blur-md border-b border-[#F4EFE6]/10 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 font-sans text-sm text-[#F4EFE6]/80 hover:text-[#E2B97F] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Index</span>
            </button>

            <span className="font-mono text-xs text-[#E2B97F] tabular-nums">
              CASE {project.index} / 0{PROJECTS.length}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="w-10 h-10 rounded-full border border-[#F4EFE6]/20 flex items-center justify-center text-[#F4EFE6] hover:bg-[#E2B97F] hover:text-[#09090B] hover:border-[#E2B97F] transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Case Study Body */}
          <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-14">
            <header className="space-y-5">
              <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#F4EFE6]/60">
                <span>{project.discipline}</span>
                <span>·</span>
                <span className="tabular-nums text-[#E2B97F]">{project.year}</span>
              </div>

              <h2 className="font-sans font-bold tracking-[-0.03em] text-4xl sm:text-6xl text-[#F4EFE6]">
                {project.title}
              </h2>

              <p className="text-lg sm:text-xl text-[#F4EFE6]/80 leading-relaxed max-w-[65ch]">
                {project.summary}
              </p>
            </header>

            <ProjectStagePreview project={project} expanded />

            {/* Challenge & Architecture */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-4 border-t border-[#F4EFE6]/12">
              <div className="space-y-3">
                <h3 className="font-serif italic text-2xl text-[#E2B97F]">
                  The Challenge
                </h3>
                <p className="text-base text-[#F4EFE6]/80 leading-relaxed">
                  {project.challenge}
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-serif italic text-2xl text-[#E2B97F]">
                  System Architecture
                </h3>
                <p className="text-base text-[#F4EFE6]/80 leading-relaxed">
                  {project.architecture}
                </p>
              </div>
            </div>

            {/* Engineering Highlights & Stack */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pt-8 border-t border-[#F4EFE6]/12">
              <div className="md:col-span-8 space-y-4">
                <h3 className="font-sans text-lg font-semibold text-[#F4EFE6]">
                  Key Engineering Decisions
                </h3>
                <ul className="space-y-3">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#F4EFE6]/75 leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#E2B97F] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-4 space-y-4">
                <h3 className="font-sans text-lg font-semibold text-[#F4EFE6]">
                  Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-full border border-[#F4EFE6]/15 bg-[#111114] font-mono text-xs text-[#F4EFE6]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Directional Prev / Next Navigation */}
            {prevProject && nextProject && (
              <div className="pt-10 border-t border-[#F4EFE6]/12 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onNavigateProject(prevProject)}
                  className="group flex items-center gap-3 p-4 rounded-xl border border-[#F4EFE6]/12 hover:border-[#E2B97F]/50 text-left transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-[#E2B97F] transition-transform group-hover:-translate-x-1" />
                  <div>
                    <span className="block font-mono text-[10px] text-[#F4EFE6]/50 uppercase">
                      Previous
                    </span>
                    <span className="font-sans text-base font-medium text-[#F4EFE6]">
                      {prevProject.title}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateProject(nextProject)}
                  className="group flex items-center justify-between sm:justify-end gap-3 p-4 rounded-xl border border-[#F4EFE6]/12 hover:border-[#E2B97F]/50 text-right transition-colors cursor-pointer"
                >
                  <div>
                    <span className="block font-mono text-[10px] text-[#F4EFE6]/50 uppercase">
                      Next Case
                    </span>
                    <span className="font-sans text-base font-medium text-[#F4EFE6]">
                      {nextProject.title}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#E2B97F] transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
