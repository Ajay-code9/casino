import React from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteConfig';

interface FaqAccordionProps {
  openIds: string[];
  onToggleFaq: (id: string) => void;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ openIds, onToggleFaq }) => {
  return (
    <section
      id="faqs-section"
      aria-label="FAQs-wazirwin"
      data-testid="faq-accordion-section"
      className="rounded-md border border-[#454545] bg-[#282828] overflow-hidden"
    >
      {/* Section Heading */}
      <div className="px-4 py-3 bg-[#303030] border-b border-[#454545] flex items-center justify-between gap-2">
        <h2 className="font-heading text-base font-extrabold text-white tracking-tight">
          FAQs-wazirwin
        </h2>
        <span className="text-[11px] font-medium text-[#B5B5B5]">
          {FAQ_ITEMS.length} Questions
        </span>
      </div>

      {/* Independently Expandable FAQ Items */}
      <div className="divide-y divide-[#454545]">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openIds.includes(item.id);
          return (
            <div key={item.id} className="bg-[#303030]">
              <button
                type="button"
                onClick={() => onToggleFaq(item.id)}
                aria-expanded={isOpen}
                aria-controls={`panel-${item.id}`}
                data-testid={`faq-toggle-${item.id}`}
                className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#373737] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#55B985]"
              >
                <span className="text-xs sm:text-[13px] font-bold text-white leading-snug">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-[#B5B5B5] transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#55B985]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                id={`panel-${item.id}`}
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 py-3 bg-[#242424] border-t border-[#3E3E3E] text-xs sm:text-[13px] text-[#C7C7C7] leading-relaxed">
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
