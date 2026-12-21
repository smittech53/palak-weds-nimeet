import React from 'react';
import { motion } from 'framer-motion';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { DiamondDivider, TornPaperEdge } from './RoyalOrnaments';

export const FamilyBlessingsAndIntro: React.FC = () => {
  const { blessings } = WEDDING_CONFIG;

  return (
    <div className="relative w-full">
      {/* PART 1: Deep Royal Burgundy Blessings & Arched Bride/Groom Lineage Cards (00:15 - 00:18) */}
      <TornPaperEdge fill="#520D1D" position="top" />

      <section className="royal-burgundy-bg relative px-4 pt-7 pb-11 text-center text-[#FAF1E0]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-[420px]"
        >
          <p className="font-royal-serif text-[15px] italic text-[#D9B675] sm:text-[16px]">
            with the blessings of
          </p>
          <h2 className="mt-1 font-royal-serif text-[22px] leading-[1.25] font-medium text-[#FAF1E0] sm:text-[24px]">
            {blessings.eldersLine1}
          </h2>
          <p className="mt-1.5 font-royal-serif text-[14.5px] text-[#E6CE9E] sm:text-[15.5px]">
            {blessings.inviteLine}
          </p>

          <DiamondDivider withLines light className="my-4" />

          {/* COMPACT TWIN ARCHES: BRIDE & GROOM SIDE BY SIDE */}
          <div className="relative grid grid-cols-2 gap-2.5 sm:gap-3">
            {/* ARCH CARD 1: THE BRIDE */}
            <div className="relative rounded-t-[86px] border border-[#C9A362]/50 p-1.5">
              <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-t-[80px] border border-[#C9A362]/30 px-2.5 pt-5 pb-4 sm:px-3.5 sm:pt-6 sm:pb-5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 font-royal-display text-[52px] leading-none font-normal text-[#D7B26B]/14 select-none"
                >
                  {blessings.brideCard.initial}
                </span>

                <span className="relative z-10 font-royal-display text-[9px] font-medium tracking-[0.22em] text-[#D7B26B] uppercase sm:text-[9.5px]">
                  {blessings.brideCard.label}
                </span>

                <h3 className="relative z-10 mt-1 font-royal-serif text-[28px] leading-none font-normal text-[#FAF1E0] sm:text-[32px]">
                  {blessings.brideCard.name}
                </h3>

                <span
                  aria-hidden="true"
                  className="relative z-10 my-2 h-px w-8 bg-[#C9A362]/40"
                />

                <p className="relative z-10 font-royal-serif text-[12.5px] leading-tight italic text-[#D7B26B] sm:text-[13.5px]">
                  {blessings.brideCard.relation}
                </p>
                <p className="relative z-10 mt-1 font-royal-serif text-[13.5px] leading-[1.3] text-[#FAF1E0] sm:text-[15px]">
                  {blessings.brideCard.parentsLine1}
                  {blessings.brideCard.parentsLine2 && (
                    <>
                      <br />
                      {blessings.brideCard.parentsLine2}
                    </>
                  )}
                </p>
              </div>
            </div>

            {/* Centered Ornamental Gold Ampersand Medallion */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 z-20 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C9A362]/65 bg-[#520D1D] shadow-sm"
            >
              <span className="font-royal-serif text-[15px] leading-none italic text-[#E6C987]">
                &amp;
              </span>
            </div>

            {/* ARCH CARD 2: THE GROOM */}
            <div className="relative rounded-t-[86px] border border-[#C9A362]/50 p-1.5">
              <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-t-[80px] border border-[#C9A362]/30 px-2.5 pt-5 pb-4 sm:px-3.5 sm:pt-6 sm:pb-5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 font-royal-display text-[52px] leading-none font-normal text-[#D7B26B]/14 select-none"
                >
                  {blessings.groomCard.initial}
                </span>

                <span className="relative z-10 font-royal-display text-[9px] font-medium tracking-[0.22em] text-[#D7B26B] uppercase sm:text-[9.5px]">
                  {blessings.groomCard.label}
                </span>

                <h3 className="relative z-10 mt-1 font-royal-serif text-[28px] leading-none font-normal text-[#FAF1E0] sm:text-[32px]">
                  {blessings.groomCard.name}
                </h3>

                <span
                  aria-hidden="true"
                  className="relative z-10 my-2 h-px w-8 bg-[#C9A362]/40"
                />

                {blessings.groomCard.grandparentsLine1 && (
                  <>
                    <p className="relative z-10 font-royal-serif text-[12px] leading-tight italic text-[#D7B26B]">
                      {blessings.groomCard.grandparentsRelation}
                    </p>
                    <p className="relative z-10 mt-0.5 mb-1.5 font-royal-serif text-[12.5px] leading-[1.28] text-[#FAF1E0]">
                      {blessings.groomCard.grandparentsLine1}
                      <br />
                      {blessings.groomCard.grandparentsLine2}
                      <br />
                      {blessings.groomCard.grandparentsLine3}
                    </p>
                  </>
                )}

                <p className="relative z-10 font-royal-serif text-[12.5px] leading-tight italic text-[#D7B26B] sm:text-[13.5px]">
                  {blessings.groomCard.parentsRelation}
                </p>
                <p className="relative z-10 mt-1 font-royal-serif text-[13.5px] leading-[1.3] text-[#FAF1E0] sm:text-[15px]">
                  {blessings.groomCard.parentsLine1}
                  {blessings.groomCard.parentsLine2 && (
                    <>
                      <br />
                      {blessings.groomCard.parentsLine2}
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <TornPaperEdge fill="#FBF3E4" position="top" className="-mt-5" />
    </div>
  );
};
