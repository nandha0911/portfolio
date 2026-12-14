import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { ScrollReveal } from './EditorialMotion';

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const categories = ['All', ...resumeData.skills.categories.map((c) => c.name)];

  const filteredCategories = resumeData.skills.categories
    .filter((cat) => selectedCategory === 'All' || cat.name === selectedCategory)
    .map((cat) => {
      if (!searchTerm.trim()) return cat;
      const q = searchTerm.toLowerCase();
      return {
        ...cat,
        skills: cat.skills.filter(
          (s) => s.name.toLowerCase().includes(q) || s.badge.toLowerCase().includes(q)
        ),
      };
    })
    .filter((cat) => cat.skills.length > 0);

  return (
    <section
      id="skills"
      className="bg-[#F5F3EE] text-[#171717] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#D8D4CA]"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Index */}
        <ScrollReveal>
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-[#777777] mb-10">
            <span>02 / Capabilities</span>
            <span>Technical Stack</span>
          </div>
        </ScrollReveal>

        {/* Oversized Heading + Filter Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#D8D4CA]">
          <div className="lg:col-span-7">
            <ScrollReveal>
              <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-5xl sm:text-7xl">
                SKILLS &amp; <span className="text-[#315BFF]">CRAFT.</span>
              </h2>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-4">
            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-[#777777] absolute left-0 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter skills (e.g. RAG, React)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-6 pr-2 py-2 bg-transparent border-b border-[#D8D4CA] focus:border-[#315BFF] focus:outline-none text-xs font-mono text-[#171717] placeholder:text-[#777777] transition-colors"
              />
            </div>

            {/* Editorial Filter Tabs */}
            <div className="flex flex-wrap gap-x-4 gap-y-2 lg:justify-end">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  data-active={selectedCategory === cat}
                  className={`editorial-underline font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    selectedCategory === cat
                      ? 'text-[#315BFF] font-semibold'
                      : 'text-[#777777] hover:text-[#171717]'
                  }`}
                >
                  {cat === 'All' ? 'All' : cat.split('&')[0].trim()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Expressive Typographic Skill Rows (No cards, no progress bars) */}
        <div className="divide-y divide-[#D8D4CA]">
          {filteredCategories.map((category, catIdx) => (
            <ScrollReveal key={category.name} delay={catIdx * 50}>
              <div className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-baseline group">
                {/* Category Label */}
                <div className="lg:col-span-4 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#777777]">0{catIdx + 1}</span>
                  <h3 className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold text-[#171717] group-hover:text-[#315BFF] transition-colors">
                    {category.name}
                  </h3>
                </div>

                {/* Expressive Typography Skill List */}
                <div className="lg:col-span-8 flex flex-wrap items-baseline gap-x-3 gap-y-3">
                  {category.skills.map((skill, sIdx) => {
                    const isHovered = hoveredSkill === `${category.name}-${skill.name}`;
                    return (
                      <React.Fragment key={skill.name}>
                        <span
                          onMouseEnter={() => setHoveredSkill(`${category.name}-${skill.name}`)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          className="relative inline-flex items-baseline gap-2 cursor-default transition-all duration-300"
                        >
                          <span
                            className={`font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight transition-all duration-300 ${
                              isHovered
                                ? 'text-[#315BFF] tracking-normal font-bold'
                                : 'text-[#171717] hover:text-[#315BFF]'
                            }`}
                          >
                            {skill.name}
                          </span>
                          <span
                            className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border transition-all duration-300 ${
                              isHovered
                                ? 'opacity-100 translate-y-0 border-[#315BFF] text-[#315BFF] bg-[#315BFF]/5'
                                : 'opacity-0 -translate-y-1 pointer-events-none hidden sm:inline-block border-transparent'
                            }`}
                          >
                            {skill.badge}
                          </span>
                        </span>
                        {sIdx < category.skills.length - 1 && (
                          <span className="font-display text-2xl sm:text-3xl text-[#D8D4CA] select-none">
                            /
                          </span>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div className="py-16 text-center font-mono text-xs uppercase tracking-widest text-[#777777]">
            No matching skills found for &ldquo;{searchTerm}&rdquo;.
          </div>
        )}
      </div>
    </section>
  );
}
