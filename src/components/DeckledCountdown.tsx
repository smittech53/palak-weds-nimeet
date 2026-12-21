import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { DiamondDivider } from './RoyalOrnaments';

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function splitSeconds(total: number): TimeParts {
  const clamped = Math.max(0, Math.floor(total));
  return {
    days: Math.floor(clamped / 86400),
    hours: Math.floor((clamped % 86400) / 3600),
    minutes: Math.floor((clamped % 3600) / 60),
    seconds: clamped % 60,
  };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

const DRIFTING_DOTS = [
  { left: '10%', top: '12%', size: 8, delay: 0 },
  { left: '84%', top: '18%', size: 10, delay: 0.7 },
  { left: '22%', top: '64%', size: 7, delay: 1.3 },
  { left: '78%', top: '70%', size: 9, delay: 0.4 },
  { left: '54%', top: '8%', size: 6, delay: 1.8 },
  { left: '91%', top: '48%', size: 7, delay: 1.1 },
];

export const DeckledCountdown: React.FC = () => {
  const { dates } = WEDDING_CONFIG;

  const targetTs = useMemo(() => {
    const parsed = new Date(dates.weddingIsoStart).getTime();
    const now = Date.now();
    if (!Number.isNaN(parsed) && parsed > now + 60_000) {
      return parsed;
    }
    return now + dates.fallbackCountdownSeconds * 1000;
  }, [dates.weddingIsoStart, dates.fallbackCountdownSeconds]);

  const [timeLeft, setTimeLeft] = useState<TimeParts>(() =>
    splitSeconds((targetTs - Date.now()) / 1000)
  );

  useEffect(() => {
    const update = () => {
      setTimeLeft(splitSeconds((targetTs - Date.now()) / 1000));
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [targetTs]);

  const tiles = [
    { label: 'DAYS', value: pad2(timeLeft.days) },
    { label: 'HOURS', value: pad2(timeLeft.hours) },
    { label: 'MINUTES', value: pad2(timeLeft.minutes) },
    { label: 'SECONDS', value: pad2(timeLeft.seconds) },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden px-6 pt-8 pb-14 text-center"
    >
      {/* Subtle drifting marigold petal dots matching 00:14 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {DRIFTING_DOTS.map((dot, idx) => (
          <motion.span
            key={idx}
            animate={{ y: [-6, 10, -6], opacity: [0.55, 0.9, 0.55] }}
            transition={{
              duration: 4.5 + idx * 0.4,
              delay: dot.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              left: dot.left,
              top: dot.top,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
            }}
            className="absolute rounded-full bg-[#EA7A1B]"
          />
        ))}
      </div>

      <p className="relative z-10 font-royal-serif text-[19px] italic text-[#A67936]">
        Counting down to
      </p>
      <h2 className="relative z-10 mt-1 font-royal-display text-[23px] font-medium tracking-[0.16em] text-[#9A6F30] uppercase sm:text-[25px]">
        OUR WEDDING DAY
      </h2>
      <DiamondDivider className="relative z-10 mt-3 mb-7" />

      {/* 4 Handmade Deckled Ivory Paper Countdown Tiles */}
      <div className="relative z-10 mx-auto grid max-w-[390px] grid-cols-4 gap-3">
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className="deckled-paper-card flex flex-col items-center justify-center rounded-[4px] px-2 py-5"
          >
            <span className="font-royal-serif text-[34px] leading-none font-bold tabular-nums text-[#704618] sm:text-[38px]">
              {tile.value}
            </span>
            <span className="mt-3 font-royal-display text-[8.5px] font-semibold tracking-[0.18em] text-[#9B733C] uppercase">
              {tile.label}
            </span>
          </div>
        ))}
      </div>

      <p className="relative z-10 mt-7 font-royal-serif text-[17px] italic text-[#8E6534]">
        Until we say forever
      </p>
    </motion.section>
  );
};
