import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, RotateCcw, ChevronsRight, Play } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { DiamondDivider } from './RoyalOrnaments';

interface ShreeGaneshaScreenProps {
  onOpenInvitation: () => void;
}

const GOLDEN_MOTES = [
  { left: '14%', top: '18%', size: 3.5, delay: 0.2 },
  { left: '84%', top: '22%', size: 4, delay: 0.9 },
  { left: '20%', top: '46%', size: 2.5, delay: 1.5 },
  { left: '80%', top: '48%', size: 3, delay: 0.5 },
  { left: '16%', top: '72%', size: 3, delay: 1.1 },
  { left: '84%', top: '74%', size: 3.5, delay: 1.7 },
];

export const ShreeGaneshaScreen: React.FC<ShreeGaneshaScreenProps> = ({
  onOpenInvitation,
}) => {
  const { assets, ganeshaStuti } = WEDDING_CONFIG;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(19.12);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [needsUserPlay, setNeedsUserPlay] = useState(false);
  const [stutiCompleted, setStutiCompleted] = useState(false);

  const stopRaf = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const startSyncLoop = useCallback(() => {
    stopRaf();
    const tick = () => {
      const audio = audioRef.current;
      if (audio) {
        const t = audio.currentTime;
        setCurrentTime(t);
        if (audio.ended || (audio.duration > 0 && t >= audio.duration - 0.15)) {
          setStutiCompleted(true);
          setIsPlaying(false);
          stopRaf();
          return;
        }
        if (!audio.paused) {
          rafRef.current = window.requestAnimationFrame(tick);
        }
      }
    };
    rafRef.current = window.requestAnimationFrame(tick);
  }, [stopRaf]);

  const startAudioPlayback = useCallback(
    async (fromBeginning = false) => {
      const audio = audioRef.current;
      if (!audio) return;
      try {
        if (fromBeginning) {
          audio.currentTime = 0;
          setCurrentTime(0);
          setStutiCompleted(false);
        }
        audio.muted = isMuted;
        await audio.play();
        setIsPlaying(true);
        setNeedsUserPlay(false);
        startSyncLoop();
      } catch {
        // Mobile autoplay blocked until user tap
        setIsPlaying(false);
        setNeedsUserPlay(true);
      }
    },
    [isMuted, startSyncLoop]
  );

  // Attempt immediate playback of the Vakratunda Mahakaya MP3 on mount
  useEffect(() => {
    void startAudioPlayback(true);
    return () => {
      stopRaf();
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, [startAudioPlayback, stopRaf]);

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    if (needsUserPlay || audio.paused) {
      setIsMuted(false);
      audio.muted = false;
      void startAudioPlayback(stutiCompleted);
      return;
    }
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audio.muted = nextMuted;
  };

  const handleReplayOrPlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(false);
    if (audioRef.current) {
      audioRef.current.muted = false;
    }
    void startAudioPlayback(stutiCompleted || !needsUserPlay);
  };

  const handleOpen = (e: React.MouseEvent) => {
    e.stopPropagation();
    stopRaf();
    if (audioRef.current) {
      audioRef.current.pause();
    }
    onOpenInvitation();
  };

  const handleScreenTap = () => {
    if (needsUserPlay && !stutiCompleted) {
      void startAudioPlayback(false);
    }
  };

  const progressPct = Math.min(100, Math.round((currentTime / Math.max(1, duration)) * 100));

  return (
    <motion.div
      key="shree-ganesha-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
      onClick={handleScreenTap}
      className="fixed inset-0 z-40 flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#320510]"
      aria-label="श्री गणेशाय नमः"
    >
      {/* Real Original Vakratunda Mahakaya MP3 Audio Element */}
      <audio
        ref={audioRef}
        src={ganeshaStuti.audioSrc}
        preload="auto"
        playsInline
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) {
            setDuration(d);
          }
        }}
        onEnded={() => {
          stopRaf();
          setIsPlaying(false);
          setStutiCompleted(true);
          setCurrentTime(duration);
        }}
        onError={() => {
          stopRaf();
          setIsPlaying(false);
          setStutiCompleted(true);
        }}
      />

      {/* Responsive Single-Viewport Royal Burgundy Stage: Pinned Footer Guarantees OPEN INVITATION Is Always Visible */}
      <div className="relative flex h-[100dvh] max-h-[100dvh] w-full max-w-[500px] flex-col items-center justify-between overflow-hidden bg-[#4D0B1A] px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] text-center shadow-2xl sm:px-6">
        {/* Soft warm royal burgundy & antique gold radial depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 40%, rgba(166, 121, 54, 0.16) 0%, rgba(82, 13, 29, 0.18) 46%, rgba(42, 4, 13, 0.68) 100%)',
          }}
        />

        {/* Royal Antique Gold Double-Arch Border Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-t-[230px] rounded-b-2xl border border-[#C9A362]/35 sm:inset-3"
        >
          <div className="absolute inset-1.5 rounded-t-[222px] rounded-b-xl border border-[#C9A362]/20" />
        </div>

        {/* Gentle Floating Golden Stardust Motes */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {GOLDEN_MOTES.map((mote, i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.2, 0.85, 0.2], y: [0, -8, 0] }}
              transition={{
                duration: 3.6 + i * 0.4,
                delay: mote.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                left: mote.left,
                top: mote.top,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                boxShadow: '0 0 8px rgba(230, 201, 135, 0.85)',
              }}
              className="absolute rounded-full bg-[#F3DC9F]"
            />
          ))}
        </div>

        {/* Top-Left Replay / Play Stuti Control (shown when autoplay blocked or finished, symmetric with top-right mute) */}
        {(needsUserPlay || stutiCompleted) && (
          <button
            type="button"
            onClick={handleReplayOrPlay}
            title={needsUserPlay ? 'स्तुति सुनें' : 'पुनः सुनें'}
            aria-label={
              needsUserPlay
                ? 'Play Vakratunda Mahakaya Stuti'
                : 'Replay Vakratunda Mahakaya Stuti'
            }
            className="absolute top-[max(1rem,env(safe-area-inset-top))] left-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#D7B26B]/45 bg-[#520D1D]/90 text-[#F4DDA5] shadow-md sm:left-6"
          >
            {needsUserPlay ? (
              <Play className="h-4 w-4 fill-current" />
            ) : (
              <RotateCcw className="h-4 w-4" />
            )}
          </button>
        )}

        {/* Top-Right Audio Mute / Unmute Control */}
        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={
            isMuted || !isPlaying
              ? 'Play Vakratunda Mahakaya Stuti'
              : 'Mute Vakratunda Mahakaya Stuti'
          }
          className="absolute top-[max(1rem,env(safe-area-inset-top))] right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#D7B26B]/45 bg-[#520D1D]/90 text-[#F4DDA5] shadow-md sm:right-6"
        >
          {isMuted || !isPlaying ? (
            <VolumeX className="h-4 w-4 opacity-80" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </button>

        {/* 1. Top Auspicious Hindi Header (positioned comfortably inside the wider arch curve) */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 flex shrink-0 flex-col items-center pt-12 sm:pt-14"
        >
          <p className="px-10 font-devanagari text-[clamp(16px,4.2vw,20px)] font-medium tracking-[0.05em] whitespace-nowrap text-[#E6C987]">
            {ganeshaStuti.headingDevanagari}
          </p>
          <DiamondDivider withLines light className="mt-1.5" />
        </motion.div>

        {/* 2. Middle Scroll-Safe Ganesha & Hindi Stuti Body (overflow-x-hidden prevents any horizontal scrollbar) */}
        <div className="relative z-10 flex min-h-0 w-full max-w-[390px] flex-1 flex-col items-center justify-center gap-3 overflow-x-hidden overflow-y-auto px-2 py-2 sm:gap-4">
          {/* Golden Shree Ganesha Motif */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex shrink-0 items-center justify-center"
          >
            <motion.div
              aria-hidden="true"
              animate={{ scale: [0.96, 1.06, 0.96], opacity: [0.32, 0.62, 0.32] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute h-[clamp(140px,24dvh,228px)] w-[clamp(140px,24dvh,228px)] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(230, 201, 135, 0.3) 0%, rgba(182, 134, 58, 0.12) 48%, transparent 74%)',
              }}
            />

            <div
              className="relative h-[clamp(132px,24dvh,232px)] w-[clamp(132px,24dvh,232px)] overflow-hidden rounded-full"
              style={{
                WebkitMaskImage:
                  'radial-gradient(circle, black 58%, rgba(0,0,0,0.85) 72%, transparent 98%)',
                maskImage:
                  'radial-gradient(circle, black 58%, rgba(0,0,0,0.85) 72%, transparent 98%)',
              }}
            >
              <img
                src={assets.shreeGanesha}
                alt="श्री गणेश"
                referrerPolicy="no-referrer"
                className="h-full w-full scale-[1.06] object-cover"
              />
            </div>
          </motion.div>

          {/* Original Hindi-Only Vakratunda Mahakaya Stuti Synced to Real MP3 Audio */}
          <div className="w-full space-y-1 sm:space-y-2" aria-live="polite">
            {ganeshaStuti.lines.map((line) => {
              const lineStart = line.words[0].startSec;
              const lineEnd = line.words[line.words.length - 1].endSec;
              const isCurrentLine =
                isPlaying && currentTime >= lineStart && currentTime < lineEnd;

              return (
                <p
                  key={line.id}
                  className={`flex flex-wrap items-center justify-center gap-x-2.5 font-devanagari text-[clamp(18px,4.8vw,24px)] leading-[1.45] transition-transform duration-300 sm:gap-x-3 ${
                    isCurrentLine ? 'scale-[1.04]' : 'scale-100'
                  }`}
                >
                  {line.words.map((word) => {
                    const isActive =
                      isPlaying &&
                      !stutiCompleted &&
                      currentTime >= word.startSec &&
                      currentTime < word.endSec;
                    const isPassed =
                      stutiCompleted || (isPlaying && currentTime >= word.endSec);

                    return (
                      <span
                        key={word.text}
                        className={`inline-block transition-all duration-300 ${
                          isActive
                            ? 'scale-[1.08] font-semibold text-[#FFF4CE] drop-shadow-[0_0_16px_rgba(248,214,128,0.95)]'
                            : isPassed || needsUserPlay
                            ? 'text-[#E6C987]'
                            : 'text-[#FAF1E0]/55'
                        }`}
                      >
                        {word.text}
                      </span>
                    );
                  })}
                </p>
              );
            })}
          </div>
        </div>

        {/* 3. Raised Bottom Action Footer — Progress while chanting; Highlighted OPEN INVITATION rises up once stuti completes */}
        <div className="relative z-10 mb-5 flex min-h-[68px] w-full shrink-0 flex-col items-center justify-center gap-2 pt-1 pb-2 sm:mb-7">
          <AnimatePresence mode="wait">
            {!stutiCompleted && needsUserPlay && (
              <motion.button
                key="play-stuti-cta"
                type="button"
                onClick={handleReplayOrPlay}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0, scale: [1, 1.045, 1] }}
                exit={{ opacity: 0, y: -8 }}
                transition={{
                  opacity: { duration: 0.35 },
                  y: { duration: 0.4 },
                  scale: { duration: 1.7, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[#F5E0A6]/90 bg-[#520D1D]/95 px-6 py-2 font-royal-display text-[11px] font-semibold tracking-[0.2em] text-[#FFF3CF] uppercase shadow-[0_8px_22px_rgba(18,2,6,0.5),0_0_20px_rgba(240,206,132,0.38)]"
              >
                <Play className="h-3.5 w-3.5 fill-current text-[#F4DDA5]" />
                <span>TAP TO PLAY STUTI</span>
              </motion.button>
            )}

            {!stutiCompleted && !needsUserPlay && (
              <motion.div
                key="chant-progress"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="h-[2.5px] w-[176px] overflow-hidden rounded-full bg-[#C9A362]/25">
                  <div
                    className="h-full bg-gradient-to-r from-[#B8893D] via-[#F2D997] to-[#D8AF62] transition-all duration-150"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </motion.div>
            )}

            {stutiCompleted && (
              <motion.div
                key="open-invitation-reveal"
                initial={{ opacity: 0, y: 68, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                <motion.button
                  type="button"
                  onClick={handleOpen}
                  animate={{
                    scale: [1, 1.075, 1],
                    boxShadow: [
                      '0 10px 28px rgba(18,2,6,0.55), 0 0 0 3px rgba(247,214,134,0.36), 0 0 26px rgba(252,230,168,0.62)',
                      '0 14px 36px rgba(18,2,6,0.68), 0 0 0 5px rgba(252,230,168,0.62), 0 0 42px rgba(255,240,192,0.95)',
                      '0 10px 28px rgba(18,2,6,0.55), 0 0 0 3px rgba(247,214,134,0.36), 0 0 26px rgba(252,230,168,0.62)',
                    ],
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="group relative mx-auto inline-flex min-h-[48px] items-center justify-center gap-2.5 overflow-hidden rounded-full border-2 border-[#FFF6D9] px-7 py-2.5 font-royal-display text-[11.5px] font-bold tracking-[0.23em] text-[#3B0613] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF4D1] sm:text-[12px]"
                  style={{
                    background:
                      'linear-gradient(135deg, #FFF0C4 0%, #ECC572 48%, #CC973C 100%)',
                  }}
                >
                  {/* Sweeping luminous gold shimmer sheen */}
                  <motion.span
                    aria-hidden="true"
                    animate={{ x: ['-140%', '220%'] }}
                    transition={{
                      duration: 2.1,
                      repeat: Infinity,
                      repeatDelay: 1.0,
                      ease: 'easeInOut',
                    }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                  />

                  <motion.span
                    aria-hidden="true"
                    animate={{ x: [0, 3.5, 0] }}
                    transition={{ duration: 1.05, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative z-10 flex items-center text-[#4D0B1A]"
                  >
                    <ChevronsRight className="h-4 w-4 stroke-[2.6]" />
                  </motion.span>
                  <span className="relative z-10">{ganeshaStuti.openButtonLabel}</span>
                  <motion.span
                    aria-hidden="true"
                    animate={{ x: [0, 4.5, 0] }}
                    transition={{ duration: 1.05, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative z-10 flex items-center text-[#4D0B1A]"
                  >
                    <ChevronsRight className="h-4 w-4 stroke-[2.6]" />
                  </motion.span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
