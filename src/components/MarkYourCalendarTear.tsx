import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Calendar, Check, ChevronsRight } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { downloadWeddingCalendarIcs } from '../utils/calendar';

interface MarkYourCalendarTearProps {
  onRevealed?: () => void;
}

interface PetalBurst {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  color: string;
}

const PETALS: PetalBurst[] = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  x: ((i * 37) % 340) - 170,
  y: 70 + ((i * 53) % 190),
  size: 6 + (i % 4) * 2.5,
  delay: (i % 7) * 0.06,
  color: i % 3 === 0 ? '#E8741C' : i % 3 === 1 ? '#F29A24' : '#D95D16',
}));

export const MarkYourCalendarTear: React.FC<MarkYourCalendarTearProps> = ({
  onRevealed,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);

  // Tear progress from 0 (sealed paper) -> 1 (ripped open to reveal burgundy date band)
  const [tearProgress, setTearProgress] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [savedCalendar, setSavedCalendar] = useState(false);

  const completeTear = useCallback(() => {
    setTearProgress(1);
    setIsRevealed((prev) => {
      if (!prev) {
        onRevealed?.();
      }
      return true;
    });
  }, [onRevealed]);

  // Automatically swipe & reveal the date smoothly when the guest scrolls to this section
  const isCardInView = useInView(cardRef, { once: true, amount: 0.65 });

  useEffect(() => {
    if (!isCardInView || isRevealed) return;
    const autoSwipeTimer = window.setTimeout(() => {
      if (!draggingRef.current) {
        completeTear();
      }
    }, 450);
    return () => window.clearTimeout(autoSwipeTimer);
  }, [isCardInView, isRevealed, completeTear]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isRevealed) return;
    draggingRef.current = true;
    startXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || isRevealed || !cardRef.current) return;
    const width = Math.max(180, cardRef.current.clientWidth * 0.72);
    const delta = Math.max(0, e.clientX - startXRef.current);
    const nextProgress = Math.min(1, delta / width);
    setTearProgress(nextProgress);

    if (nextProgress >= 0.62) {
      draggingRef.current = false;
      completeTear();
    }
  };

  const handlePointerUp = () => {
    if (!draggingRef.current || isRevealed) return;
    draggingRef.current = false;
    if (tearProgress >= 0.35) {
      completeTear();
    } else {
      setTearProgress(0);
    }
  };

  const handleAddToCalendar = () => {
    downloadWeddingCalendarIcs();
    setSavedCalendar(true);
    window.setTimeout(() => setSavedCalendar(false), 3000);
  };

  const revealPercent = Math.round(tearProgress * 100);
  const showRoll = tearProgress > 0.02;

  return (
    <motion.section
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative px-6 pt-12 pb-10 text-center"
    >
      <h2 className="font-royal-display text-[22px] font-medium tracking-[0.18em] text-[#9A6F30] uppercase sm:text-[24px]">
        MARK YOUR CALENDAR
      </h2>

      {/* Interactive Paper-Tear Reveal Card (exact match to 00:09 - 00:13) */}
      <div className="relative mx-auto mt-7 max-w-[390px]">
        {/* Festive Marigold Confetti Petals Showering Upon Reveal */}
        <AnimatePresence>
          {isRevealed && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 z-30 flex justify-center overflow-visible"
            >
              {PETALS.map((petal) => (
                <motion.span
                  key={petal.id}
                  initial={{ x: petal.x * 0.3, y: -20, opacity: 0, scale: 0.5 }}
                  animate={{
                    x: petal.x,
                    y: petal.y,
                    opacity: [0, 0.95, 0.9, 0],
                    scale: [0.6, 1, 0.85],
                  }}
                  transition={{
                    duration: 1.9,
                    delay: petal.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    width: `${petal.size}px`,
                    height: `${petal.size}px`,
                    backgroundColor: petal.color,
                  }}
                  className="absolute rounded-full"
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        <div
          ref={cardRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ touchAction: isRevealed ? 'auto' : 'pan-y' }}
          className={`deckled-paper-card relative h-[228px] w-full overflow-hidden rounded-2xl select-none ${
            isRevealed ? '' : 'cursor-grab active:cursor-grabbing'
          }`}
        >
          {/* LAYER 1: Underlying Revealed Content (visible as the paper rips right) */}
          <div className="relative flex h-full w-full flex-col items-center justify-between py-5">
            <span className="font-royal-display text-[11px] font-medium tracking-[0.24em] text-[#9F7334] uppercase">
              {WEDDING_CONFIG.dates.daysOfWeek}
            </span>

            {/* Deep Burgundy Torn Middle Ribbon */}
            <div className="relative w-full">
              {/* Top ragged cream tear edge */}
              <svg
                viewBox="0 0 400 12"
                preserveAspectRatio="none"
                className="block h-[10px] w-full -mb-px"
                aria-hidden="true"
              >
                <path
                  d="M0,12 L0,6 L18,9 L36,3 L58,8 L82,2 L106,9 L134,4 L162,10 L188,3 L216,8 L242,2 L268,9 L298,4 L326,9 L356,3 L382,8 L400,5 L400,12 Z"
                  fill="#520D1D"
                />
              </svg>

              <div className="royal-burgundy-bg flex flex-col items-center justify-center px-4 py-6 text-center">
                <p className="font-royal-display text-[20px] font-medium tracking-[0.06em] whitespace-nowrap text-[#FAF1E0] sm:text-[23px]">
                  {WEDDING_CONFIG.dates.displayShort}
                </p>
              </div>

              {/* Bottom ragged cream tear edge */}
              <svg
                viewBox="0 0 400 12"
                preserveAspectRatio="none"
                className="block h-[10px] w-full -mt-px rotate-180"
                aria-hidden="true"
              >
                <path
                  d="M0,12 L0,6 L22,9 L48,3 L74,8 L104,2 L130,9 L160,4 L190,10 L218,3 L248,8 L278,2 L308,9 L336,4 L366,9 L388,4 L400,7 L400,12 Z"
                  fill="#520D1D"
                />
              </svg>
            </div>

            {/* Bottom Outlined "ADD TO CALENDAR" Button inside card */}
            <button
              type="button"
              onClick={handleAddToCalendar}
              disabled={!isRevealed}
              className="inline-flex min-h-[34px] items-center gap-2 rounded-full border border-[#C8AC7B] bg-[#FAF2E3]/90 px-4 py-1.5 font-royal-display text-[10px] font-medium tracking-[0.2em] text-[#9A6F30] uppercase transition-colors hover:bg-[#F2E3C6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A67936]"
            >
              {savedCalendar ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#520D1D]" />
                  <span>ADDED TO CALENDAR</span>
                </>
              ) : (
                <>
                  <Calendar className="h-3.5 w-3.5" />
                  <span>ADD TO CALENDAR</span>
                </>
              )}
            </button>
          </div>

          {/* LAYER 2: Sealed Cream Paper Overlay that rips cleanly from left to right */}
          <motion.div
            animate={{
              clipPath: `inset(0 0 0 ${isRevealed ? 100 : revealPercent}%)`,
            }}
            transition={{
              duration: draggingRef.current ? 0 : 1.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="deckled-paper-card absolute inset-0 z-10 flex flex-col items-center justify-center"
          >
            {/* Subtle left curled paper pull-tab hint (exact match to 00:09) */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-1/2 h-[112px] w-[26px] -translate-y-1/2 rounded-r-xl"
              style={{
                background:
                  'linear-gradient(90deg, #E5D4B6 0%, #FBF5E9 55%, #E7D8BE 100%)',
                boxShadow: '4px 0 12px rgba(62, 12, 23, 0.16)',
              }}
            />

            {/* Target dot & double chevron + SWIPE TO REVEAL */}
            <div className="flex items-center gap-2 text-[#9B6F2F]">
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#B58944]">
                <span className="h-2 w-2 rounded-full bg-[#9B6F2F]" />
              </span>
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ChevronsRight className="h-4 w-4 stroke-[1.6]" />
              </motion.span>
            </div>
            <span className="mt-3 font-royal-display text-[12px] font-medium tracking-[0.26em] text-[#7D562E] uppercase">
              SWIPE TO REVEAL
            </span>
          </motion.div>

          {/* LAYER 3: Slim 3D Curled Deep-Burgundy Paper Scroll traveling cleanly to far right edge */}
          {showRoll && (
            <motion.div
              aria-hidden="true"
              initial={{ left: '0%', opacity: 0.92 }}
              animate={{
                left: isRevealed
                  ? 'calc(100% - 20px)'
                  : `${Math.min(92, revealPercent * 0.92)}%`,
                opacity: 1,
              }}
              transition={{
                duration: draggingRef.current ? 0 : 1.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pointer-events-none absolute top-[50%] z-20 h-[108px] w-[20px] -translate-y-1/2 rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, #2D040D 0%, #6D1428 28%, #881C34 52%, #470917 82%, #24030A 100%)',
                boxShadow:
                  '-4px 3px 10px rgba(32, 4, 11, 0.45), inset 2px 0 4px rgba(247, 214, 162, 0.22)',
              }}
            >
              {/* Top & bottom spiral curl highlights */}
              <div className="mx-auto mt-1 h-[7px] w-[14px] rounded-full border border-[#FBF3E4]/35 bg-[#360611]" />
              <div className="absolute inset-x-0 bottom-1 mx-auto h-[7px] w-[14px] rounded-full border border-[#FBF3E4]/35 bg-[#360611]" />
            </motion.div>
          )}
        </div>
      </div>
    </motion.section>
  );
};
