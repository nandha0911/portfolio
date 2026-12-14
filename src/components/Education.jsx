import React from 'react';
import { resumeData } from '../data/resumeData';
import { ScrollReveal } from './EditorialMotion';

export function Education() {
  return (
    <section
      id="education"
      className="bg-[#F5F3EE] text-[#171717] py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-t border-[#D8D4CA]"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Index */}
        <ScrollReveal>
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-[#777777] mb-10">
            <span>05 / Academics</span>
            <span>Qualifications</span>
          </div>
        </ScrollReveal>

        {/* Oversized Typographic Label */}
        <ScrollReveal>
          <h2 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.9] text-[12vw] sm:text-[8vw] lg:text-[6.5vw] pb-12 border-b border-[#D8D4CA]">
            EDUCATION<span className="text-[#315BFF]">.</span>
          </h2>
        </ScrollReveal>

        {/* Clean Editorial Rows */}
        <div className="divide-y divide-[#D8D4CA]">
          {resumeData.education.map((edu, index) => (
            <ScrollReveal key={index} delay={index * 60}>
              <div className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-baseline">
                <div className="lg:col-span-4 flex items-baseline justify-between lg:block space-y-1">
                  <span className="font-mono text-sm font-semibold text-[#171717] block">
                    {edu.duration}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#777777] block">
                    {edu.type}
                  </span>
                </div>

                <div className="lg:col-span-6 space-y-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#171717]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-medium text-[#777777]">
                    {edu.institution} — {edu.location}
                  </p>
                  <p className="text-sm text-[#171717]/80 leading-relaxed pt-1">
                    {edu.details}
                  </p>
                </div>

                <div className="lg:col-span-2 lg:text-right">
                  <span className="font-display text-2xl sm:text-3xl font-bold text-[#315BFF]">
                    {edu.score}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
