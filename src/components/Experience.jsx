import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { ScrollReveal } from './EditorialMotion';

export function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#F5F3EE] text-[#171717] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#D8D4CA]"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Index */}
        <ScrollReveal>
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-[#777777] mb-10">
            <span>04 / Career</span>
            <span>Work History</span>
          </div>
        </ScrollReveal>

        {/* Oversized Typographic Label */}
        <ScrollReveal>
          <h2 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.9] text-[12vw] sm:text-[8vw] lg:text-[6.5vw] pb-12 border-b border-[#D8D4CA]">
            EXPERIENCE<span className="text-[#315BFF]">.</span>
          </h2>
        </ScrollReveal>

        {/* Clean Editorial Timeline */}
        <div className="divide-y divide-[#D8D4CA]">
          {resumeData.experience.map((exp, index) => (
            <ScrollReveal key={index} delay={index * 70}>
              <div className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                {/* Left Column: Period, Status, Location */}
                <div className="lg:col-span-4 space-y-2">
                  <div className="font-mono text-sm font-semibold text-[#171717]">
                    {exp.period}
                  </div>
                  <div className="font-mono text-xs uppercase tracking-wider text-[#777777]">
                    {exp.location}
                  </div>
                  <div className="pt-1">
                    <span className="inline-block font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full border border-[#D8D4CA] text-[#315BFF]">
                      {exp.status}
                    </span>
                  </div>
                </div>

                {/* Right Column: Role, Company, Highlights, Tech & Live Link */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <div>
                      <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171717]">
                        {exp.role}
                      </h3>
                      <p className="font-mono text-sm text-[#315BFF] font-medium mt-1">
                        {exp.company}
                      </p>
                    </div>

                    {exp.liveDemoUrl && (
                      <a
                        href={exp.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-underline inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#171717] hover:text-[#315BFF] transition-colors"
                      >
                        <span>Live: {exp.liveDemoUrl.replace(/^https?:\/\//, '')}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <ul className="space-y-3 text-sm sm:text-base text-[#171717]/85 leading-relaxed">
                    {exp.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-3">
                        <span className="font-mono text-xs text-[#315BFF] mt-1.5 shrink-0">—</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full border border-[#D8D4CA] text-[11px] font-mono text-[#777777]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
