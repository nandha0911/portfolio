import React from 'react';
import { resumeData } from '../data/resumeData';
import { ScrollReveal } from './EditorialMotion';

export function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-[#F5F3EE] text-[#171717] py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-t border-[#D8D4CA]"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Index */}
        <ScrollReveal>
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-[#777777] mb-10">
            <span>06 / Honors &amp; Training</span>
            <span>Certifications</span>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-4xl sm:text-6xl lg:text-7xl pb-12 border-b border-[#D8D4CA]">
            CERTIFICATIONS &amp; <span className="text-[#315BFF]">AWARDS.</span>
          </h2>
        </ScrollReveal>

        <div className="divide-y divide-[#D8D4CA]">
          {resumeData.certifications.map((cert, idx) => (
            <ScrollReveal key={cert.id} delay={idx * 50}>
              <div className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-baseline group">
                <div className="lg:col-span-2 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#777777]">0{idx + 1}</span>
                  <span className="font-mono text-sm font-semibold text-[#171717]">{cert.year}</span>
                </div>

                <div className="lg:col-span-6 space-y-1.5">
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#171717] group-hover:text-[#315BFF] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#777777]">
                    {cert.issuer}
                  </p>
                  <p className="text-sm text-[#171717]/80 leading-relaxed pt-1">
                    {cert.description}
                  </p>
                </div>

                <div className="lg:col-span-4 lg:text-right space-y-1">
                  <span className="inline-block font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full border border-[#D8D4CA] text-[#171717]">
                    {cert.badge}
                  </span>
                  {cert.verificationCode && (
                    <div className="font-mono text-[11px] text-[#315BFF] pt-1">
                      ID: {cert.verificationCode}
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
