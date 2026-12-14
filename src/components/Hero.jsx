import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { SplitText, MagneticButton } from './EditorialMotion';

export function Hero({ onOpenResume }) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ticking = false;
    const updateScroll = () => {
      setScrollY(Math.min(window.scrollY, 600));
      ticking = false;
    };
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const shiftX = scrollY * 0.04;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between bg-[#F5F3EE] text-[#171717] pt-24 sm:pt-28 pb-10 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="max-w-[1440px] w-full mx-auto flex-1 flex flex-col justify-between">
        {/* Top Editorial Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#D8D4CA] font-mono text-[11px] uppercase tracking-[0.18em] text-[#777777]">
          <div className="flex items-center gap-2.5 text-[#171717]">
            <span className="w-2 h-2 rounded-full bg-[#315BFF] inline-block" />
            <span>Available for Opportunities</span>
          </div>
          <div>Chennai &amp; Dharmapuri, Tamil Nadu</div>
          <div className="hidden sm:block text-[#171717] font-medium">
            {resumeData.personal.title}
          </div>
        </div>

        {/* Centerpiece Oversized Typography */}
        <div className="my-auto py-10 sm:py-14">
          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-[#777777] mb-4 sm:mb-6">
            {resumeData.personal.role}
          </p>

          <h1 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.86] text-[15vw] sm:text-[12.5vw] lg:text-[10.8vw] select-none">
            <span
              className="block transition-transform duration-150 ease-out"
              style={{ transform: `translate3d(${-shiftX}px, 0, 0)` }}
            >
              <SplitText text="NANDHA" baseDelay={60} stepDelay={35} />
            </span>
            <span
              className="block text-[#315BFF] transition-transform duration-150 ease-out"
              style={{ transform: `translate3d(${shiftX * 0.7}px, 0, 0)` }}
            >
              <SplitText text="DATA & AI" baseDelay={220} stepDelay={28} />
            </span>
            <span
              className="block transition-transform duration-150 ease-out"
              style={{ transform: `translate3d(${-shiftX * 0.4}px, 0, 0)` }}
            >
              <SplitText text="ENGINEER." baseDelay={380} stepDelay={28} />
            </span>
          </h1>
        </div>

        {/* Bottom Supporting Copy & CTAs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-8 border-t border-[#D8D4CA]">
          <div className="lg:col-span-6 space-y-3">
            <p className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#171717] leading-snug max-w-xl">
              Building digital experiences through code, creativity, and technology.
            </p>
            <p className="text-sm text-[#777777] leading-relaxed max-w-xl">
              {resumeData.personal.summary}
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-wrap items-center lg:justify-end gap-4">
            <MagneticButton
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#171717] text-[#F5F3EE] hover:bg-[#315BFF] font-mono text-xs uppercase tracking-[0.16em] transition-colors shadow-sm"
            >
              <span>View My Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton
              onClick={onOpenResume}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#F5F3EE] font-mono text-xs uppercase tracking-[0.16em] transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </MagneticButton>

            <button
              onClick={() => scrollTo('about')}
              aria-label="Scroll to About"
              className="hidden sm:inline-flex items-center gap-2 ml-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#777777] hover:text-[#315BFF] transition-colors"
            >
              <span>Scroll</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
