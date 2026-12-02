/**
 * Gentle Music Controller
 * Attempts to play the configured MP3 file (`birthdayConfig.musicFileUrl`).
 * If no MP3 is placed in `public/audio/theme.mp3`, it smoothly falls back
 * to a soft, romantic Web Audio music-box melody so the music toggle always works.
 */
class GentleMusicController {
  private audioEl: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private loopTimer: number | null = null;
  private isPlaying = false;
  private useFallbackSynth = false;

  // Soft warm music-box arpeggio notes (C major 7 / F major 7 / Am7 / G6)
  private melody = [
    523.25, 659.25, 783.99, 987.77, // Cmaj7
    698.46, 880.0, 1046.5, 880.0, // Fmaj7
    440.0, 523.25, 659.25, 783.99, // Am7
    392.0, 493.88, 587.33, 783.99, // G6
  ];
  private step = 0;

  async toggle(mp3Url?: string): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    }

    if (mp3Url && !this.useFallbackSynth) {
      try {
        if (!this.audioEl) {
          this.audioEl = new Audio(mp3Url);
          this.audioEl.loop = true;
          this.audioEl.volume = 0.35;
        }
        await this.audioEl.play();
        this.isPlaying = true;
        return true;
      } catch {
        // MP3 not supplied or blocked — smoothly fall back to gentle chime synth
        this.useFallbackSynth = true;
      }
    }

    this.startMusicBox();
    this.isPlaying = true;
    return true;
  }

  private startMusicBox() {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    if (!this.audioCtx) {
      this.audioCtx = new AudioContextClass();
    }
    if (this.audioCtx.state === 'suspended') {
      void this.audioCtx.resume();
    }

    const playNote = () => {
      if (!this.audioCtx || !this.isPlaying) return;
      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(this.melody[this.step % this.melody.length], now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.45);

      this.step += 1;
    };

    playNote();
    this.loopTimer = window.setInterval(playNote, 750);
  }

  stop() {
    this.isPlaying = false;
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.loopTimer !== null) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }
}

export const musicController = new GentleMusicController();
