import React, { useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { GithubIcon } from './Icons';
import { resumeData } from '../data/resumeData';
import { ProjectModal } from './ProjectModal';
import { ScrollReveal } from './EditorialMotion';

const EDITORIAL_WORDS = ['BUILD', 'CREATE', 'INTERACT', 'EXPLORE'];

function ProjectVisual({ project, index }) {
  return (
    <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#191919] border border-[#262626] p-6 sm:p-8 flex flex-col justify-between group-hover:border-[#315BFF]/60 transition-colors duration-500">
      {/* Subtle Architectural Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #F5F3EE 1px, transparent 1px), linear-gradient(to bottom, #F5F3EE 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Masked / Clipped Oversized Background Word */}
      <div
        className="font-display font-extrabold uppercase tracking-[-0.06em] leading-none text-[16vw] sm:text-[9vw] lg:text-[7vw] text-transparent bg-clip-text bg-gradient-to-br from-[#F5F3EE]/35 via-[#315BFF]/55 to-[#F5F3EE]/10 select-none transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:translate-x-2"
      >
        {EDITORIAL_WORDS[index % EDITORIAL_WORDS.length]}
      </div>

      {/* Bottom Metadata */}
      <div className="relative z-10 flex items-end justify-between gap-4 pt-4 border-t border-[#262626]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#315BFF] block mb-1">
            {project.badge || project.category}
          </span>
          <p className="font-mono text-xs text-[#F5F3EE]/80 line-clamp-1">
            {project.subtitle}
          </p>
        </div>
        <span className="font-mono text-xs text-[#777777] shrink-0">
          {project.date}
        </span>
      </div>
    </div>
  );
}

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = ['All', 'RAG & GenAI', 'Voice & Speech AI', 'Machine Learning'];

  const filteredProjects = resumeData.projects.filter((proj) => {
    if (selectedCategory !== 'All') {
      const matchesCategory =
        proj.category === selectedCategory ||
        proj.category.toLowerCase().includes(selectedCategory.toLowerCase());
      if (!matchesCategory) return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        proj.title.toLowerCase().includes(q) ||
        proj.description.toLowerCase().includes(q) ||
        proj.objective.toLowerCase().includes(q) ||
        proj.technologies.some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <section
      id="projects"
      className="bg-[#111111] text-[#F5F3EE] py-24 sm:py-36 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Index */}
        <ScrollReveal>
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-[#777777] mb-10">
            <span>03 / Selected Work</span>
            <span>Featured Projects</span>
          </div>
        </ScrollReveal>

        {/* Oversized Editorial Headline */}
        <div className="pb-12 border-b border-[#262626] space-y-8">
          <ScrollReveal>
            <h2 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[13vw] sm:text-[9vw] lg:text-[7.5vw]">
              <span className="block">GROW.</span>
              <span className="block text-[#315BFF]">BUILD.</span>
              <span className="block">CREATE.</span>
            </h2>
          </ScrollReveal>

          {/* Filter & Search Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  data-active={selectedCategory === cat}
                  className={`editorial-underline font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                    selectedCategory === cat
                      ? 'text-[#315BFF] font-semibold'
                      : 'text-[#777777] hover:text-[#F5F3EE]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-3.5 h-3.5 text-[#777777] absolute left-0 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search projects or stack..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-6 pr-2 py-2 bg-transparent border-b border-[#262626] focus:border-[#315BFF] focus:outline-none text-xs font-mono text-[#F5F3EE] placeholder:text-[#777777] transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Showcase Rows */}
        <div className="divide-y divide-[#262626]">
          {filteredProjects.map((project, idx) => {
            const num = `0${idx + 1}`;
            const actionWord = EDITORIAL_WORDS[idx % EDITORIAL_WORDS.length];
            return (
              <ScrollReveal key={project.id} delay={idx * 60}>
                <article className="py-14 sm:py-20 group">
                  {/* Massive Typographic Row Heading */}
                  <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="text-left focus:outline-none"
                    >
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#315BFF] block mb-2">
                        {num} — {actionWord}
                      </span>
                      <h3 className="font-display font-bold tracking-[-0.03em] leading-[1.02] text-3xl sm:text-5xl lg:text-6xl text-[#F5F3EE] group-hover:translate-x-2 group-hover:text-[#315BFF] transition-all duration-300">
                        {project.title}
                      </h3>
                    </button>

                    <span className="font-mono text-xs uppercase tracking-widest text-[#777777] shrink-0">
                      {project.date}
                    </span>
                  </div>

                  {/* Asymmetrical Content + Visual Split */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Masked Typography Visual */}
                    <div
                      onClick={() => setActiveModalProject(project)}
                      className="lg:col-span-5 cursor-pointer"
                    >
                      <ProjectVisual project={project} index={idx} />
                    </div>

                    {/* Description, Tech Stack & Links */}
                    <div className="lg:col-span-7 space-y-6">
                      <p className="text-base sm:text-lg text-[#F5F3EE]/85 leading-relaxed">
                        {project.objective}
                      </p>
                      <p className="text-sm text-[#777777] leading-relaxed">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full border border-[#262626] text-[11px] font-mono text-[#F5F3EE]/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action Links */}
                      <div className="flex flex-wrap items-center gap-6 pt-3">
                        <button
                          onClick={() => setActiveModalProject(project)}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5F3EE] text-[#111111] hover:bg-[#315BFF] hover:text-[#F5F3EE] font-mono text-xs uppercase tracking-[0.14em] font-semibold transition-colors"
                        >
                          <span>Inspect Project</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-underline inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F5F3EE]/80 hover:text-[#315BFF] transition-colors"
                          >
                            <GithubIcon className="w-4 h-4" />
                            <span>GitHub Repository</span>
                          </a>
                        )}

                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-underline inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#315BFF]"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        {filteredProjects.length === 0 && (
          <div className="py-16 text-center font-mono text-xs uppercase tracking-widest text-[#777777]">
            No projects matched your filter.
          </div>
        )}
      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
