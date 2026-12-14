import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { ScrollReveal } from './EditorialMotion';
import profileImg from '../assets/profile.jpg';

export function About() {
  return (
    <section
      id="about"
      className="bg-[#F5F3EE] text-[#171717] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#D8D4CA]"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Index */}
        <ScrollReveal>
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-[#777777] mb-12 sm:mb-16">
            <span>01 / Identity</span>
            <span>About Me</span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Oversized Typographic Statement + Portrait */}
          <div className="lg:col-span-7 space-y-10">
            <ScrollReveal>
              <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-5xl sm:text-7xl xl:text-[5.5rem]">
                <span className="block">NOT JUST CODE.</span>
                <span className="block">I CREATE</span>
                <span className="block text-[#315BFF]">EXPERIENCES.</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6 pt-2">
                <div className="w-48 sm:w-56 aspect-[4/5] overflow-hidden bg-[#EBE8E0] border border-[#D8D4CA] shrink-0 group">
                  <img
                    src={profileImg}
                    alt={resumeData.personal.name}
                    className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="space-y-2 pb-1">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#777777]">
                    {resumeData.personal.name} — Portfolio
                  </p>
                  <p className="text-sm text-[#171717] font-medium max-w-xs leading-relaxed">
                    {resumeData.personal.title}
                  </p>
                  <div className="flex items-center gap-4 pt-2 font-mono text-xs">
                    <a
                      href={resumeData.personal.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-underline inline-flex items-center gap-1 text-[#171717] hover:text-[#315BFF]"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={resumeData.personal.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-underline inline-flex items-center gap-1 text-[#171717] hover:text-[#315BFF]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Progressive Paragraphs & Factual Details */}
          <div className="lg:col-span-5 space-y-8 lg:pt-4">
            <ScrollReveal delay={100}>
              <div className="space-y-2 border-l-2 border-[#315BFF] pl-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#777777]">
                  Career Objective
                </span>
                <p className="text-lg sm:text-xl font-medium text-[#171717] leading-relaxed">
                  &ldquo;{resumeData.personal.objective}&rdquo;
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={180}>
              <p className="text-base text-[#171717]/85 leading-relaxed">
                With hands-on data science experience building production data pipelines and RAG systems at{' '}
                <strong className="font-semibold text-[#171717]">Gradtwin – Chennai</strong> and responsive React 19 / TypeScript web applications at{' '}
                <strong className="font-semibold text-[#171717]">NPGrowvex</strong>, I combine computer science engineering with machine learning, predictive modeling, and natural language processing.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={240}>
              <div className="border-t border-[#D8D4CA] divide-y divide-[#D8D4CA] text-sm">
                <div className="py-3.5 flex justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#777777]">Current Location</span>
                  <span className="font-medium text-right">{resumeData.personal.currentLocation}</span>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#777777]">Native Location</span>
                  <span className="font-medium text-right">{resumeData.personal.nativeLocation}</span>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#777777]">Availability</span>
                  <span className="font-medium text-[#315BFF] text-right">Open to Full-Time / AI Roles</span>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#777777]">Education</span>
                  <span className="font-medium text-right">BE Computer Science (73.76%)</span>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#777777]">Email</span>
                  <a
                    href={`mailto:${resumeData.personal.email}`}
                    className="font-medium hover:text-[#315BFF] transition-colors text-right truncate"
                  >
                    {resumeData.personal.email}
                  </a>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#777777]">Phone</span>
                  <a
                    href={`tel:${resumeData.personal.phone.replace(/[^0-9+]/g, '')}`}
                    className="font-medium hover:text-[#315BFF] transition-colors text-right"
                  >
                    {resumeData.personal.phone}
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
