import { WEDDING_CONFIG } from '../config/weddingConfig';

type PlayStateListener = (playing: boolean) => void;

function isIOSDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return (
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

/**
 * Reliable cross-platform (iOS Safari, iOS WebViews, Android, Desktop) wedding music controller.
 * Uses a mounted DOM <audio playsInline> element with MP3 + M4A sources, synchronous gesture
 * playback, no read-only volume hacks on iOS, and native audio event listeners for exact state sync.
 */
class RoyalWeddingAudioPlayer {
  private audio: HTMLAudioElement | null = null;
  private listeners = new Set<PlayStateListener>();
  private fadeRaf: number | null = null;
  private userPaused = false;
  private unlockBound = false;
  private readonly targetVolume = 0.78;

  private notify(playing: boolean) {
    this.listeners.forEach((cb) => cb(playing));
  }

  private handleNativePlay = () => {
    this.disarmGestureRetry();
    this.notify(true);
  };

  private handleNativePause = () => {
    this.notify(false);
  };

  private handleGestureRetry = () => {
    if (this.userPaused) {
      this.disarmGestureRetry();
      return;
    }
    this.start();
  };

  private armGestureRetry() {
    if (this.unlockBound || typeof document === 'undefined') return;
    this.unlockBound = true;
    document.addEventListener('touchend', this.handleGestureRetry, { passive: true });
    document.addEventListener('click', this.handleGestureRetry, { passive: true });
  }

  private disarmGestureRetry() {
    if (!this.unlockBound || typeof document === 'undefined') return;
    this.unlockBound = false;
    document.removeEventListener('touchend', this.handleGestureRetry);
    document.removeEventListener('click', this.handleGestureRetry);
  }

  private cancelFade() {
    if (this.fadeRaf !== null) {
      window.cancelAnimationFrame(this.fadeRaf);
      this.fadeRaf = null;
    }
  }

  private fadeInDesktop(audio: HTMLAudioElement) {
    if (isIOSDevice()) return;
    this.cancelFade();
    const startVol = 0.12;
    const endVol = this.targetVolume;
    const durationMs = 850;
    try {
      audio.volume = startVol;
    } catch {
      return;
    }
    const startTime = performance.now();
    const step = (now: number) => {
      if (!this.audio || this.audio.paused) {
        this.fadeRaf = null;
        return;
      }
      const t = Math.min(1, (now - startTime) / durationMs);
      try {
        this.audio.volume = Math.max(0, Math.min(1, startVol + (endVol - startVol) * t));
      } catch {
        this.fadeRaf = null;
        return;
      }
      if (t < 1) {
        this.fadeRaf = window.requestAnimationFrame(step);
      } else {
        this.fadeRaf = null;
      }
    };
    this.fadeRaf = window.requestAnimationFrame(step);
  }

  public attachElement(el: HTMLAudioElement | null): void {
    if (this.audio === el) return;
    if (this.audio) {
      this.audio.removeEventListener('play', this.handleNativePlay);
      this.audio.removeEventListener('playing', this.handleNativePlay);
      this.audio.removeEventListener('pause', this.handleNativePause);
      this.audio.removeEventListener('ended', this.handleNativePause);
    }
    this.audio = el;
    if (el) {
      el.loop = true;
      el.preload = 'auto';
      el.setAttribute('playsinline', 'true');
      el.setAttribute('webkit-playsinline', 'true');
      el.addEventListener('play', this.handleNativePlay);
      el.addEventListener('playing', this.handleNativePlay);
      el.addEventListener('pause', this.handleNativePause);
      el.addEventListener('ended', this.handleNativePause);
    }
  }

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      const el = new Audio(WEDDING_CONFIG.assets.themeMusicMp3Src);
      el.loop = true;
      el.preload = 'auto';
      this.attachElement(el);
    }
    return this.audio;
  }

  public subscribe(listener: PlayStateListener): () => void {
    this.listeners.add(listener);
    listener(this.isCurrentlyPlaying());
    return () => {
      this.listeners.delete(listener);
    };
  }

  public isCurrentlyPlaying(): boolean {
    return Boolean(this.audio && !this.audio.paused && !this.audio.ended);
  }

  /** Warm up buffering during Screen 1/2 so Screen 3 starts instantaneously on iOS */
  public preload(): void {
    const audio = this.ensureAudio();
    if (!audio) return;
    if (audio.readyState === 0) {
      try {
        audio.load();
      } catch {
        // Ignore preload errors
      }
    }
  }

  public start(): boolean {
    const audio = this.ensureAudio();
    if (!audio) return false;

    this.userPaused = false;
    this.cancelFade();
    audio.muted = false;

    if (!audio.paused && !audio.ended) {
      this.notify(true);
      return true;
    }

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          this.disarmGestureRetry();
          this.fadeInDesktop(audio);
          this.notify(true);
        })
        .catch(() => {
          this.notify(false);
          if (!this.userPaused) {
            this.armGestureRetry();
          }
        });
    } else {
      this.fadeInDesktop(audio);
      this.notify(true);
    }

    return true;
  }

  public stop(): void {
    this.userPaused = true;
    this.disarmGestureRetry();
    this.cancelFade();

    const audio = this.audio;
    if (!audio) {
      this.notify(false);
      return;
    }

    audio.pause();
    this.notify(false);
  }

  public toggle(): boolean {
    if (this.isCurrentlyPlaying()) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }
}

export const weddingAudio = new RoyalWeddingAudioPlayer();
