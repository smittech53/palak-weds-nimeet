import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronsLeft, ChevronsRight } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { FAMonogram } from './RoyalOrnaments';

export const StoryPolaroidStack: React.FC = () => {
  const photos = WEDDING_CONFIG.storyMoments;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const turnPhoto = (step: number) => {
    setDirection(step >= 0 ? 1 : -1);
    setActiveIndex((prev) => (prev + step + photos.length) % photos.length);
  };

  const current = photos[activeIndex];
  const nextUp = photos[(activeIndex + 1) % photos.length];

  return (
    <section id="story" className="overflow-hidden px-6 pt-12 pb-16 text-center">
      <p className="font-royal-display text-[10.5px] font-medium tracking-[0.28em] text-[#A47733] uppercase">
        OUR STORY
      </p>
      <h2 className="mt-2 font-royal-serif text-[40px] leading-[1.1] font-normal text-[#7E5226] sm:text-[44px]">
        Our Favourite
        <br />
        Moments
      </h2>
      <p className="mt-3 font-royal-serif text-[17px] italic text-[#9A7139]">
        Swipe left or right to turn the photo
      </p>

      {/* << ⊙ >> Interactive Turn Controls matching 00:36 */}
      <div className="mt-3 flex items-center justify-center gap-4 text-[#A47733]">
        <button
          type="button"
          onClick={() => turnPhoto(-1)}
          aria-label="Previous moment photo"
          className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[#A47733]/10"
        >
          <ChevronsLeft className="h-4 w-4 stroke-[1.6]" />
        </button>
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#C6A267]">
          <span className="h-2 w-2 rounded-full bg-[#A47733]" />
        </span>
        <button
          type="button"
          onClick={() => turnPhoto(1)}
          aria-label="Next moment photo"
          className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[#A47733]/10"
        >
          <ChevronsRight className="h-4 w-4 stroke-[1.6]" />
        </button>
      </div>

      {/* Stacked Deckled Polaroid Frame Pinned by Crimson FA Wax Seal (00:36 - 00:41) */}
      <div className="relative mx-auto mt-8 max-w-[340px] pt-6">
        {/* Sculpted Deep Crimson Wax Seal Pinned at Top Center */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 z-30 -translate-x-1/2"
        >
          <div
            className="flex h-[68px] w-[68px] items-center justify-center rounded-full"
            style={{
              background:
                'radial-gradient(circle at 30% 28%, #B42337 0%, #861124 55%, #580915 100%)',
              boxShadow:
                '0 8px 18px rgba(45, 5, 13, 0.48), inset 0 2px 4px rgba(255, 198, 206, 0.35), inset 0 -4px 8px rgba(34, 3, 9, 0.55)',
            }}
          >
            <div
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full"
              style={{
                background:
                  'radial-gradient(circle at 68% 68%, #9B172B 0%, #730E1E 70%, #520814 100%)',
                boxShadow:
                  'inset 0 2px 5px rgba(34, 3, 9, 0.6), inset 0 -1px 3px rgba(242, 165, 174, 0.25)',
              }}
            >
              <FAMonogram variant="embossed-crimson" className="h-[30px] w-[30px]" />
            </div>
          </div>
        </div>

        {/* Interactive Card Deck */}
        <div className="relative h-[400px] w-full">
          {/* Next Card Peeking Underneath with Subtle Angle */}
          <div
            aria-hidden="true"
            style={{ transform: `rotate(${nextUp.tiltDeg * 1.4}deg)` }}
            className="deckled-paper-card absolute inset-0 rounded-[4px] p-3 pb-8 opacity-85 transition-transform duration-500"
          >
            <div className="h-full w-full overflow-hidden bg-[#E8DAC2]">
              <img
                src={nextUp.src}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover opacity-75"
              />
            </div>
          </div>

          {/* Active Swipeable Top Polaroid Card */}
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 90, rotate: direction * 7 }}
              animate={{ opacity: 1, x: 0, rotate: current.tiltDeg }}
              exit={{ opacity: 0, x: direction * -130, rotate: direction * -10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.45}
              onDragEnd={(_, info) => {
                if (info.offset.x < -55) turnPhoto(1);
                else if (info.offset.x > 55) turnPhoto(-1);
              }}
              onClick={() => turnPhoto(1)}
              className="deckled-paper-card absolute inset-0 z-10 cursor-grab rounded-[4px] p-3 pb-8 active:cursor-grabbing select-none"
            >
              <div className="h-full w-full overflow-hidden bg-[#E8DAC2]">
                <img
                  src={current.src}
                  alt={current.alt}
                  referrerPolicy="no-referrer"
                  className="pointer-events-none h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Poetic Italic Caption underneath Polaroid matching 00:37 - 00:41 */}
        <div className="mt-7 min-h-[34px]">
          <AnimatePresence mode="wait">
            <motion.p
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="font-royal-serif text-[20px] italic text-[#8D6434]"
            >
              {current.caption}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
