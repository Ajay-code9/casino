import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/games';

interface HeroBannerProps {
  onNavigateSection: (sectionId: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onNavigateSection }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const slide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section aria-label="Featured Showcase Banner" className="relative w-full">
      <div className="relative w-full min-h-[210px] sm:min-h-0 sm:aspect-[2.15/1] rounded-[12px] overflow-hidden border border-[#3B7C57]/60 bg-gradient-to-r from-[#0E3F28] via-[#175E3D] to-[#238152] shadow-lg">
        {!failedImages[slide.id] ? (
          <img
            src={slide.image}
            alt={slide.headline}
            referrerPolicy="no-referrer"
            onError={() =>
              setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
            }
            className="absolute inset-0 w-full h-full object-cover object-right transition-opacity duration-300"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#0F492E] via-[#1C7A4D] to-[#0C3321]"
          />
        )}

        {/* Measured readability scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#09291B]/95 via-[#0E3B27]/85 sm:via-[#0E3B27]/75 to-[#09291B]/35 sm:to-transparent"
        />

        {/* Banner Content */}
        <div className="relative z-10 h-full min-h-[210px] sm:min-h-0 flex flex-col justify-center px-4 pt-4 pb-10 sm:py-6 sm:px-8 md:px-10 max-w-[92%] sm:max-w-[66%]">
          <span className="text-[11px] sm:text-xs font-heading font-semibold tracking-wide text-[#7AF0A8]">
            {slide.eyebrow}
          </span>
          <h1 className="mt-1 sm:mt-1.5 font-heading text-xl sm:text-2xl md:text-[32px] font-extrabold text-white leading-[1.15] tracking-tight text-balance drop-shadow-sm">
            {slide.headline}
          </h1>
          <p className="mt-2 hidden sm:block text-xs md:text-sm text-[#D8EDE1] leading-relaxed max-w-md">
            {slide.subheadline}
          </p>
          <div className="mt-3 sm:mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateSection(slide.targetSection)}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 sm:px-5 py-2 sm:py-2.5 rounded-md bg-[#4B9D6B] hover:bg-[#398557] text-white text-xs sm:text-sm font-heading font-bold shadow-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>{slide.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Left / Right Controls */}
        <div className="absolute right-3 bottom-2.5 z-20 flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous hero slide"
            className="w-8 h-8 rounded bg-black/55 hover:bg-black/80 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next hero slide"
            className="w-8 h-8 rounded bg-black/55 hover:bg-black/80 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute left-4 sm:left-8 bottom-3.5 z-20 flex items-center gap-1.5">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === activeIndex ? 'w-6 bg-[#5FD08B]' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
