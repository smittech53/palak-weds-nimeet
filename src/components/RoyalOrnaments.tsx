import React from 'react';
import { motion } from 'framer-motion';
import royalToranArt from '../assets/images/celebration_royal_toran_1797673533518.jpg';

/**
 * Custom gleaming interlocking "PN" monogram for Palak & Nimeet shown on the
 * wax seal, burgundy intro banner, Polaroid wax seal, and royal footer.
 */
export const FAMonogram: React.FC<{
  className?: string;
  variant?: 'gold' | 'embossed-cream' | 'embossed-crimson';
}> = ({ className = 'h-24 w-24', variant = 'gold' }) => {
  const id = `pn-grad-${variant}`;
  return (
    <svg
      viewBox="0 0 140 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="PN Wedding Monogram"
    >
      <defs>
        <linearGradient id={id} x1="15%" y1="5%" x2="85%" y2="95%">
          {variant === 'gold' && (
            <>
              <stop offset="0%" stopColor="#E6C987" />
              <stop offset="48%" stopColor="#C39449" />
              <stop offset="100%" stopColor="#946828" />
            </>
          )}
          {variant === 'embossed-cream' && (
            <>
              <stop offset="0%" stopColor="#C5AE86" />
              <stop offset="55%" stopColor="#B3986D" />
              <stop offset="100%" stopColor="#D8C39C" />
            </>
          )}
          {variant === 'embossed-crimson' && (
            <>
              <stop offset="0%" stopColor="#460814" />
              <stop offset="50%" stopColor="#6E1124" />
              <stop offset="100%" stopColor="#3B0610" />
            </>
          )}
        </linearGradient>
      </defs>

      {/* Regal Serif P */}
      <path
        d="M18 14 H56 C73 14 82 24 82 39 C82 55 71 65 54 65 H37 V98 C37 103 40 105 47 106 V108 H18 V106 C25 105 28 103 28 98 V24 C28 19 25 17 18 16 V14 Z M37 18 V61 H52 C65 61 72 52 72 39 C72 26 65 18 52 18 H37 Z"
        fill={`url(#${id})`}
      />

      {/* Graceful Interlocked Serif N */}
      <path
        d="M54 34 H66 L108 93 V42 C108 37 105 35 99 34 V32 H122 V34 C116 35 113 37 113 42 V108 H108 L64 46 V98 C64 103 67 105 73 106 V108 H50 V106 C56 105 59 103 59 98 V42 C59 38 57 36 54 35 V34 Z"
        fill={`url(#${id})`}
      />

      {/* Delicate calligraphic flourish linking P & N */}
      <path
        d="M36 96 C44 109 64 111 78 99"
        stroke={`url(#${id})`}
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
};

/**
 * Small antique gold diamond divider used beneath every section heading in the video.
 */
export const DiamondDivider: React.FC<{
  className?: string;
  withLines?: boolean;
  light?: boolean;
}> = ({ className = '', withLines = false, light = false }) => {
  const lineColor = light ? 'bg-[#C9A362]/45' : 'bg-[#C7A163]/55';
  const diamondColor = light ? 'bg-[#D6B16A]' : 'bg-[#B58742]';

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      {withLines && <span className={`h-px w-16 ${lineColor}`} />}
      <span className={`h-[6px] w-[6px] rotate-45 ${diamondColor}`} />
      {withLines && <span className={`h-px w-16 ${lineColor}`} />}
    </div>
  );
};

/**
 * Organic hand-torn deckled paper boundary transitioning between Royal Burgundy
 * and Cream Parchment sections — one of the signature tactile details in the video.
 */
export const TornPaperEdge: React.FC<{
  fill: string;
  position: 'top' | 'bottom';
  className?: string;
}> = ({ fill, position, className = '' }) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative z-10 w-full overflow-hidden leading-none ${
        position === 'top' ? '-mb-px' : '-mt-px'
      } ${className}`}
    >
      <svg
        viewBox="0 0 600 28"
        preserveAspectRatio="none"
        className={`block h-[22px] w-full ${position === 'bottom' ? 'rotate-180' : ''}`}
      >
        <path
          d="M0,28 L0,14 L18,16 L34,10 L52,15 L72,12 L94,18 L112,9 L136,15 L154,11 L176,17 L198,8 L222,14 L242,10 L264,16 L286,7 L310,15 L330,11 L354,18 L376,9 L398,14 L418,11 L442,17 L466,8 L488,15 L510,10 L532,16 L556,9 L578,15 L600,11 L600,28 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
};

/**
 * Opulent hand-painted royal toran festoon (deep burgundy velvet roses, ivory mogra jasmine,
 * pearl swags, antique-gold zardozi scallops & hanging brass bells) crowning the Celebrations section.
 */
export const MarigoldGarlandBanner: React.FC = () => {
  return (
    <div aria-hidden="true" className="relative w-full overflow-hidden pt-1 pb-2">
      <motion.div
        animate={{ rotate: [-0.35, 0.35, -0.35] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '50% 0%' }}
        className="relative w-full"
      >
        <div className="relative aspect-[16/5.5] w-full overflow-hidden">
          <img
            src={royalToranArt}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top mix-blend-multiply select-none"
          />
          {/* Seamless soft parchment feather along bottom edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#FBF3E4] via-[#FBF3E4]/60 to-transparent"
          />
        </div>
      </motion.div>
    </div>
  );
};
