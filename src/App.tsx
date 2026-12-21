import { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronsDown, Volume2, VolumeX } from 'lucide-react';
import { WEDDING_CONFIG, WeddingFunctionId } from './config/weddingConfig';
import { ShreeGaneshaScreen } from './components/ShreeGaneshaScreen';
import { PeonyEnvelopeOpening, EnvelopeStage } from './components/PeonyEnvelopeOpening';
import { MandapHero } from './components/MandapHero';
import { MarkYourCalendarTear } from './components/MarkYourCalendarTear';
import { DeckledCountdown } from './components/DeckledCountdown';
import { FamilyBlessingsAndIntro } from './components/FamilyBlessingsAndIntro';
import { CelebrationsSection } from './components/CelebrationsSection';
import { UdaipurVenueSection } from './components/UdaipurVenueSection';
import { DressCodeCarousel } from './components/DressCodeCarousel';
import { VelvetEnvelopeRsvp } from './components/VelvetEnvelopeRsvp';
import { weddingAudio } from './utils/audioPlayer';

export default function App() {
  // Flow: 1) Peony Envelope (Tap to Open) -> 2) Shree Ganesha Stuti (Open Invitation) -> 3) Home Page
  const [stage, setStage] = useState<EnvelopeStage>('closed');
  const [ganeshaCompleted, setGaneshaCompleted] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [selectedDressCodeId, setSelectedDressCodeId] =
    useState<WeddingFunctionId>('mehndi');
  const [dressCodeTick, setDressCodeTick] = useState(0);

  const timersRef = useRef<number[]>([]);
  const calendarRef = useRef<HTMLDivElement | null>(null);
  const dressCodeRef = useRef<HTMLDivElement | null>(null);
  const themeAudioRef = useRef<HTMLAudioElement | null>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  // Show the Shree Ganesha Stuti screen as soon as the peony envelope flaps begin unfolding
  const showGaneshaScreen =
    !ganeshaCompleted && (stage === 'unfolding' || stage === 'opened');

  // Reveal the Home Screen & scrollable wedding website only after clicking "OPEN INVITATION"
  const isHeroRevealed = stage === 'opened' && ganeshaCompleted;

  // Bind mounted DOM <audio> element & keep play/mute UI strictly synced to real audio state
  useEffect(() => {
    weddingAudio.attachElement(themeAudioRef.current);
    const unsubscribe = weddingAudio.subscribe(setIsAudioPlaying);
    return () => {
      unsubscribe();
      clearTimers();
      weddingAudio.stop();
      weddingAudio.attachElement(null);
    };
  }, [clearTimers]);

  // Lock page scrolling during Screen 1 (Envelope) and Screen 2 (Shree Ganesha Stuti)
  useEffect(() => {
    if (!isHeroRevealed) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isHeroRevealed]);

  // Step 1 -> Step 2: Tap Peony Envelope -> golden stardust -> flaps unfold revealing Shree Ganesha Stuti
  const handleOpenEnvelope = useCallback(() => {
    if (stage !== 'closed') return;
    clearTimers();

    // Begin buffering home theme MP3 in the background so iPhone starts instantaneously on Step 3
    weddingAudio.preload();

    // Phase 1: Golden stardust ring ignites around PN cream wax seal
    setStage('sparkling');

    // Phase 2: Peony flaps part open, revealing Screen 2 (Shree Ganesha & Vakratunda Mahakaya Stuti)
    const unfoldTimer = window.setTimeout(() => {
      setStage('unfolding');
    }, 780);

    // Phase 3: Envelope overlay unmounts completely, leaving Shree Ganesha Stuti centered & active
    const finishTimer = window.setTimeout(() => {
      setStage('opened');
    }, 1880);

    timersRef.current.push(unfoldTimer, finishTimer);
  }, [stage, clearTimers]);

  // Step 2 -> Step 3: Click "OPEN INVITATION" on Shree Ganesha Screen -> start music synchronously inside tap gesture
  const handleOpenInvitationFromGanesha = useCallback(() => {
    weddingAudio.start();
    setGaneshaCompleted(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleToggleAudio = useCallback(() => {
    weddingAudio.toggle();
  }, []);

  const handleScrollDown = useCallback(() => {
    calendarRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleSelectDressCode = useCallback((functionId: WeddingFunctionId) => {
    setSelectedDressCodeId(functionId);
    setDressCodeTick((t) => t + 1);
    dressCodeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleKeepScrolling = useCallback(() => {
    const nearBottom =
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;
    if (nearBottom) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const stepPx = Math.round(window.innerHeight * 0.65);
    window.scrollBy({ top: stepPx, behavior: 'smooth' });
  }, []);

  return (
    <div className="royal-desktop-stage min-h-screen w-full">
      {/* Mounted DOM Audio Element with 44.1kHz MP3 + M4A Fallback for 100% iPhone Safari Reliability */}
      <audio ref={themeAudioRef} loop preload="auto" playsInline>
        <source src={WEDDING_CONFIG.assets.themeMusicMp3Src} type="audio/mpeg" />
        <source src={WEDDING_CONFIG.assets.themeMusicSrc} type="audio/mp4" />
      </audio>

      {/* FIRST SCREEN: Embossed Burgundy Peony Envelope & Golden Stardust Opening */}
      <PeonyEnvelopeOpening stage={stage} onTapOpen={handleOpenEnvelope} />

      {/* SECOND SCREEN: Sacred Golden Shree Ganesha & Vakratunda Mahakaya Stuti */}
      <AnimatePresence>
        {showGaneshaScreen && (
          <ShreeGaneshaScreen onOpenInvitation={handleOpenInvitationFromGanesha} />
        )}
      </AnimatePresence>

      {/* THIRD SCREEN: Centered Editorial Wedding Invitation Home Page & Scroll Sheet */}
      <main className="royal-parchment-bg relative mx-auto min-h-screen w-full max-w-[500px] shadow-[0_24px_70px_rgba(14,1,5,0.55)] sm:border-x sm:border-[#D6B16A]/20">
        {/* Rock-Solid Sticky Top-Right Sound Button (Zero Floating, Zero Animation, Zero iOS Bottom-Bar Jump) */}
        {isHeroRevealed && (
          <div className="pointer-events-none sticky top-[max(0.875rem,env(safe-area-inset-top))] z-50 flex h-0 w-full justify-end overflow-visible pr-3.5">
            <button
              type="button"
              onClick={handleToggleAudio}
              aria-label={isAudioPlaying ? 'Mute wedding music' : 'Play wedding music'}
              aria-pressed={isAudioPlaying}
              className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#D7B26B]/65 bg-[#520D1D]/95 text-[#FAF1E0] shadow-[0_6px_18px_rgba(24,2,7,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7B26B]"
            >
              {isAudioPlaying ? (
                <Volume2 className="h-5 w-5" />
              ) : (
                <VolumeX className="h-5 w-5 opacity-80" />
              )}
            </button>
          </div>
        )}

        {/* 1. Home Hero & Scroll-Linked Golden Butterfly Reveal + Deep Burgundy PN Monogram Intro */}
        <MandapHero isRevealed={isHeroRevealed} onScrollDown={handleScrollDown} />

        {/* 2. Interactive "MARK YOUR CALENDAR" Swipe-to-Tear Paper Reveal */}
        <div ref={calendarRef}>
          <MarkYourCalendarTear />
        </div>

        {/* 3. Deckled Paper "Counting down to OUR SPECIAL DAY" */}
        <DeckledCountdown />

        {/* 4. Deep Burgundy Family Blessings Arches */}
        <FamilyBlessingsAndIntro />

        {/* 5. Royal Toran & Celebrations Folio Cards */}
        <CelebrationsSection onSelectDressCode={handleSelectDressCode} />

        {/* 6. Deep Burgundy Couture Lookbook Dress Code */}
        <div ref={dressCodeRef}>
          <DressCodeCarousel
            selectedFunctionId={selectedDressCodeId}
            selectionTick={dressCodeTick}
          />
        </div>

        {/* 7. Rajkot Wedding Venues & Interactive Google Maps */}
        <UdaipurVenueSection />

        {/* 8. Warm Wishes */}
        <VelvetEnvelopeRsvp />
      </main>

      {/* Persistent High-Contrast Highlighted KEEP SCROLLING Button Visible Throughout the Entire Website */}
      {isHeroRevealed && (
        <div className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-4">
          <motion.button
            type="button"
            onClick={handleKeepScrolling}
            aria-label="Keep scrolling through the wedding invitation"
            animate={{
              scale: [1, 1.07, 1],
              boxShadow: [
                '0 10px 28px rgba(24,2,8,0.55), 0 0 0 3px rgba(82,13,29,0.78), 0 0 22px rgba(247,214,134,0.55)',
                '0 12px 34px rgba(24,2,8,0.68), 0 0 0 4px rgba(82,13,29,0.9), 0 0 34px rgba(252,230,168,0.92)',
                '0 10px 28px rgba(24,2,8,0.55), 0 0 0 3px rgba(82,13,29,0.78), 0 0 22px rgba(247,214,134,0.55)',
              ],
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 1.65, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-auto relative inline-flex min-h-[46px] items-center gap-2.5 overflow-hidden rounded-full border-2 border-[#FFF4D1] px-6 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0CE84]"
            style={{
              background:
                'linear-gradient(135deg, #FCEAC0 0%, #E7BE6A 50%, #C9963D 100%)',
            }}
          >
            {/* Sweeping luminous gold shimmer sheen to naturally catch the eye */}
            <motion.span
              aria-hidden="true"
              animate={{ x: ['-140%', '220%'] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                repeatDelay: 1.1,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/55 to-transparent"
            />

            <motion.span
              aria-hidden="true"
              animate={{ y: [-2, 3.5, -2] }}
              transition={{ duration: 1.05, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 flex items-center text-[#4D0B1A]"
            >
              <ChevronsDown className="h-4 w-4 stroke-[2.6]" />
            </motion.span>
            <span className="relative z-10 font-royal-display text-[11px] font-bold tracking-[0.23em] text-[#3B0613] uppercase sm:text-[11.5px]">
              KEEP SCROLLING
            </span>
            <motion.span
              aria-hidden="true"
              animate={{ y: [-2, 3.5, -2] }}
              transition={{ duration: 1.05, delay: 0.14, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 flex items-center text-[#4D0B1A]"
            >
              <ChevronsDown className="h-4 w-4 stroke-[2.6]" />
            </motion.span>
          </motion.button>
        </div>
      )}
    </div>
  );
}
