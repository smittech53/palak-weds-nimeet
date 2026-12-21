import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { WEDDING_CONFIG, WeddingFunctionId } from '../config/weddingConfig';
import { DiamondDivider, TornPaperEdge } from './RoyalOrnaments';

import mehndiCouture from '../assets/images/dresscode_mehndi_green_1797665922970.jpg';
import carnivalCouture from '../assets/images/dresscode_carnival_models_1797865972979.jpg';
import bollywoodCouture from '../assets/images/dresscode_galaxy_models_1797865974656.jpg';
import mandapCouture from '../assets/images/dresscode_muhrat_models_1797865977129.jpg';
import weddingCouture from '../assets/images/dresscode_wedding_models_1797865975580.jpg';

const COUTURE_PLATES: Record<WeddingFunctionId, { src: string; alt: string }> = {
  mehndi: {
    src: mehndiCouture,
    alt: 'Mehndi couture lookbook: All Green Color for Mens Wardrobe and Ladies Wardrobe',
  },
  carnival: {
    src: carnivalCouture,
    alt: 'Carnival couture lookbook: Pastel Color Kurta for Men and Pastel Indo Western for Ladies',
  },
  'bollywood-night': {
    src: bollywoodCouture,
    alt: 'Galaxy Night couture lookbook: Black Tuxedo for Men and Black Indo Western for Ladies',
  },
  'mandap-muhrat': {
    src: mandapCouture,
    alt: 'Mandap Muhrat couture lookbook: Koti and Kurta for Men and Kanjivaram Saree for Ladies',
  },
  wedding: {
    src: weddingCouture,
    alt: 'Wedding couture lookbook: Royal Jodhpuri for Men and Heritage Silk Saree for Ladies',
  },
};

/** Ornate gold corner ornament matching the Royal Celebrations folio frames */
const GoldCornerAccent: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none h-6 w-6 ${className}`}
  >
    <path
      d="M2 30 V7 C2 4.2 4.2 2 7 2 H30"
      stroke="#E6C987"
      strokeWidth="1.2"
      strokeOpacity="0.82"
    />
    <path
      d="M6.5 23.5 V10 C6.5 8 8 6.5 10 6.5 H23.5"
      stroke="#D7B26B"
      strokeWidth="0.75"
      strokeOpacity="0.5"
    />
    <circle cx="5" cy="5" r="1.4" fill="#F0D395" />
  </svg>
);

interface DressCodeCarouselProps {
  selectedFunctionId?: WeddingFunctionId;
  selectionTick?: number;
}

export const DressCodeCarousel: React.FC<DressCodeCarouselProps> = ({
  selectedFunctionId,
  selectionTick = 0,
}) => {
  const slides = WEDDING_CONFIG.dressCode;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const lastProcessedTickRef = useRef(0);

  useEffect(() => {
    if (!selectedFunctionId || selectionTick === lastProcessedTickRef.current) return;
    lastProcessedTickRef.current = selectionTick;
    const targetIdx = slides.findIndex((s) => s.id === selectedFunctionId);
    if (targetIdx !== -1) {
      setIndex((prev) => {
        if (prev !== targetIdx) {
          setDirection(targetIdx > prev ? 1 : -1);
        }
        return targetIdx;
      });
    }
  }, [selectedFunctionId, selectionTick, slides]);

  const go = (next: number) => {
    const normalized = (next + slides.length) % slides.length;
    setDirection(next >= index ? 1 : -1);
    setIndex(normalized);
  };

  const active = slides[index];
  const plate = COUTURE_PLATES[active.id];

  return (
    <div id="dress-code" className="relative w-full">
      <TornPaperEdge fill="#520D1D" position="top" />

      <section className="royal-burgundy-bg relative overflow-hidden px-4 pt-12 pb-16 text-center text-[#FAF1E0]">
        {/* Regal Section Header */}
        <p className="font-royal-display text-[10.5px] font-medium tracking-[0.28em] text-[#D7B26B] uppercase">
          WHAT TO WEAR
        </p>
        <h2 className="mt-2 font-royal-serif text-[42px] leading-tight font-normal text-[#FAF1E0] sm:text-[46px]">
          Dress Code
        </h2>
        <p className="mt-1 font-royal-display text-[9.5px] font-medium tracking-[0.26em] text-[#E6CE9E]/85 uppercase">
          FOR OUR CELEBRATIONS
        </p>
        <DiamondDivider withLines light className="my-4" />

        {/* Interactive 5-Function Gold-Bordered Royal Selector Strip */}
        <div
          role="tablist"
          aria-label="Select celebration dress code"
          className="mx-auto mt-3 grid max-w-[440px] grid-cols-5 border border-[#D7B26B]/40 bg-[#3B0613]/70 p-1 shadow-[0_10px_24px_rgba(14,1,5,0.4)]"
        >
          {slides.map((slide, i) => {
            const isCurrent = i === index;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => go(i)}
                className={`min-h-[38px] px-1 font-royal-display text-[8px] font-semibold tracking-[0.11em] uppercase transition-all focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#E6C987] sm:text-[8.5px] ${
                  isCurrent
                    ? 'bg-gradient-to-b from-[#E7C882] to-[#C29346] text-[#3B0613] shadow-[0_2px_10px_rgba(230,201,135,0.35)]'
                    : 'text-[#E6CE9E]/80 hover:bg-[#520D1D]/80 hover:text-[#FFF8EC]'
                }`}
              >
                {slide.shortTabLabel}
              </button>
            );
          })}
        </div>

        {/* Luxury Royal Couture Atelier Lookbook Folio Card */}
        <div className="relative mx-auto mt-6 max-w-[436px]">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.article
              key={active.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -36 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={(_, info) => {
                if (info.offset.x < -45) go(index + 1);
                else if (info.offset.x > 45) go(index - 1);
              }}
              className="relative cursor-grab rounded-[6px] border border-[#D7B26B]/55 bg-gradient-to-b from-[#4A0A19] via-[#3F0714] to-[#340510] p-[9px] shadow-[0_24px_56px_rgba(12,1,4,0.58)] active:cursor-grabbing select-none"
            >
              {/* Inner Gold Foil Frame */}
              <div className="relative rounded-[3px] border border-[#D7B26B]/35 px-3.5 pt-5 pb-6 sm:px-5 sm:pt-6">
                <GoldCornerAccent className="absolute top-1.5 left-1.5" />
                <GoldCornerAccent className="absolute top-1.5 right-1.5 scale-x-[-1]" />
                <GoldCornerAccent className="absolute bottom-1.5 left-1.5 scale-y-[-1]" />
                <GoldCornerAccent className="absolute right-1.5 bottom-1.5 scale-x-[-1] scale-y-[-1]" />

                {/* Ceremony Header */}
                <div className="flex flex-col items-center">
                  <span className="font-royal-display text-[9.5px] font-medium tracking-[0.24em] text-[#D7B26B] uppercase">
                    {active.dayLabel}
                  </span>
                  <h3 className="mt-1 font-royal-display text-[21px] font-semibold tracking-[0.18em] text-[#FFF7E8] uppercase sm:text-[23px]">
                    {active.eventLabel}
                  </h3>
                  <p className="mt-1 font-royal-serif text-[16px] italic text-[#E8CE97]">
                    {active.tagline}
                  </p>
                </div>

                {/* Bespoke Fine-Art Couture Lookbook Plate (Left: Mens, Right: Ladies) */}
                <div className="relative mt-4 overflow-hidden rounded-[5px] border-[1.5px] border-[#E6C987]/65 bg-[#FBF3E4] p-[4px] shadow-[0_14px_34px_rgba(12,1,4,0.52)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[3px] bg-[#FBF3E4]">
                    <img
                      src={plate.src}
                      alt={plate.alt}
                      draggable={false}
                      referrerPolicy="no-referrer"
                      className="h-full w-full scale-[1.03] object-cover"
                    />
                    {/* Subtle Inner Antique Gold Rim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C59B52]/45"
                    />
                  </div>

                  {/* Subtle Side Navigation Chevrons Framed Gracefully Over Plate Edges */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      go(index - 1);
                    }}
                    aria-label="Previous ceremony dress code"
                    className="absolute top-1/2 left-2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E6C987]/65 bg-[#3B0613]/80 text-[#FAF1E0] shadow-md backdrop-blur-[2px] transition-all hover:scale-105 hover:bg-[#520D1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C987]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      go(index + 1);
                    }}
                    aria-label="Next ceremony dress code"
                    className="absolute top-1/2 right-2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E6C987]/65 bg-[#3B0613]/80 text-[#FAF1E0] shadow-md backdrop-blur-[2px] transition-all hover:scale-105 hover:bg-[#520D1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C987]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Structured Luxury Men's Wardrobe & Ladies' Wardrobe Plaque */}
                <div className="mt-4 grid grid-cols-2 divide-x divide-[#D7B26B]/30 border-y border-[#D7B26B]/30 bg-[#2D040D]/65 py-3.5">
                  {/* Men's Wardrobe */}
                  <div className="flex flex-col items-center px-2.5 text-center">
                    <span className="border-b border-[#D7B26B]/45 pb-1 font-royal-display text-[8.5px] font-semibold tracking-[0.22em] text-[#E6C987] uppercase sm:text-[9px]">
                      MENS WARDROBE
                    </span>
                    <p className="mt-2 font-royal-serif text-[18px] font-semibold leading-snug text-[#FFF8EC] sm:text-[19px]">
                      {active.mensWardrobe}
                    </p>
                  </div>

                  {/* Ladies' Wardrobe */}
                  <div className="flex flex-col items-center px-2.5 text-center">
                    <span className="border-b border-[#D7B26B]/45 pb-1 font-royal-display text-[8.5px] font-semibold tracking-[0.22em] text-[#E6C987] uppercase sm:text-[9px]">
                      LADIES WARDROBE
                    </span>
                    <p className="mt-2 font-royal-serif text-[18px] font-semibold leading-snug text-[#FFF8EC] sm:text-[19px]">
                      {active.ladiesWardrobe}
                    </p>
                  </div>
                </div>

                {/* Curated Fabric Color Palette Swatches */}
                <div className="mt-4 flex flex-col items-center">
                  <span className="font-royal-display text-[8.5px] font-medium tracking-[0.25em] text-[#D7B26B]/90 uppercase">
                    CURATED PALETTE
                  </span>
                  <div className="mt-2.5 flex items-center justify-center gap-4">
                    {active.swatches.map((swatch) => (
                      <div key={swatch.hex} className="flex flex-col items-center gap-1">
                        <span
                          style={{ backgroundColor: swatch.hex }}
                          className="h-7 w-7 rounded-full border-[1.5px] border-[#E6C987]/75 shadow-[0_3px_10px_rgba(10,1,4,0.5),inset_0_1px_3px_rgba(255,255,255,0.28)]"
                          aria-label={`${swatch.name} color swatch`}
                        />
                        <span className="font-royal-serif text-[11.5px] italic text-[#E6CE9E]/85">
                          {swatch.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Delicate Gold Diamond Pagination Trail */}
        <div className="mt-6 flex items-center justify-center gap-3">
          {slides.map((slide, i) => {
            const isCurrent = i === index;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show ${slide.eventLabel} dress code`}
                className="flex h-6 w-6 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#E6C987]"
              >
                <span
                  className={`rotate-45 transition-all duration-300 ${
                    isCurrent
                      ? 'h-2.5 w-2.5 bg-[#F0D395] shadow-[0_0_8px_rgba(240,211,149,0.75)]'
                      : 'h-1.5 w-1.5 bg-[#D7B26B]/40 hover:bg-[#D7B26B]/80'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <p className="mt-2 font-royal-display text-[9px] font-medium tracking-[0.28em] text-[#D7B26B]/85 uppercase">
          SWIPE OR SELECT A CELEBRATION
        </p>
      </section>

      <TornPaperEdge fill="#FBF3E4" position="top" className="-mt-5" />
    </div>
  );
};
