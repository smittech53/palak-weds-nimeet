import React, { useRef } from 'react';
import { motion, MotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { FAMonogram, TornPaperEdge } from './RoyalOrnaments';
import { ButterflyPhotoMedallion } from './GoldenButterflyMedallion';

interface MandapHeroProps {
  isRevealed: boolean;
  onScrollDown: () => void;
}

interface FloatingPetal {
  id: number;
  leftPct: number;
  widthPx: number;
  heightPx: number;
  color: string;
  durationSec: number;
  delaySec: number;
  driftPx: number;
  rotDeg: number;
  opacity: number;
}

interface ButterflyFlightPath {
  opacityInput: [number, number, number, number];
  opacityOutput: [number, number, number, number];
  posInput: [number, number, number];
  xOutput: [number, number, number];
  yOutput: [number, number, number];
  scaleOutput: [number, number, number];
  tiltDeg: number;
  flapDuration: number;
  swayDuration: number;
  dotInput: [number, number, number];
  dotOutput: [number, number, number];
}

// Soft drifting rose-burgundy and antique-gold petals matching the reference video
const DRIFTING_PETALS: FloatingPetal[] = [
  { id: 1, leftPct: 11, widthPx: 7, heightPx: 14, color: '#C6747D', durationSec: 11.5, delaySec: -2.0, driftPx: 26, rotDeg: 210, opacity: 0.72 },
  { id: 2, leftPct: 24, widthPx: 6, heightPx: 11, color: '#D7AE61', durationSec: 13.0, delaySec: -6.2, driftPx: -22, rotDeg: -260, opacity: 0.78 },
  { id: 3, leftPct: 36, widthPx: 8, heightPx: 15, color: '#B85D69', durationSec: 10.8, delaySec: -4.1, driftPx: 18, rotDeg: 190, opacity: 0.68 },
  { id: 4, leftPct: 49, widthPx: 5, heightPx: 10, color: '#DFBC74', durationSec: 12.4, delaySec: -8.5, driftPx: -16, rotDeg: 280, opacity: 0.75 },
  { id: 5, leftPct: 62, widthPx: 7, heightPx: 13, color: '#C97B83', durationSec: 11.8, delaySec: -1.4, driftPx: 24, rotDeg: -220, opacity: 0.7 },
  { id: 6, leftPct: 76, widthPx: 6, heightPx: 12, color: '#D4A757', durationSec: 10.2, delaySec: -5.3, driftPx: -28, rotDeg: 240, opacity: 0.76 },
  { id: 7, leftPct: 88, widthPx: 8, heightPx: 14, color: '#B55B68', durationSec: 13.6, delaySec: -9.0, driftPx: -20, rotDeg: -195, opacity: 0.66 },
  { id: 8, leftPct: 17, widthPx: 5, heightPx: 10, color: '#E2C07A', durationSec: 14.2, delaySec: -10.5, driftPx: 30, rotDeg: 310, opacity: 0.7 },
  { id: 9, leftPct: 44, widthPx: 7, heightPx: 12, color: '#C8727B', durationSec: 12.8, delaySec: -3.2, driftPx: -24, rotDeg: -250, opacity: 0.62 },
  { id: 10, leftPct: 68, widthPx: 6, heightPx: 11, color: '#CFA04E', durationSec: 11.1, delaySec: -7.4, driftPx: 20, rotDeg: 225, opacity: 0.74 },
  { id: 11, leftPct: 83, widthPx: 5, heightPx: 9, color: '#D98C93', durationSec: 13.4, delaySec: -4.8, driftPx: -18, rotDeg: 270, opacity: 0.68 },
  { id: 12, leftPct: 30, widthPx: 6, heightPx: 12, color: '#D7AE61', durationSec: 12.0, delaySec: -11.2, driftPx: 22, rotDeg: -230, opacity: 0.72 },
];

// Continuous overlapping flight arcs for 4 golden butterfly photo medallions (hidden at scroll=0)
const BUTTERFLY_PATHS: ButterflyFlightPath[] = [
  {
    // #1: Rises from lower-right once scrolling begins, blooms center, exits upper-left
    opacityInput: [0.05, 0.13, 0.25, 0.34],
    opacityOutput: [0, 1, 1, 0],
    posInput: [0.05, 0.19, 0.34],
    xOutput: [92, 0, -104],
    yOutput: [190, -10, -172],
    scaleOutput: [0.72, 1.08, 0.82],
    tiltDeg: -15,
    flapDuration: 0.58,
    swayDuration: 4.2,
    dotInput: [0.05, 0.19, 0.34],
    dotOutput: [0.75, 1.35, 0.75],
  },
  {
    // #2: Glides continuously from lower-left across center, exits upper-right
    opacityInput: [0.26, 0.35, 0.47, 0.56],
    opacityOutput: [0, 1, 1, 0],
    posInput: [0.26, 0.41, 0.56],
    xOutput: [-94, 4, 102],
    yOutput: [175, -14, -170],
    scaleOutput: [0.72, 1.1, 0.82],
    tiltDeg: 14,
    flapDuration: 0.63,
    swayDuration: 4.5,
    dotInput: [0.26, 0.41, 0.56],
    dotOutput: [0.75, 1.35, 0.75],
  },
  {
    // #3: Flutters from lower-right across center, exits upper-left
    opacityInput: [0.48, 0.57, 0.69, 0.78],
    opacityOutput: [0, 1, 1, 0],
    posInput: [0.48, 0.63, 0.78],
    xOutput: [96, -4, -102],
    yOutput: [172, -12, -168],
    scaleOutput: [0.72, 1.09, 0.82],
    tiltDeg: -13,
    flapDuration: 0.6,
    swayDuration: 4.3,
    dotInput: [0.48, 0.63, 0.78],
    dotOutput: [0.75, 1.35, 0.75],
  },
  {
    // #4: Final butterfly enters from lower-left and settles luminously at center
    opacityInput: [0.7, 0.79, 0.93, 1],
    opacityOutput: [0, 1, 1, 0.94],
    posInput: [0.7, 0.85, 1],
    xOutput: [-88, 0, 4],
    yOutput: [156, -12, -24],
    scaleOutput: [0.74, 1.06, 0.98],
    tiltDeg: 11,
    flapDuration: 0.61,
    swayDuration: 4.5,
    dotInput: [0.7, 0.85, 1],
    dotOutput: [0.75, 1.35, 1.15],
  },
];

interface ScrollButterflyItemProps {
  progress: MotionValue<number>;
  path: ButterflyFlightPath;
  src: string;
  alt: string;
  objectPosition: string;
}

const ScrollButterflyItem: React.FC<ScrollButterflyItemProps> = ({
  progress,
  path,
  src,
  alt,
  objectPosition,
}) => {
  const opacity = useTransform(progress, path.opacityInput, path.opacityOutput);
  const x = useTransform(progress, path.posInput, path.xOutput);
  const y = useTransform(progress, path.posInput, path.yOutput);
  const scale = useTransform(progress, path.posInput, path.scaleOutput);

  return (
    <motion.div
      style={{ opacity, x, y, scale }}
      className="absolute will-change-transform"
    >
      <ButterflyPhotoMedallion
        src={src}
        alt={alt}
        objectPosition={objectPosition}
        sizeClass="h-[164px] w-[164px] sm:h-[184px] sm:w-[184px]"
        butterflySizeClass="h-[68px] w-[68px] sm:h-[76px] sm:w-[76px]"
        butterflyTiltDeg={path.tiltDeg}
        flapDuration={path.flapDuration}
        swayDuration={path.swayDuration}
        threadHeightClass="h-7 sm:h-8"
      />
    </motion.div>
  );
};

const ScrollDiamondMarker: React.FC<{
  progress: MotionValue<number>;
  input: [number, number, number];
  output: [number, number, number];
}> = ({ progress, input, output }) => {
  const scale = useTransform(progress, input, output);
  return <motion.span style={{ scale }} className="h-1.5 w-1.5 rotate-45 bg-[#A67936]" />;
};

export const MandapHero: React.FC<MandapHeroProps> = ({ isRevealed, onScrollDown }) => {
  const { invocations, couple, dates, venue, assets } = WEDDING_CONFIG;
  const scrollTrackRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ['start start', 'end end'],
  });

  // Smooth spring removes mouse-wheel stepping for cinematic silkiness
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.0008,
  });

  // Layer 1: Hero Couple Photograph subtle cinematic zoom
  const heroPhotoScale = useTransform(smoothProgress, [0, 0.9], [1, 1.1]);

  // Layer 2: Dreamy Warm Cream Parchment Veil dissolving hero photo into next parchment screen
  const parchmentVeilOpacity = useTransform(
    smoothProgress,
    [0, 0.1, 0.36, 0.72, 0.9],
    [0, 0.12, 0.46, 0.82, 0.98],
  );

  // Layer 3: Crystal-clear Hero Title Header (fades gently upward once user scrolls)
  const heroTitleOpacity = useTransform(smoothProgress, [0, 0.07, 0.16], [1, 0.92, 0]);
  const heroTitleY = useTransform(smoothProgress, [0, 0.16], [0, -34]);

  // Subtle 4-diamond scroll memory indicators while gliding continuously through all 4 butterflies
  const dotBarOpacity = useTransform(smoothProgress, [0.06, 0.13, 0.93, 1], [0, 1, 1, 0]);

  return (
    <div id="hero" className="relative w-full overflow-x-clip">
      {/* PART A: Full-Bleed Couple Hero + Continuous 4-Butterfly Scroll Transition */}
      <div ref={scrollTrackRef} className="relative h-[335vh] w-full">
        <section className="sticky top-0 flex h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#2A050D]">
          {/* Layer 1: Full-Bleed Uploaded Couple Home Screen Photograph */}
          <motion.div
            style={{ scale: heroPhotoScale }}
            className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
          >
            <img
              src={assets.heroCouplePhoto}
              alt="Palak and Nimeet walking gracefully down a staircase under warm golden lights"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-[50%_26%] select-none"
            />
          </motion.div>

          {/* Refined Deep Burgundy Velvet Top Scrim ensuring razor-sharp contrast for couple names */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[38%] bg-gradient-to-b from-[#24040B]/88 via-[#3B0814]/54 to-transparent"
          />

          {/* Subtle Bottom Deep Burgundy Mist for KEEP SCROLLING legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] bg-gradient-to-t from-[#24040B]/78 via-[#350711]/35 to-transparent"
          />

          {/* Layer 2: Dreamy Warm Cream Parchment Veil (#FBF3E4) fading in on scroll */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: parchmentVeilOpacity }}
            className="royal-parchment-bg pointer-events-none absolute inset-0 z-10"
          />

          {/* Layer 3: Gently Drifting Rose-Burgundy & Antique-Gold Petals */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
          >
            {DRIFTING_PETALS.map((petal) => (
              <span
                key={petal.id}
                className="royal-petal-drift absolute top-0 rounded-[50%_50%_50%_50%/68%_68%_32%_32%]"
                style={
                  {
                    left: `${petal.leftPct}%`,
                    width: `${petal.widthPx}px`,
                    height: `${petal.heightPx}px`,
                    backgroundColor: petal.color,
                    '--petal-duration': `${petal.durationSec}s`,
                    '--petal-delay': `${petal.delaySec}s`,
                    '--petal-drift': `${petal.driftPx}px`,
                    '--petal-rot': `${petal.rotDeg}deg`,
                    '--petal-opacity': petal.opacity,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          {/* Layer 4: Crystal-Clear Invocations & Bride / Groom Names Header */}
          <motion.header
            style={{ opacity: heroTitleOpacity, y: heroTitleY }}
            className="relative z-30 flex flex-col items-center px-4 pt-7 text-center sm:px-6 sm:pt-9"
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full flex-col items-center"
            >
              {/* Auspicious Invocations (padded to stay clear of sticky top-right sound button) */}
              <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 px-10 font-devanagari text-[12px] font-medium tracking-[0.04em] text-[#F2D492] drop-shadow-[0_1px_6px_rgba(20,2,6,0.85)] sm:text-[13px]">
                <span>{invocations.line1}</span>
                <span aria-hidden="true" className="text-[#D7B26B]/80">
                  ✦
                </span>
                <span>{invocations.line2}</span>
              </div>

              {/* Kicker */}
              <p className="mt-3 font-royal-display text-[10px] font-medium tracking-[0.28em] text-[#E6C682] uppercase drop-shadow-[0_1px_6px_rgba(20,2,6,0.85)] sm:text-[11px]">
                THE WEDDING OF
              </p>

              {/* Crystal-Clear 3-Line Stacked Couple Title: Palak / & / Nimeet */}
              <h1 className="mt-2 flex w-full flex-col items-center justify-center leading-none">
                <span className="font-royal-serif text-[clamp(38px,10.5vw,52px)] leading-[1.02] font-semibold tracking-[0.03em] text-[#FFF9EE] drop-shadow-[0_3px_14px_rgba(24,3,8,0.88)]">
                  {couple.bride}
                </span>
                <span className="my-0.5 font-royal-serif text-[clamp(22px,6vw,30px)] leading-none italic font-normal text-[#F0CE84] drop-shadow-[0_2px_10px_rgba(24,3,8,0.88)]">
                  &amp;
                </span>
                <span className="font-royal-serif text-[clamp(38px,10.5vw,52px)] leading-[1.02] font-semibold tracking-[0.03em] text-[#FFF9EE] drop-shadow-[0_3px_14px_rgba(24,3,8,0.88)]">
                  {couple.groom}
                </span>
              </h1>

              {/* Hairline Gold Diamond Rule & Date */}
              <div className="mt-2.5 flex items-center gap-2.5">
                <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#E6C682]/85" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#F0CE84]" />
                <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#E6C682]/85" />
              </div>

              <p className="mt-1.5 font-royal-display text-[10.5px] font-medium tracking-[0.26em] text-[#F5E4C3] uppercase drop-shadow-[0_1px_6px_rgba(20,2,6,0.9)]">
                {dates.displayShort}
              </p>
            </motion.div>
          </motion.header>

          {/* Layer 5: Scroll-Linked Golden Butterflies Carrying All 4 Circular Couple Medallions */}
          <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
            {assets.butterflyMedallions.map((medallion, i) => {
              const path = BUTTERFLY_PATHS[i];
              if (!path) return null;
              return (
                <ScrollButterflyItem
                  key={medallion.id}
                  progress={smoothProgress}
                  path={path}
                  src={medallion.src}
                  alt={medallion.alt}
                  objectPosition={medallion.objectPosition}
                />
              );
            })}
          </div>

          {/* Four subtle golden diamond markers tracking continuous progress through all 4 butterflies */}
          <div className="pointer-events-none relative z-30 flex flex-col items-center pb-[74px] sm:pb-[80px]">
            <motion.div
              aria-hidden="true"
              style={{ opacity: dotBarOpacity }}
              className="flex items-center gap-2.5"
            >
              {BUTTERFLY_PATHS.map((path, i) => (
                <ScrollDiamondMarker
                  key={i}
                  progress={smoothProgress}
                  input={path.dotInput}
                  output={path.dotOutput}
                />
              ))}
            </motion.div>
          </div>
        </section>
      </div>

      {/* PART B: Torn-Paper Transition into Deep Burgundy PN Monogram Intro */}
      <div className="relative z-20 -mt-5">
        <TornPaperEdge fill="#520D1D" position="top" />

        <section className="royal-burgundy-bg relative px-7 pt-10 pb-14 text-center text-[#FAF1E0]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto flex max-w-[380px] flex-col items-center"
          >
            <FAMonogram variant="gold" className="h-[118px] w-[118px]" />

            <p className="mt-7 font-royal-display text-[11px] font-medium tracking-[0.25em] text-[#D7B26B] uppercase">
              TOGETHER WITH OUR FAMILIES
            </p>

            <h2 className="mt-3 font-royal-serif text-[27px] leading-[1.32] font-normal text-[#FAF1E0] sm:text-[29px]">
              we invite you to celebrate our wedding
            </h2>
          </motion.div>
        </section>

        <TornPaperEdge fill="#FBF3E4" position="top" className="-mt-5" />
      </div>
    </div>
  );
};
