import React, { useEffect } from 'react';
import { X, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './Icons';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111111]/85 backdrop-blur-md cursor-pointer"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#F5F3EE] text-[#171717] border border-[#D8D4CA] p-6 sm:p-10 space-y-6 cursor-default shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close Project Modal"
          className="absolute top-6 right-6 p-2 rounded-full border border-[#D8D4CA] text-[#171717] hover:bg-[#171717] hover:text-[#F5F3EE] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="space-y-3 pr-10 border-b border-[#D8D4CA] pb-6">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-wider">
            <span className="text-[#315BFF] font-semibold">{project.category}</span>
            <span className="text-[#777777]">•</span>
            <span className="inline-flex items-center gap-1 text-[#777777]">
              <Calendar className="w-3.5 h-3.5" />
              {project.date}
            </span>
            {project.badge && (
              <>
                <span className="text-[#777777]">•</span>
                <span className="text-[#171717]">{project.badge}</span>
              </>
            )}
          </div>

          <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#171717]">
            {project.title}
          </h3>
          <p className="font-mono text-xs text-[#777777]">{project.subtitle}</p>
        </div>

        {/* Objective */}
        <div className="space-y-1.5">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#777777]">
            Objective
          </h4>
          <p className="text-sm sm:text-base text-[#171717] leading-relaxed">
            {project.objective}
          </p>
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#777777]">
            Overview
          </h4>
          <p className="text-sm text-[#171717]/85 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Key Features */}
        <div className="space-y-3">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#777777]">
            Key Features &amp; Architecture
          </h4>
          <div className="divide-y divide-[#D8D4CA] border-t border-b border-[#D8D4CA]">
            {project.keyFeatures.map((feature, idx) => (
              <div key={idx} className="py-3 flex items-start gap-3 text-sm text-[#171717]/90">
                <CheckCircle2 className="w-4 h-4 text-[#315BFF] shrink-0 mt-0.5" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Technologies */}
        <div className="space-y-2">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#777777]">
            Technologies
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full border border-[#D8D4CA] text-xs font-mono text-[#171717]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Links */}
        <div className="pt-4 border-t border-[#D8D4CA] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#171717] text-[#F5F3EE] hover:bg-[#315BFF] font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View on GitHub</span>
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#315BFF] text-[#315BFF] hover:bg-[#315BFF] hover:text-[#F5F3EE] font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="font-mono text-xs uppercase tracking-wider text-[#777777] hover:text-[#171717] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
