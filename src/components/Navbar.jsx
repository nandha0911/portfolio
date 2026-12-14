import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Bot, FileText } from 'lucide-react';

export function Navbar({ onOpenChat, onOpenResume }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    let ticking = false;
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 24);
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];
      for (const sectionId of [...sections].reverse()) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F5F3EE]/90 backdrop-blur-md border-b border-[#D8D4CA]'
          : 'bg-[#F5F3EE]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Compact Editorial Wordmark */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="flex items-baseline gap-2.5 group shrink-0"
        >
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#171717] group-hover:text-[#315BFF] transition-colors">
            NANDHA R.
          </span>
          <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-[#777777]">
            AI / ML
          </span>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              data-active={activeSection === link.id}
              className={`editorial-underline text-xs font-mono uppercase tracking-[0.16em] transition-colors ${
                activeSection === link.id
                  ? 'text-[#315BFF] font-semibold'
                  : 'text-[#171717]/80 hover:text-[#171717]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-[#171717] hover:text-[#315BFF] transition-colors"
            title="View & Download Resume"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          <button
            onClick={onOpenChat}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#D8D4CA] hover:border-[#171717] text-[#171717] text-xs font-mono uppercase tracking-wider transition-colors"
            title="Ask AI Assistant"
          >
            <Bot className="w-3.5 h-3.5 text-[#315BFF]" />
            <span className="hidden sm:inline">Ask AI</span>
          </button>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#171717] text-[#F5F3EE] hover:bg-[#315BFF] text-xs font-mono uppercase tracking-wider transition-colors"
          >
            <span>Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 text-[#171717] hover:text-[#315BFF] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F5F3EE] border-b border-[#D8D4CA] px-6 py-8 space-y-5">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link, idx) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex items-baseline justify-between border-b border-[#D8D4CA]/60 pb-3 font-display text-3xl font-bold tracking-tight text-[#171717] hover:text-[#315BFF] transition-colors"
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-[#777777]">0{idx + 1}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex-1 py-3 rounded-full border border-[#171717] text-[#171717] font-mono text-xs uppercase tracking-wider"
            >
              Resume PDF
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenChat();
              }}
              className="flex-1 py-3 rounded-full bg-[#315BFF] text-[#F5F3EE] font-mono text-xs uppercase tracking-wider"
            >
              Ask AI
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
