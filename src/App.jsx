import React, { useState } from 'react';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { AIChatbot } from './components/AIChatbot';
import { ResumeModal } from './components/ResumeModal';

export function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F3EE] text-[#171717] flex flex-col relative selection:bg-[#315BFF] selection:text-[#F5F3EE]">
      {/* Top Scroll Progress */}
      <ScrollProgress />

      {/* Minimal Sticky Navigation */}
      <Navbar
        onOpenChat={() => setIsChatOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Editorial Content Flow */}
      <main className="flex-1">
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>

      {/* Minimal Footer */}
      <Footer onOpenResume={() => setIsResumeOpen(true)} />

      {/* Floating Controls */}
      <BackToTop />

      {/* Floating AI Chatbot Assistant */}
      <AIChatbot
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen((prev) => !prev)}
      />

      {/* Interactive Resume Modal Viewer / Printable */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}

export default App;
