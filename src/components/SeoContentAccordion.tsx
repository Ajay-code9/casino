import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SEO_ACCORDION_TITLE, SEO_CONTENT_BLOCKS } from '../data/siteConfig';

export const SeoContentAccordion: React.FC = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="seo-content-section"
      aria-label="Platform Information"
      data-testid="seo-content-accordion"
      className="rounded-md border border-[#454545] bg-[#303030] overflow-hidden"
    >
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        aria-controls="seo-content-panel"
        data-testid="seo-accordion-toggle"
        className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left bg-[#303030] hover:bg-[#363636] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#55B985]"
      >
        <h2 className="font-heading text-sm sm:text-[15px] font-extrabold text-white tracking-tight">
          {SEO_ACCORDION_TITLE}
        </h2>
        <ChevronDown
          className={`w-5 h-5 text-[#B5B5B5] shrink-0 transition-transform duration-200 ${
            expanded ? 'rotate-180 text-[#55B985]' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Smooth grid-row expand/collapse animation */}
      <div
        id="seo-content-panel"
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
          expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-[#454545] bg-[#262626] px-4 py-4 max-h-[340px] overflow-y-auto wazir-scroll space-y-4 text-xs sm:text-[13px] text-[#C7C7C7] leading-relaxed">
            {SEO_CONTENT_BLOCKS.map((block, index) => (
              <div key={block.heading} className={index > 0 ? 'pt-3 border-t border-[#383838]' : ''}>
                <h3 className="font-heading text-sm font-bold text-white mb-1.5">
                  {block.heading}
                </h3>
                {block.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className={pIdx > 0 ? 'mt-2' : ''}>
                    {p}
                  </p>
                ))}
                {block.bullets && (
                  <ul className="mt-2 space-y-1.5 pl-4 list-disc text-[#D1D5DB]">
                    {block.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
