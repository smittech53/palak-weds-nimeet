import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Clock, MapPin, Sparkles } from 'lucide-react';
import { WEDDING_CONFIG, CelebrationItem, WeddingFunctionId } from '../config/weddingConfig';
import { DiamondDivider, MarigoldGarlandBanner } from './RoyalOrnaments';

import mehndiArt from '../assets/images/celebration_mehendi_royal_1797665145973.jpg';
import galaxyNightArt from '../assets/images/celebration_galaxy_night_royal_1797672110667.jpg';
import weddingArt from '../assets/images/celebration_phere_royal_1797665198862.jpg';

const CEREMONY_ARTWORK: Record<WeddingFunctionId, { src: string; alt: string; objectPos: string }> = {
  mehndi: {
    src: mehndiArt,
    alt: 'Royal Mehndi celebration with intricate bridal henna and hanging golden lanterns',
    objectPos: '50% 52%',
  },
  carnival: {
    src: '/assets/aistudio/Gemini_Generated_Image_ae66896f1d4dbb06_c29615e3.png',
    alt: 'Vibrant sunlit Haldi and Colourful Royal Carnival with yellow marigold canopy, smiling couple, brass flower urli, and festive carnival stalls',
    objectPos: '44% 56%',
  },
  'bollywood-night': {
    src: galaxyNightArt,
    alt: 'Opulent starlit Galaxy Night celebration beneath carved Mughal arches, golden constellations, crystal chandeliers, and fairy lights',
    objectPos: '50% 48%',
  },
  'mandap-muhrat': {
    src: '/assets/aistudio/Gemini_Generated_Image_f09f8142d105e914_e13c2e55.png',
    alt: 'Sacred sunlit Mandap Muhrat ceremony in a sandstone palace courtyard with priest, golden Lord Ganesha idol, brass kalash, and family praying',
    objectPos: '50% 62%',
  },
  wedding: {
    src: weddingArt,
    alt: 'Grand starlit Royal Wedding beneath a gilded floral mandap',
    objectPos: '50% 52%',
  },
};

/** Delicate antique-gold Mughal corner ornament for luxury invitation folio framing */
const CornerFiligree: React.FC<{ color: string; className?: string }> = ({
  color,
  className = '',
}) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none h-7 w-7 ${className}`}
  >
    <path
      d="M2 34 V8 C2 4.7 4.7 2 8 2 H34"
      stroke={color}
      strokeWidth="1.25"
      strokeOpacity="0.82"
    />
    <path
      d="M7 27 V11 C7 8.8 8.8 7 11 7 H27"
      stroke={color}
      strokeWidth="0.8"
      strokeOpacity="0.52"
    />
    <path d="M11 11 L16 11 L11 16 Z" fill={color} fillOpacity="0.6" />
    <circle cx="5.5" cy="5.5" r="1.5" fill={color} fillOpacity="0.85" />
  </svg>
);

/** Miniature golden lotus-diamond finial crowning each ceremony's Mughal arch */
const ArchCrownFinial: React.FC<{ isBurgundy: boolean; numberLabel: string }> = ({
  isBurgundy,
  numberLabel,
}) => (
  <div className="relative z-20 -mb-3.5 flex flex-col items-center">
    <div
      className={`flex h-8 w-8 rotate-45 items-center justify-center border shadow-md ${
        isBurgundy
          ? 'border-[#E6C987]/80 bg-[#3B0613] shadow-[0_4px_14px_rgba(12,1,4,0.65)]'
          : 'border-[#B98B42]/75 bg-[#FCF6EA] shadow-[0_4px_12px_rgba(78,26,30,0.16)]'
      }`}
    >
      <span
        className={`-rotate-45 font-royal-display text-[10px] font-semibold tracking-[0.06em] ${
          isBurgundy ? 'text-[#F0D395]' : 'text-[#8F6324]'
        }`}
      >
        {numberLabel}
      </span>
    </div>
  </div>
);

/** Elegant chapter divider separating Day 01, Day 02 and Day 03 celebrations */
const DayChapterBanner: React.FC<{
  dayNumber: string;
  dateLabel: string;
  tagline: string;
}> = ({ dayNumber, dateLabel, tagline }) => (
  <div className="my-7 flex flex-col items-center px-2 text-center first:mt-2">
    <div className="flex w-full items-center gap-3">
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#C69C53]/65 to-[#B3833A]" />
      <span className="font-royal-display text-[10px] font-semibold tracking-[0.28em] text-[#9A6F30] uppercase">
        DAY {dayNumber}
      </span>
      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#C69C53]/65 to-[#B3833A]" />
    </div>
    <p className="mt-1.5 font-royal-serif text-[20px] font-semibold tracking-[0.02em] text-[#520D1D]">
      {dateLabel}
    </p>
    <p className="font-royal-serif text-[14.5px] italic text-[#8A6130]">{tagline}</p>
  </div>
);

interface CelebrationRoyalCardProps {
  event: CelebrationItem;
  onSelectDressCode: (id: WeddingFunctionId) => void;
}

const CelebrationRoyalCard: React.FC<CelebrationRoyalCardProps> = ({
  event,
  onSelectDressCode,
}) => {
  const isBurgundy = event.theme === 'burgundy';
  const art = CEREMONY_ARTWORK[event.id];
  const filigreeColor = isBurgundy ? '#E6C987' : '#B58742';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-45px' }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-[6px] p-[9px] transition-shadow duration-500 ${
        isBurgundy
          ? 'royal-burgundy-bg border border-[#D7B26B]/55 text-[#FAF1E0] shadow-[0_22px_48px_rgba(32,3,10,0.34)] hover:shadow-[0_26px_54px_rgba(32,3,10,0.44)]'
          : 'border border-[#C9A058]/60 bg-gradient-to-b from-[#FDF8EE] via-[#FBF2E1] to-[#F3E5CA] text-[#4E1A1E] shadow-[0_18px_40px_rgba(68,14,26,0.12)] hover:shadow-[0_22px_46px_rgba(68,14,26,0.18)]'
      }`}
    >
      {/* Inner Double Gold-Foil Stationery Frame */}
      <div
        className={`relative rounded-[3px] border px-4 pt-5 pb-6 sm:px-5 sm:pt-6 sm:pb-7 ${
          isBurgundy ? 'border-[#D7B26B]/40' : 'border-[#C59B52]/45'
        }`}
      >
        {/* Four Ornate Mughal Gold Corner Filigrees */}
        <CornerFiligree color={filigreeColor} className="absolute top-1.5 left-1.5" />
        <CornerFiligree color={filigreeColor} className="absolute top-1.5 right-1.5 scale-x-[-1]" />
        <CornerFiligree color={filigreeColor} className="absolute bottom-1.5 left-1.5 scale-y-[-1]" />
        <CornerFiligree
          color={filigreeColor}
          className="absolute right-1.5 bottom-1.5 scale-x-[-1] scale-y-[-1]"
        />

        {/* Ceremonial Index Diamond Finial */}
        <ArchCrownFinial isBurgundy={isBurgundy} numberLabel={event.numberLabel} />

        {/* Mughal Jharokha Arched Miniature Painting Window */}
        <div
          className={`relative mx-auto w-full max-w-[310px] overflow-hidden rounded-t-[155px] rounded-b-[8px] border-[1.5px] p-[4px] ${
            isBurgundy
              ? 'border-[#E6C987]/70 bg-[#3B0613]/90 shadow-[0_12px_30px_rgba(14,1,5,0.55)]'
              : 'border-[#C4994E]/75 bg-[#F8EEDB] shadow-[0_10px_26px_rgba(78,26,30,0.14)]'
          }`}
        >
          <div className="relative aspect-[4/4.35] w-full overflow-hidden rounded-t-[150px] rounded-b-[5px]">
            <img
              src={art.src}
              alt={art.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              style={{ objectPosition: art.objectPos }}
              className="h-full w-full scale-[1.1] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.15]"
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 rounded-t-[150px] rounded-b-[5px] ring-1 ring-inset ${
                isBurgundy ? 'ring-[#F0D395]/45' : 'ring-[#B58742]/40'
              }`}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t ${
                isBurgundy ? 'from-[#3F0815]/55 to-transparent' : 'from-[#4E1A1E]/18 to-transparent'
              }`}
            />
          </div>
        </div>

        {/* Regal Centered Event Typography */}
        <div className="mt-5 text-center">
          <p
            className={`font-royal-serif text-[16px] italic tracking-[0.02em] ${
              isBurgundy ? 'text-[#E8CB8E]' : 'text-[#9A6F30]'
            }`}
          >
            {event.subtitle}
          </p>

          <h3
            className={`mt-1 font-royal-display text-[22px] font-semibold tracking-[0.17em] uppercase sm:text-[24px] ${
              isBurgundy ? 'text-[#FFF7E8]' : 'text-[#520D1D]'
            }`}
          >
            {event.title}
          </h3>

          {/* Clean Date, Time & Venue Details Directly Below Bold Ceremony Title */}
          <div className="mt-2.5 flex flex-col items-center space-y-1.5">
            {event.subTimings && event.subTimings.length > 0 ? (
              <div
                className={`flex w-full max-w-[304px] flex-col gap-1.5 rounded-[4px] border px-3.5 py-2.5 ${
                  isBurgundy
                    ? 'border-[#D7B26B]/35 bg-[#3B0613]/55'
                    : 'border-[#C59B52]/40 bg-[#FAF2E2]/80'
                }`}
              >
                {event.subTimings.map((slot) => (
                  <div
                    key={slot.label}
                    className={`flex items-center justify-between gap-2 border-b pb-1.5 last:border-b-0 last:pb-0 ${
                      isBurgundy ? 'border-[#D7B26B]/20' : 'border-[#C59B52]/25'
                    }`}
                  >
                    <span
                      className={`font-royal-display text-[9.5px] font-semibold tracking-[0.14em] whitespace-nowrap uppercase ${
                        isBurgundy ? 'text-[#E6C987]' : 'text-[#8F6324]'
                      }`}
                    >
                      {slot.label}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 font-royal-sans text-[12.5px] font-semibold tracking-[0.03em] tabular-nums whitespace-nowrap sm:text-[13px] ${
                        isBurgundy ? 'text-[#FAF1E0]' : 'text-[#4E1A1E]'
                      }`}
                    >
                      <Clock
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isBurgundy ? 'text-[#E6C987]' : 'text-[#A67936]'
                        }`}
                        strokeWidth={2}
                      />
                      <span>{slot.time}</span>
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p
                className={`inline-flex items-center gap-1.5 font-royal-sans text-[13.5px] font-semibold tracking-[0.04em] tabular-nums leading-snug sm:text-[14px] ${
                  isBurgundy ? 'text-[#FAF1E0]' : 'text-[#4E1A1E]'
                }`}
              >
                <Clock
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isBurgundy ? 'text-[#E6C987]' : 'text-[#A67936]'
                  }`}
                  strokeWidth={2}
                />
                <span>
                  {event.shortDate} · {event.time}
                </span>
              </p>
            )}
            <p
              className={`font-royal-serif text-[15.5px] italic leading-snug ${
                isBurgundy ? 'text-[#E8D2A6]' : 'text-[#7A5438]'
              }`}
            >
              {event.venue}, {event.venueSub}
            </p>
          </div>

          <DiamondDivider withLines light={isBurgundy} className="my-4" />

          {/* Two Dedicated Action Buttons: VENUE (Google Maps) & ATTIRE (Exact Function Dress Code) */}
          <div className="grid grid-cols-2 gap-2.5">
            <motion.a
              href={event.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              animate={{ scale: [1, 1.04, 1] }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
              className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[4px] border px-3 py-2 font-royal-display text-[10px] font-semibold tracking-[0.16em] uppercase shadow-[0_4px_14px_rgba(24,3,9,0.22)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7B26B] ${
                isBurgundy
                  ? 'border-[#E6C987]/85 bg-[#3B0613]/85 text-[#FAF1E0] hover:bg-[#E6C987] hover:text-[#3B0613]'
                  : 'border-[#B98B42] bg-[#520D1D] text-[#FAF1E0] hover:bg-[#3B0613]'
              }`}
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} />
              <span>VENUE</span>
              <motion.span
                aria-hidden="true"
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                className="flex items-center"
              >
                <ChevronRight className="h-3.5 w-3.5 stroke-[2.2]" />
              </motion.span>
            </motion.a>

            <motion.button
              type="button"
              onClick={() => onSelectDressCode(event.id)}
              animate={{ scale: [1, 1.04, 1] }}
              whileTap={{ scale: 0.96 }}
              transition={{
                duration: 1.9,
                delay: 0.45,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[4px] border px-3 py-2 font-royal-display text-[10px] font-semibold tracking-[0.16em] uppercase shadow-[0_4px_14px_rgba(24,3,9,0.18)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7B26B] ${
                isBurgundy
                  ? 'border-[#E6C987] bg-gradient-to-b from-[#F0D395] to-[#CCA052] text-[#3B0613] hover:brightness-105'
                  : 'border-[#B98B42] bg-[#FAF2E2] text-[#520D1D] hover:bg-[#F1DFBD]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} />
              <span>ATTIRE</span>
              <motion.span
                aria-hidden="true"
                animate={{ x: [0, 3, 0] }}
                transition={{
                  duration: 1.2,
                  delay: 0.3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="flex items-center"
              >
                <ChevronRight className="h-3.5 w-3.5 stroke-[2.2]" />
              </motion.span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

interface CelebrationsSectionProps {
  onSelectDressCode: (id: WeddingFunctionId) => void;
}

export const CelebrationsSection: React.FC<CelebrationsSectionProps> = ({
  onSelectDressCode,
}) => {
  const { celebrations, dates } = WEDDING_CONFIG;
  const [selectedDay, setSelectedDay] = useState<'all' | 1 | 2 | 3>('all');

  const day1Events = celebrations.filter((e) => e.day === 1);
  const day2Events = celebrations.filter((e) => e.day === 2);
  const day3Events = celebrations.filter((e) => e.day === 3);

  const visibleGroups: Array<{
    key: string;
    dayNumber: string;
    dateLabel: string;
    tagline: string;
    items: CelebrationItem[];
  }> = [];

  if (selectedDay === 'all' || selectedDay === 1) {
    visibleGroups.push({
      key: 'day-1',
      dayNumber: '01',
      dateLabel: 'Wednesday, 27 January 2027',
      tagline: 'Mehndi Celebrations at Seasons Hotel',
      items: day1Events,
    });
  }
  if (selectedDay === 'all' || selectedDay === 2) {
    visibleGroups.push({
      key: 'day-2',
      dayNumber: '02',
      dateLabel: 'Thursday, 28 January 2027',
      tagline: 'Haldi Carnival & Starlit Galaxy Night at Seasons Hotel',
      items: day2Events,
    });
  }
  if (selectedDay === 'all' || selectedDay === 3) {
    visibleGroups.push({
      key: 'day-3',
      dayNumber: '03',
      dateLabel: 'Friday, 29 January 2027',
      tagline: 'Sacred Mandap Muhrat & Royal Wedding at Rajking Party Lawns',
      items: day3Events,
    });
  }

  return (
    <section id="celebrations" className="relative pb-16">
      {/* Draped Swaying Marigold Garland Toran */}
      <MarigoldGarlandBanner />

      {/* Royal Celebrations Header Crest */}
      <div className="px-6 pt-2 text-center">
        <p className="font-royal-serif text-[20px] italic text-[#A67936]">
          You are invited to our
        </p>
        <h2 className="mt-1 font-royal-display text-[26px] font-semibold tracking-[0.2em] text-[#520D1D] uppercase sm:text-[29px]">
          CELEBRATIONS
        </h2>
        <p className="mt-1.5 font-royal-display text-[10px] font-medium tracking-[0.22em] text-[#9A6F30] uppercase">
          {dates.displayOrdinal} · RAJKOT
        </p>
        <DiamondDivider withLines className="mt-3.5 mb-7" />

        {/* Architectural Gold-Bordered Royal 3-Day Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter wedding celebrations by day"
          className="mx-auto grid max-w-[404px] grid-cols-4 border border-[#C69C53]/55 bg-[#FAF2E2]/80 p-1 shadow-[0_6px_18px_rgba(78,26,30,0.07)]"
        >
          {[
            { id: 'all' as const, label: 'ALL' },
            { id: 1 as const, label: '27 JAN' },
            { id: 2 as const, label: '28 JAN' },
            { id: 3 as const, label: '29 JAN' },
          ].map((tab) => {
            const active = selectedDay === tab.id;
            return (
              <button
                key={String(tab.id)}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDay(tab.id)}
                className={`min-h-[38px] px-1.5 font-royal-display text-[9.5px] font-semibold tracking-[0.15em] uppercase transition-all focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#A67936] sm:text-[10px] ${
                  active
                    ? 'bg-[#520D1D] text-[#FAF1E0] shadow-[inset_0_0_0_1px_rgba(215,178,107,0.45)]'
                    : 'text-[#6E453B] hover:bg-[#F3E5CA]/70 hover:text-[#520D1D]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Royal Two-Day Celebration Folio Cards with Gold Timeline Connectors */}
      <div className="mx-auto mt-6 max-w-[436px] px-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={String(selectedDay)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {visibleGroups.map((group) => (
              <div key={group.key} className="mb-10 last:mb-0">
                <DayChapterBanner
                  dayNumber={group.dayNumber}
                  dateLabel={group.dateLabel}
                  tagline={group.tagline}
                />

                <div className="flex flex-col">
                  {group.items.map((event, idx) => (
                    <React.Fragment key={event.id}>
                      <CelebrationRoyalCard
                        event={event}
                        onSelectDressCode={onSelectDressCode}
                      />

                      {/* Delicate Vertical Antique-Gold Ceremonial Connector between Cards */}
                      {idx < group.items.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="my-1.5 flex flex-col items-center justify-center"
                        >
                          <span className="h-5 w-[1px] bg-gradient-to-b from-[#C59B52]/70 to-[#C59B52]/35" />
                          <span className="h-1.5 w-1.5 rotate-45 bg-[#B3833A]/85" />
                          <span className="h-5 w-[1px] bg-gradient-to-b from-[#C59B52]/35 to-[#C59B52]/70" />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
