import React from 'react';
import { resumeData } from '../data/resumeData';

export function Footer({ onOpenResume }) {
  const currentYear = new Date().getFullYear();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111111] text-[#F5F3EE] border-t border-[#262626] py-10 px-5 sm:px-8 lg:px-12">
      <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="font-display text-lg font-bold tracking-tight">
            {resumeData.personal.name}.
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#777777]">
            © {currentYear} {resumeData.personal.name} — {resumeData.personal.title}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#777777]">
          <button onClick={() => scrollTo('about')} className="editorial-underline hover:text-[#F5F3EE] transition-colors">
            About
          </button>
          <button onClick={() => scrollTo('skills')} className="editorial-underline hover:text-[#F5F3EE] transition-colors">
            Skills
          </button>
          <button onClick={() => scrollTo('projects')} className="editorial-underline hover:text-[#F5F3EE] transition-colors">
            Projects
          </button>
          <button onClick={() => scrollTo('experience')} className="editorial-underline hover:text-[#F5F3EE] transition-colors">
            Experience
          </button>
          {onOpenResume && (
            <button onClick={onOpenResume} className="editorial-underline hover:text-[#315BFF] transition-colors">
              Resume
            </button>
          )}
          <button onClick={() => scrollTo('contact')} className="editorial-underline hover:text-[#F5F3EE] transition-colors">
            Contact
          </button>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
