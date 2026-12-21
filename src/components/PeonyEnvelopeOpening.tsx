import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { FAMonogram } from './RoyalOrnaments';

export type EnvelopeStage = 'closed' | 'sparkling' | 'unfolding' | 'opened';

interface PeonyEnvelopeOpeningProps {
  stage: EnvelopeStage;
  onTapOpen: () => void;
}

interface SparkleParticle {
  id: number;
  angle: number;
  ringRadius: number;
  size: number;
  delay: number;
  jitter: number;
}

export const PeonyEnvelopeOpening: React.FC<PeonyEnvelopeOpeningProps> = ({
  stage,
  onTapOpen,
}) => {
  const isClosed = stage === 'closed';
  const isSparkling = stage === 'sparkling' || stage === 'unfolding';
  const isUnfolding = stage === 'unfolding';
  const isOpened = stage === 'opened';

  const sparkles = useMemo<SparkleParticle[]>(() => {
    const items: SparkleParticle[] = [];
    for (let i = 0; i < 64; i++) {
      const angle = (Math.PI * 2 * i) / 64 + ((i % 3) - 1) * 0.04;
      const ringRadius = 128 + (i % 5) * 14;
      items.push({
        id: i,
        angle,
        ringRadius,
        size: i % 4 === 0 ? 4.5 : i % 2 === 0 ? 3 : 2,
        delay: (i % 16) * 0.022,
        jitter: ((i * 19) % 24) - 12,
      });
    }
    return items;
  }, []);

  return (
    <AnimatePresence>
      {!isOpened && (
        <motion.div
          key="peony-envelope-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeOut' } }}
          className={`fixed inset-0 z-50 flex items-center justify-center transition-colors duration-700 ${
            isUnfolding ? 'bg-transparent' : 'bg-[#320510]'
          }`}
          aria-label="Royal Wedding Invitation Envelope"
        >
          {/* Centered frame matching the mobile/editorial invitation sheet */}
          <div
            onClick={isClosed ? onTapOpen : undefined}
            role={isClosed ? 'button' : undefined}
            tabIndex={isClosed ? 0 : -1}
            onKeyDown={(e) => {
              if (isClosed && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                onTapOpen();
              }
            }}
            className={`relative h-full w-full max-w-[500px] overflow-hidden shadow-2xl transition-colors duration-700 ${
              isUnfolding ? 'bg-transparent' : 'bg-[#4A0A18]'
            } ${isClosed ? 'cursor-pointer' : 'pointer-events-none'}`}
          >
            {/* Base embossed peony paper inside envelope */}
            <motion.div
              animate={isUnfolding ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 1.05, delay: 0.2 }}
              className="absolute inset-0 bg-[#3B0713]"
            />

            {/* LEFT Triangular Embossed Peony Flap */}
            <motion.div
              animate={
                isUnfolding
                  ? { x: '-14%', opacity: 0 }
                  : { x: '0%', opacity: 1 }
              }
              transition={{ duration: 0.95, ease: [0.35, 0, 0.2, 1] }}
              style={{ clipPath: 'polygon(0 0, 50% 50%, 0 100%)' }}
              className="absolute inset-0"
            >
              <img
                src={WEDDING_CONFIG.assets.peonyEnvelope}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover brightness-[0.86]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#2B040D]/35 via-transparent to-[#1F0209]/55" />
            </motion.div>

            {/* RIGHT Triangular Embossed Peony Flap */}
            <motion.div
              animate={
                isUnfolding
                  ? { x: '14%', opacity: 0 }
                  : { x: '0%', opacity: 1 }
              }
              transition={{ duration: 0.95, ease: [0.35, 0, 0.2, 1] }}
              style={{ clipPath: 'polygon(100% 0, 100% 100%, 50% 50%)' }}
              className="absolute inset-0"
            >
              <img
                src={WEDDING_CONFIG.assets.peonyEnvelope}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover brightness-[0.86]"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-[#2B040D]/35 via-transparent to-[#1F0209]/55" />
            </motion.div>

            {/* BOTTOM Triangular Embossed Peony Flap */}
            <motion.div
              animate={
                isUnfolding
                  ? { y: '18%', opacity: 0 }
                  : { y: '0%', opacity: 1 }
              }
              transition={{ duration: 0.95, ease: [0.35, 0, 0.2, 1] }}
              style={{ clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)' }}
              className="absolute inset-0"
            >
              <img
                src={WEDDING_CONFIG.assets.peonyEnvelope}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover brightness-[0.94]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#28040C]/45 via-transparent to-[#1A0208]/35" />
            </motion.div>

            {/* Diagonal Envelope Flap Crease Shadows (SVG crisp X-lines) */}
            <motion.svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              animate={isUnfolding ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <line x1="0" y1="0" x2="50" y2="50" stroke="#1E0208" strokeOpacity="0.65" strokeWidth="0.6" />
              <line x1="100" y1="0" x2="50" y2="50" stroke="#1E0208" strokeOpacity="0.65" strokeWidth="0.6" />
              <line x1="0" y1="100" x2="50" y2="48" stroke="#1E0208" strokeOpacity="0.6" strokeWidth="0.6" />
              <line x1="100" y1="100" x2="50" y2="48" stroke="#1E0208" strokeOpacity="0.6" strokeWidth="0.6" />
            </motion.svg>

            {/* TOP Triangular Embossed Peony Flap + Attached Ivory Cream FA Wax Seal */}
            <motion.div
              initial={{ y: '0%', scaleY: 1, opacity: 1 }}
              animate={
                isUnfolding
                  ? { y: '-44%', scaleY: 0.22, opacity: 0 }
                  : { y: '0%', scaleY: 1, opacity: 1 }
              }
              transition={{ duration: 1.05, ease: [0.38, 0.05, 0.22, 1] }}
              style={{ transformOrigin: '50% 0%' }}
              className="absolute inset-0 z-20"
            >
              {/* Top triangular burgundy peony flap */}
              <div
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 52%)',
                  filter: 'drop-shadow(0 14px 22px rgba(18, 2, 6, 0.72))',
                }}
                className="absolute inset-0"
              >
                <img
                  src={WEDDING_CONFIG.assets.peonyEnvelope}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover brightness-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#6B1326]/15 via-transparent to-[#24030B]/40" />
              </div>

              {/* Sculpted Cream Wax Seal with Embossed FA Monogram */}
              <motion.div
                animate={
                  isClosed
                    ? { scale: [1, 1.028, 1] }
                    : isSparkling
                    ? { scale: 1.04 }
                    : { scale: 1 }
                }
                transition={
                  isClosed
                    ? { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.4 }
                }
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <div
                  className="relative flex h-[116px] w-[116px] items-center justify-center rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle at 32% 28%, #FAF2DF 0%, #EFE0C2 48%, #DCC49A 84%, #C4A778 100%)',
                    boxShadow:
                      '0 14px 28px rgba(18, 2, 6, 0.65), inset 0 2px 5px rgba(255, 252, 245, 0.85), inset 0 -5px 10px rgba(138, 108, 66, 0.45)',
                  }}
                >
                  {/* Inner recessed wax rim */}
                  <div
                    className="flex h-[90px] w-[90px] items-center justify-center rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle at 65% 65%, #F5E9CE 0%, #E7D3AF 72%, #D4BA8E 100%)',
                      boxShadow:
                        'inset 0 3px 6px rgba(124, 96, 56, 0.42), inset 0 -2px 4px rgba(255, 252, 244, 0.78)',
                    }}
                  >
                    <FAMonogram
                      variant="embossed-cream"
                      className="h-[54px] w-[54px] drop-shadow-[0_1px_1px_rgba(255,252,244,0.85)]"
                    />
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Golden Stardust Sparkle Ring Ignition & Expansion (matches 00:01 - 00:03) */}
            {isSparkling && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
              >
                {/* Luminous expanding gold ring glow */}
                <motion.div
                  initial={{ scale: 0.45, opacity: 0.95 }}
                  animate={{ scale: 1.52, opacity: [0.95, 0.85, 0] }}
                  transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}
                  className="h-[220px] w-[220px] rounded-full border-2 border-[#FCE39E]/80 shadow-[0_0_32px_rgba(248,205,112,0.85),inset_0_0_24px_rgba(248,205,112,0.55)]"
                />
                {/* Individual twinkling stardust sparks bursting into circular halo */}
                {sparkles.map((sp) => {
                  const tx = Math.cos(sp.angle) * (sp.ringRadius + sp.jitter);
                  const ty = Math.sin(sp.angle) * (sp.ringRadius + sp.jitter);
                  return (
                    <motion.span
                      key={sp.id}
                      initial={{ x: Math.cos(sp.angle) * 56, y: Math.sin(sp.angle) * 56, opacity: 0, scale: 0.3 }}
                      animate={{
                        x: [Math.cos(sp.angle) * 56, tx, tx * 1.15],
                        y: [Math.sin(sp.angle) * 56, ty, ty * 1.15],
                        opacity: [0, 1, 0.9, 0],
                        scale: [0.3, 1.35, 0.9, 0.2],
                      }}
                      transition={{
                        duration: 1.65,
                        delay: sp.delay,
                        ease: [0.18, 0.9, 0.3, 1],
                      }}
                      style={{
                        width: `${sp.size}px`,
                        height: `${sp.size}px`,
                        boxShadow: '0 0 8px 2px rgba(255, 224, 138, 0.95)',
                      }}
                      className="absolute rounded-full bg-[#FFF7DC]"
                    />
                  );
                })}
              </div>
            )}

            {/* "TAP TO OPEN" Prompt beneath Wax Seal (matches 00:00) */}
            <motion.div
              animate={isClosed ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.3 }}
              className="pointer-events-none absolute inset-x-0 top-[71%] z-30 flex flex-col items-center justify-center text-center"
            >
              <motion.span
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="mb-1.5 text-[#F6E8CC]/80"
              >
                <ChevronUp className="h-4 w-4 stroke-[1.6]" />
              </motion.span>
              <span className="font-royal-display text-[13px] tracking-[0.34em] text-[#F9EED8] uppercase drop-shadow-[0_2px_6px_rgba(24,3,8,0.85)]">
                TAP TO OPEN
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
