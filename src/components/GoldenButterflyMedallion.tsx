import React, { useId } from 'react';
import { motion } from 'framer-motion';

interface GoldenButterflySvgProps {
  className?: string;
  flapDuration?: number;
  tiltDeg?: number;
}

/**
 * Luminous golden fairy butterfly inspired by the reference video:
 * glowing amber-gold veined wings with realistic rhythmic flutter and stardust motes.
 */
export const GoldenButterflySvg: React.FC<GoldenButterflySvgProps> = ({
  className = 'h-16 w-16',
  flapDuration = 0.62,
  tiltDeg = -14,
}) => {
  const uid = useId().replace(/:/g, '');
  const wingPrimaryId = `wingGoldPrimary-${uid}`;
  const wingLowerId = `wingGoldLower-${uid}`;
  const wingEdgeId = `wingEdgeGlow-${uid}`;

  return (
    <div
      className={`relative select-none ${className}`}
      style={{ transform: `rotate(${tiltDeg}deg)` }}
    >
      {/* Radiant golden halo behind butterfly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full blur-md"
        style={{
          background:
            'radial-gradient(circle, rgba(255,223,138,0.68) 0%, rgba(214,146,45,0.34) 48%, transparent 76%)',
        }}
      />

      {/* Twinkling gold stardust motes around wings */}
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [0.3, 1, 0.3], scale: [0.7, 1.25, 0.7] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-1 left-2 h-1.5 w-1.5 rounded-full bg-[#FFF4C8] shadow-[0_0_8px_#F6C862]"
      />
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [0.2, 0.95, 0.2], scale: [0.6, 1.2, 0.6] }}
        transition={{ duration: 2.2, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-3 -right-1 h-1 w-1 rounded-full bg-[#FDE49E] shadow-[0_0_6px_#E6A83A]"
      />
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [0.25, 0.9, 0.25], scale: [0.7, 1.15, 0.7] }}
        transition={{ duration: 1.9, delay: 1.1, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-1 -left-1 h-1 w-1 rounded-full bg-[#FBE097] shadow-[0_0_6px_#D9942A]"
      />

      <svg
        viewBox="0 0 120 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-full w-full drop-shadow-[0_4px_12px_rgba(224,160,52,0.75)]"
      >
        <defs>
          <radialGradient id={wingPrimaryId} cx="35%" cy="35%" r="75%">
            <stop offset="0%" stopColor="#FFF7D6" />
            <stop offset="32%" stopColor="#F5CA68" />
            <stop offset="72%" stopColor="#CD7E20" />
            <stop offset="100%" stopColor="#7C3B0B" />
          </radialGradient>
          <radialGradient id={wingLowerId} cx="45%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FFEFA8" />
            <stop offset="45%" stopColor="#E6A63A" />
            <stop offset="85%" stopColor="#AE5E14" />
            <stop offset="100%" stopColor="#6D2F08" />
          </radialGradient>
          <linearGradient id={wingEdgeId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF9DF" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#F0BC52" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#A65514" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* Left Wing Pair (flaps inward toward spine x=60) */}
        <motion.g
          style={{ transformOrigin: '60px 58px' }}
          animate={{ scaleX: [1, 0.34, 1], rotate: [0, 4, 0] }}
          transition={{ duration: flapDuration, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Upper Left Forewing */}
          <path
            d="M58 55 C47 26, 20 8, 10 20 C3 29, 12 49, 27 57 C38 63, 50 61, 58 58 Z"
            fill={`url(#${wingPrimaryId})`}
            stroke={`url(#${wingEdgeId})`}
            strokeWidth="1.2"
          />
          {/* Filigree Vein Highlights */}
          <path
            d="M55 54 C42 38, 28 24, 15 23 M53 55 C39 45, 24 38, 13 37 M52 57 C40 53, 27 50, 21 51"
            stroke="#FFF4CC"
            strokeOpacity="0.62"
            strokeWidth="0.85"
            strokeLinecap="round"
          />
          <circle cx="23" cy="27" r="2.2" fill="#FFF8DC" fillOpacity="0.82" />
          <circle cx="17" cy="36" r="1.5" fill="#FFF4CC" fillOpacity="0.72" />

          {/* Lower Left Hindwing */}
          <path
            d="M58 60 C44 63, 23 70, 22 85 C21 97, 36 101, 46 91 C53 84, 57 72, 58 63 Z"
            fill={`url(#${wingLowerId})`}
            stroke={`url(#${wingEdgeId})`}
            strokeWidth="1.1"
          />
          <path
            d="M55 64 C44 71, 33 79, 28 86 M54 67 C47 77, 42 84, 38 89"
            stroke="#FFF2C2"
            strokeOpacity="0.52"
            strokeWidth="0.75"
            strokeLinecap="round"
          />
          <circle cx="33" cy="87" r="1.6" fill="#FFF8DC" fillOpacity="0.78" />
        </motion.g>

        {/* Right Wing Pair (mirrored flap toward spine x=60) */}
        <motion.g
          style={{ transformOrigin: '60px 58px' }}
          animate={{ scaleX: [1, 0.34, 1], rotate: [0, -4, 0] }}
          transition={{ duration: flapDuration, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Upper Right Forewing */}
          <path
            d="M62 55 C73 26, 100 8, 110 20 C117 29, 108 49, 93 57 C82 63, 70 61, 62 58 Z"
            fill={`url(#${wingPrimaryId})`}
            stroke={`url(#${wingEdgeId})`}
            strokeWidth="1.2"
          />
          <path
            d="M65 54 C78 38, 92 24, 105 23 M67 55 C81 45, 96 38, 107 37 M68 57 C80 53, 93 50, 99 51"
            stroke="#FFF4CC"
            strokeOpacity="0.62"
            strokeWidth="0.85"
            strokeLinecap="round"
          />
          <circle cx="97" cy="27" r="2.2" fill="#FFF8DC" fillOpacity="0.82" />
          <circle cx="103" cy="36" r="1.5" fill="#FFF4CC" fillOpacity="0.72" />

          {/* Lower Right Hindwing */}
          <path
            d="M62 60 C76 63, 97 70, 98 85 C99 97, 84 101, 74 91 C67 84, 63 72, 62 63 Z"
            fill={`url(#${wingLowerId})`}
            stroke={`url(#${wingEdgeId})`}
            strokeWidth="1.1"
          />
          <path
            d="M65 64 C76 71, 87 79, 92 86 M66 67 C73 77, 78 84, 82 89"
            stroke="#FFF2C2"
            strokeOpacity="0.52"
            strokeWidth="0.75"
            strokeLinecap="round"
          />
          <circle cx="87" cy="87" r="1.6" fill="#FFF8DC" fillOpacity="0.78" />
        </motion.g>

        {/* Delicate Glowing Thorax & Antennae */}
        <path
          d="M58 46 C55 37, 49 32, 46 30"
          stroke="#FFE6A1"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M62 46 C65 37, 71 32, 74 30"
          stroke="#FFE6A1"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <circle cx="46" cy="30" r="1.2" fill="#FFF7D6" />
        <circle cx="74" cy="30" r="1.2" fill="#FFF7D6" />
        <ellipse cx="60" cy="59" rx="2.6" ry="14" fill="#7D3E0D" stroke="#F8D57E" strokeWidth="0.85" />
        <circle cx="60" cy="46" r="2.4" fill="#FCE094" />
      </svg>
    </div>
  );
};

interface ButterflyPhotoMedallionProps {
  src: string;
  alt: string;
  objectPosition?: string;
  sizeClass?: string;
  butterflySizeClass?: string;
  butterflyTiltDeg?: number;
  flapDuration?: number;
  swayDuration?: number;
  threadHeightClass?: string;
}

/**
 * Suspended circular golden-rimmed couple photograph carried by a fluttering golden butterfly
 * on a delicate luminous gold filament thread, matching the magical reference video motif.
 */
export const ButterflyPhotoMedallion: React.FC<ButterflyPhotoMedallionProps> = ({
  src,
  alt,
  objectPosition = '50% 22%',
  sizeClass = 'h-[132px] w-[132px] sm:h-[148px] sm:w-[148px]',
  butterflySizeClass = 'h-[58px] w-[58px] sm:h-[66px] sm:w-[66px]',
  butterflyTiltDeg = -14,
  flapDuration = 0.62,
  swayDuration = 4.4,
  threadHeightClass = 'h-7 sm:h-8',
}) => {
  return (
    <motion.div
      animate={{ rotate: [-1.8, 1.8, -1.8] }}
      transition={{ duration: swayDuration, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '50% 10%' }}
      className="flex flex-col items-center select-none"
    >
      {/* Fluttering Golden Butterfly carrying the thread */}
      <motion.div
        animate={{ y: [-3, 3, -3] }}
        transition={{ duration: swayDuration * 0.72, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-20 -mb-2"
      >
        <GoldenButterflySvg
          className={butterflySizeClass}
          flapDuration={flapDuration}
          tiltDeg={butterflyTiltDeg}
        />
      </motion.div>

      {/* Delicate luminous gold filament connecting butterfly to medallion */}
      <div
        aria-hidden="true"
        className={`relative z-10 w-[1.5px] bg-gradient-to-b from-[#FFF3C4] via-[#E5B85B] to-[#EED28C] shadow-[0_0_8px_rgba(244,202,108,0.85)] ${threadHeightClass}`}
      />

      {/* Luminous Circular Gold-Rimmed Couple Photo Medallion */}
      <div className={`relative rounded-full p-[3px] ${sizeClass}`}>
        {/* Outer soft golden aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-full opacity-80 blur-md"
          style={{
            background:
              'radial-gradient(circle, rgba(246,208,118,0.62) 0%, rgba(196,136,44,0.22) 60%, transparent 78%)',
          }}
        />

        {/* Outer metallic gold ring */}
        <div
          className="relative h-full w-full overflow-hidden rounded-full border-[2.5px] border-[#F3D895] bg-[#3D0714] shadow-[0_0_24px_rgba(235,186,90,0.62),0_14px_30px_rgba(28,3,9,0.48)]"
        >
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
            style={{ objectPosition }}
          />
          {/* Subtle inner champagne rim glint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-[#FFF6D6]/65"
          />
        </div>

        {/* Tiny golden clasp bead where filament meets ring */}
        <span
          aria-hidden="true"
          className="absolute -top-[2px] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full border border-[#FFF7D6] bg-[#E8B858] shadow-[0_0_8px_#F8D784]"
        />
      </div>
    </motion.div>
  );
};
