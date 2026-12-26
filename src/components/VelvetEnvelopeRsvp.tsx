import React, { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { buildWhatsAppShareUrl } from '../config/weddingMetadata';
import { DiamondDivider } from './RoyalOrnaments';
import vmpLogoTransparent from '../assets/images/vmp_logo_transparent.png';

export const VelvetEnvelopeRsvp: React.FC = () => {
  const { warmWishes } = WEDDING_CONFIG;
  const currentYear = new Date().getFullYear();
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : '';
  const whatsappHref = buildWhatsAppShareUrl(shareUrl);

  const handleCopyLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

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

        {/* Share Wedding Invitation on WhatsApp & Copy Link */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full border border-[#B98B42] bg-[#520D1D] px-5 py-2 font-royal-display text-[10px] font-semibold tracking-[0.18em] text-[#FAF1E0] uppercase shadow-[0_6px_16px_rgba(52,8,18,0.2)] transition-colors hover:bg-[#3B0613] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A67936]"
          >
            <Share2 className="h-3.5 w-3.5 text-[#E6C987]" strokeWidth={1.9} />
            <span>SHARE ON WHATSAPP</span>
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#C69C53]/80 bg-[#FAF2E2] px-4 py-2 font-royal-display text-[10px] font-semibold tracking-[0.16em] text-[#520D1D] uppercase transition-colors hover:bg-[#F2E2C4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A67936]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#520D1D]" strokeWidth={2.1} />
                <span>LINK COPIED</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#9A6F30]" strokeWidth={1.9} />
                <span>COPY LINK</span>
              </>
            )}
          </button>
        </div>

        {/* Small Transparent Family VMP Emblem directly on Warm Cream Parchment */}
        <div className="mt-6 flex flex-col items-center">
          <img
            src={vmpLogoTransparent}
            alt="VMP Any Time New Collection"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="mx-auto h-auto w-[104px] max-w-full object-contain sm:w-[116px]"
          />
        </div>
      </section>

      {/* Clean Transparent Business Copyright Footer (padded below to stay clear of persistent KEEP SCROLLING button) */}
      <footer className="mx-7 border-t border-[#C69C53]/35 bg-transparent pt-4 pb-24 text-center">
        <p className="font-royal-display text-[10px] font-medium tracking-[0.18em] text-[#7A5640] uppercase sm:text-[10.5px]">
          &copy; {currentYear}{' '}
          <a
            href={WEDDING_CONFIG.branding.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#520D1D] underline decoration-[#A67936]/65 underline-offset-4 transition-colors hover:text-[#9A6F30] hover:decoration-[#9A6F30]"
          >
            {WEDDING_CONFIG.branding.name}
          </a>
          . All rights reserved.
        </p>
      </footer>
    </div>
  );
};
