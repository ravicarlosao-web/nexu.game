class SoundEngine {
  private ctx: AudioContext | null = null;
  public muted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
    delay = 0,
    slideTo?: number,
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    this.playTone(540, 0.055, 'triangle', 0.05, 0, 420);
  }

  hire() {
    this.playTone(392, 0.09, 'triangle', 0.07, 0);
    this.playTone(523.25, 0.14, 'triangle', 0.08, 0.07);
  }

  upgrade() {
    this.playTone(330, 0.09, 'sine', 0.07, 0);
    this.playTone(440, 0.09, 'sine', 0.07, 0.06);
    this.playTone(659.25, 0.16, 'triangle', 0.09, 0.12);
  }

  contractDone() {
    this.playTone(587.33, 0.08, 'triangle', 0.08, 0);
    this.playTone(783.99, 0.1, 'triangle', 0.08, 0.06);
    this.playTone(1046.5, 0.22, 'sine', 0.1, 0.13);
  }

  levelUp() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.18, 'triangle', 0.09, idx * 0.075);
    });
  }

  loan() {
    this.playTone(220, 0.08, 'square', 0.035, 0);
    this.playTone(440, 0.14, 'triangle', 0.07, 0.07);
  }

  error() {
    this.playTone(210, 0.12, 'sawtooth', 0.04, 0, 150);
  }
}

export const soundEngine = new SoundEngine();
