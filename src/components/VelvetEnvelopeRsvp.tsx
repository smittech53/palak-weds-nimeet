import React from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { DiamondDivider } from './RoyalOrnaments';

export const VelvetEnvelopeRsvp: React.FC = () => {
  const { warmWishes } = WEDDING_CONFIG;
  const currentYear = new Date().getFullYear();

  return (
    <div id="warm-wishes" className="relative w-full">
      {/* "With love & WARM WISHES" Family Compliments */}
      <section className="px-7 pt-10 pb-10 text-center">
        <p className="font-royal-serif text-[20px] italic text-[#A67936]">
          With love &amp;
        </p>
        <h2 className="mt-1 font-royal-display text-[23px] font-medium tracking-[0.18em] text-[#9A6F30] uppercase sm:text-[25px]">
          WARM WISHES
        </h2>
        <DiamondDivider className="mt-3 mb-7" />

        <p className="font-royal-display text-[10px] font-medium tracking-[0.26em] text-[#B08444] uppercase">
          WITH BEST COMPLIMENTS FROM
        </p>
        <p className="mx-auto mt-3 max-w-[340px] font-royal-serif text-[21px] leading-[1.55] text-[#5B2226]">
          {warmWishes.complimentsFrom}
        </p>

        <DiamondDivider className="my-7" />

        <p className="font-royal-display text-[10px] font-medium tracking-[0.26em] text-[#B08444] uppercase">
          AWAITING TO WELCOME
        </p>
        <p className="mt-2 font-royal-serif text-[28px] font-normal text-[#6B3B31]">
          {warmWishes.awaitingToWelcome}
        </p>

        {/* Family Crest / VMP Emblem Framed in Royal Burgundy & Antique Gold */}
        <div className="mt-6 flex flex-col items-center">
          <div className="inline-block rounded-xl border border-[#C69C53]/70 bg-gradient-to-b from-[#3A0714] via-[#1C0308] to-[#0B0103] p-1.5 shadow-[0_14px_32px_rgba(52,8,18,0.22)]">
            <div className="rounded-lg border border-[#E6C987]/40 bg-black px-5 py-3.5">
              <img
                src="/assets/aistudio/1000223307_97907bac.jpg"
                alt="VMP Any Time New Collection"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="mx-auto h-auto w-[178px] max-w-full object-contain sm:w-[196px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sleek Black Business Copyright Footer (padded below to stay clear of persistent KEEP SCROLLING button) */}
      <footer className="border-t border-[#D7B26B]/35 bg-[#0A0909] px-6 pt-5 pb-24 text-center">
        <p className="font-royal-display text-[10px] font-medium tracking-[0.18em] text-[#CFC4B2] uppercase sm:text-[10.5px]">
          &copy; {currentYear}{' '}
          <a
            href="https://mangalpixel.ai.studio/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#E6C987] underline decoration-[#E6C987]/50 underline-offset-4 transition-colors hover:text-[#FFF3CF] hover:decoration-[#FFF3CF]"
          >
            Mangal Pixel
          </a>
          . All rights reserved.
        </p>
      </footer>
    </div>
  );
};
