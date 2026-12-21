import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ExternalLink, MapPin } from 'lucide-react';
import { WEDDING_CONFIG, VenueLocation } from '../config/weddingConfig';
import { DiamondDivider } from './RoyalOrnaments';

const VenueCornerFiligree: React.FC<{ color: string; className?: string }> = ({
  color,
  className = '',
}) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none h-6 w-6 ${className}`}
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
    <circle cx="5.5" cy="5.5" r="1.4" fill={color} fillOpacity="0.85" />
  </svg>
);

const RoyalVenueCard: React.FC<{ location: VenueLocation }> = ({ location }) => {
  const isBurgundy = location.theme === 'burgundy';
  const filigreeColor = isBurgundy ? '#E6C987' : '#B58742';

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-45px' }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden rounded-[6px] p-[9px] ${
        isBurgundy
          ? 'royal-burgundy-bg border border-[#D7B26B]/55 text-[#FAF1E0] shadow-[0_22px_48px_rgba(32,3,10,0.32)]'
          : 'border border-[#C9A058]/60 bg-gradient-to-b from-[#FDF8EE] via-[#FBF2E1] to-[#F3E5CA] text-[#4E1A1E] shadow-[0_18px_40px_rgba(68,14,26,0.12)]'
      }`}
    >
      <div
        className={`relative rounded-[3px] border px-4 pt-5 pb-6 sm:px-5 sm:pt-6 ${
          isBurgundy ? 'border-[#D7B26B]/40' : 'border-[#C59B52]/45'
        }`}
      >
        {/* Four Ornate Mughal Gold Corner Filigrees */}
        <VenueCornerFiligree color={filigreeColor} className="absolute top-1.5 left-1.5" />
        <VenueCornerFiligree
          color={filigreeColor}
          className="absolute top-1.5 right-1.5 scale-x-[-1]"
        />
        <VenueCornerFiligree
          color={filigreeColor}
          className="absolute bottom-1.5 left-1.5 scale-y-[-1]"
        />
        <VenueCornerFiligree
          color={filigreeColor}
          className="absolute right-1.5 bottom-1.5 scale-x-[-1] scale-y-[-1]"
        />

        {/* Index Diamond + Assigned Celebrations Header */}
        <div className="flex flex-col items-center text-center">
          <div
            className={`flex h-7 w-7 rotate-45 items-center justify-center border ${
              isBurgundy
                ? 'border-[#E6C987]/80 bg-[#3B0613]'
                : 'border-[#B98B42]/75 bg-[#FCF6EA]'
            }`}
          >
            <span
              className={`-rotate-45 font-royal-display text-[9.5px] font-semibold tracking-[0.06em] ${
                isBurgundy ? 'text-[#F0D395]' : 'text-[#8F6324]'
              }`}
            >
              {location.numberLabel}
            </span>
          </div>

          <p
            className={`mt-3 font-royal-display text-[10px] font-semibold tracking-[0.22em] uppercase ${
              isBurgundy ? 'text-[#E8CB8E]' : 'text-[#9A6F30]'
            }`}
          >
            {location.functionsLabel}
          </p>

          <div
            className={`mt-1 inline-flex items-center gap-1.5 font-royal-serif text-[15px] italic ${
              isBurgundy ? 'text-[#E8D2A6]' : 'text-[#7A5438]'
            }`}
          >
            <Calendar className="h-3.5 w-3.5 opacity-80" strokeWidth={1.6} />
            <span>{location.datesLabel}</span>
          </div>
        </div>

        {/* Live Interactive Google Maps Embed */}
        <div
          className={`relative mt-4 overflow-hidden rounded-[4px] border-[1.5px] ${
            isBurgundy
              ? 'border-[#E6C987]/65 bg-[#3B0613] shadow-[0_12px_28px_rgba(14,1,5,0.5)]'
              : 'border-[#C4994E]/70 bg-[#EFE4CE] shadow-[0_10px_24px_rgba(78,26,30,0.12)]'
          }`}
        >
          <iframe
            title={`Google Map location for ${location.name}`}
            src={location.embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-[232px] w-full border-0"
          />

          {/* Top-left quick link chip to open native Google Maps app */}
          <a
            href={location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-2.5 left-2.5 z-10 inline-flex min-h-[32px] items-center gap-1.5 rounded-[4px] border border-[#C59B52]/70 bg-[#FCF6EA]/95 px-2.5 py-1 font-royal-display text-[9.5px] font-semibold tracking-[0.14em] text-[#520D1D] uppercase shadow-sm backdrop-blur-xs transition-colors hover:bg-[#520D1D] hover:text-[#FAF1E0]"
          >
            <span>Open in Maps</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* Real Venue Name, Full Rajkot Address & Direct Directions Button */}
        <div className="mt-5 text-center">
          <h3
            className={`font-royal-display text-[20px] font-semibold tracking-[0.12em] uppercase sm:text-[22px] ${
              isBurgundy ? 'text-[#FFF7E8]' : 'text-[#520D1D]'
            }`}
          >
            {location.name}
          </h3>

          <p
            className={`mt-1 font-royal-serif text-[15.5px] italic ${
              isBurgundy ? 'text-[#E8CB8E]' : 'text-[#9A6F30]'
            }`}
          >
            {location.area}
          </p>

          <p
            className={`mx-auto mt-2 max-w-[320px] font-royal-serif text-[15.5px] leading-[1.45] ${
              isBurgundy ? 'text-[#EBD8B4]' : 'text-[#653F35]'
            }`}
          >
            {location.fullAddress}
          </p>

          <a
            href={location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 border px-7 py-2.5 font-royal-display text-[10.5px] font-semibold tracking-[0.22em] uppercase transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7B26B] ${
              isBurgundy
                ? 'border-[#E6C987]/80 bg-[#3B0613]/75 text-[#FAF1E0] hover:bg-[#E6C987] hover:text-[#3B0613]'
                : 'border-[#B98B42] bg-[#520D1D] text-[#FAF1E0] hover:bg-[#3B0613]'
            }`}
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>GET DIRECTIONS</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export const UdaipurVenueSection: React.FC = () => {
  const { venue } = WEDDING_CONFIG;

  return (
    <section id="venue" className="px-5 pt-10 pb-16 text-center">
      <div className="mx-auto max-w-[436px]">
        <p className="font-royal-serif text-[20px] italic text-[#A67936]">
          Find your way to
        </p>
        <h2 className="mt-1 font-royal-display text-[25px] font-semibold tracking-[0.2em] text-[#520D1D] uppercase sm:text-[28px]">
          THE VENUES
        </h2>
        <p className="mt-1.5 font-royal-display text-[10px] font-medium tracking-[0.24em] text-[#9A6F30] uppercase">
          RAJKOT, GUJARAT
        </p>
        <DiamondDivider withLines className="mt-3.5 mb-8" />

        <div className="flex flex-col">
          {venue.venues.map((loc, idx) => (
            <React.Fragment key={loc.id}>
              <RoyalVenueCard location={loc} />

              {idx < venue.venues.length - 1 && (
                <div
                  aria-hidden="true"
                  className="my-2 flex flex-col items-center justify-center"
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
    </section>
  );
};
