/**
 * Royal Watches — Evolving Luxury Orchestral & Mechanical Soundtrack
 * Performs an expressive 4-bar D-minor cinematic progression (Dm9 -> Bbmaj7 -> Gm9 -> Asus4/A)
 * combining:
 *  1. Deep atmospheric cello & sub-bass
 *  2. Warm violin/viola string ensemble with concert-hall delay ambience
 *  3. Delicate felt-piano / harp luxury commercial motif
 *  4. Subtle 3 Hz (21,600 vph) mechanical watch escapement tick
 *  5. Scroll-linked harmonic resonance
 */

const SESSION_VOL_KEY = 'rw_audio_volume';
const SESSION_MUTED_KEY = 'rw_audio_muted';

interface ChordBar {
  bass: number;
  pad: number[];
  melody: number[];
}

// D minor 9 -> Bb maj7 -> G minor 9 -> A sus4/A
const PROGRESSION: ChordBar[] = [
  { bass: 73.42, pad: [146.83, 220.0, 261.63, 329.63], melody: [587.33, 698.46, 659.25, 523.25] }, // Dm9
  { bass: 58.27, pad: [116.54, 174.61, 220.0, 293.66], melody: [587.33, 698.46, 880.0, 698.46] },  // Bbmaj7
  { bass: 49.0, pad: [196.0, 233.08, 293.66, 349.23], melody: [587.33, 466.16, 523.25, 440.0] },   // Gm9
  { bass: 55.0, pad: [110.0, 164.81, 220.0, 277.18], melody: [440.0, 523.25, 554.37, 659.25] },    // Asus4 -> A
];

class LuxuryAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private userGain: GainNode | null = null;
  private hallBus: GainNode | null = null;

  private tickTimer: number | null = null;
  private musicTimer: number | null = null;

  private active = false;
  private muted = false;
  private volume = 0.65;
  private stepIndex = 0;
  private lastScrollStep = -1;
  private lifecycleBound = false;

  constructor() {
    try {
      const savedVol = sessionStorage.getItem(SESSION_VOL_KEY);
      if (savedVol !== null) {
        const parsed = parseFloat(savedVol);
        if (!Number.isNaN(parsed)) {
          this.volume = Math.max(0, Math.min(1, parsed));
        }
      }
      const savedMuted = sessionStorage.getItem(SESSION_MUTED_KEY);
      if (savedMuted !== null) {
        this.muted = savedMuted === 'true';
      }
    } catch {
      // Ignore storage access errors
    }
  }

  public isActive(): boolean {
    return this.active;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public getVolume(): number {
    return this.volume;
  }

  private bindLifecycle(): void {
    if (this.lifecycleBound || typeof document === 'undefined') return;
    this.lifecycleBound = true;

    document.addEventListener('visibilitychange', () => {
      if (!this.ctx || !this.masterGain || !this.active) return;
      const now = this.ctx.currentTime;
      if (document.hidden) {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
      } else {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(0.0001, now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.45, now + 1.1);
      }
    });

    window.addEventListener('pagehide', () => {
      this.stop();
    });
  }

  public async start(): Promise<void> {
    if (this.active) return;
    this.bindLifecycle();

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    const now = this.ctx.currentTime;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.45, now + 1.5);

    this.userGain = this.ctx.createGain();
    this.userGain.gain.setValueAtTime(this.muted ? 0 : this.volume, now);

    this.masterGain.connect(this.userGain);
    this.userGain.connect(this.ctx.destination);

    // Concert-hall ambient delay network
    this.hallBus = this.ctx.createGain();
    this.hallBus.gain.setValueAtTime(1.0, now);

    const delayL = this.ctx.createDelay(1.0);
    delayL.delayTime.setValueAtTime(0.36, now);
    const delayFeedback = this.ctx.createGain();
    delayFeedback.gain.setValueAtTime(0.38, now);
    const delayFilter = this.ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.setValueAtTime(1400, now);

    this.hallBus.connect(this.masterGain);
    this.hallBus.connect(delayL);
    delayL.connect(delayFilter);
    delayFilter.connect(delayFeedback);
    delayFeedback.connect(delayL);
    delayFilter.connect(this.masterGain);

    this.active = true;
    this.stepIndex = 0;

    // Trigger first bar immediately, then step every 900ms (4 beats per chord = 3.6s per bar)
    this.advanceMusicStep();
    this.musicTimer = window.setInterval(() => {
      if (!this.active || document.hidden) return;
      this.advanceMusicStep();
    }, 900);

    // Subtle 3 Hz mechanical watch escapement tick
    let tickBeat = 0;
    this.tickTimer = window.setInterval(() => {
      if (!this.active || !this.ctx || !this.masterGain || document.hidden) return;
      this.playEscapementTick(tickBeat % 2 === 0);
      tickBeat++;
    }, 333);
  }

  private advanceMusicStep(): void {
    if (!this.ctx || !this.hallBus) return;
    const barIdx = Math.floor(this.stepIndex / 4) % PROGRESSION.length;
    const beatInBar = this.stepIndex % 4;
    const chord = PROGRESSION[barIdx];

    if (beatInBar === 0) {
      this.playCelloBass(chord.bass, 3.7);
      chord.pad.forEach((freq, i) => {
        this.playStringPad(freq, 3.8, 0.042 - i * 0.005);
      });
    }

    // Felt-piano / harp motif on each beat
    const note = chord.melody[beatInBar];
    this.playPianoNote(note, beatInBar === 0 ? 0.11 : 0.075);

    this.stepIndex++;
  }

  private playCelloBass(freq: number, duration: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(160, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.65);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  private playStringPad(freq: number, duration: number, level: number): void {
    if (!this.ctx || !this.hallBus) return;
    const now = this.ctx.currentTime;

    const oscA = this.ctx.createOscillator();
    const oscB = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    oscA.type = 'sawtooth';
    oscB.type = 'triangle';
    oscA.frequency.setValueAtTime(freq, now);
    oscB.frequency.setValueAtTime(freq, now);
    oscA.detune.setValueAtTime(-6, now);
    oscB.detune.setValueAtTime(6, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(480, now);
    filter.frequency.linearRampToValueAtTime(920, now + duration * 0.45);
    filter.frequency.linearRampToValueAtTime(420, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(level, now + 1.0);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(gain);
    gain.connect(this.hallBus);

    oscA.start(now);
    oscB.start(now);
    oscA.stop(now + duration + 0.05);
    oscB.stop(now + duration + 0.05);
  }

  private playPianoNote(freq: number, level: number): void {
    if (!this.ctx || !this.hallBus) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overGain = this.ctx.createGain();
    overGain.gain.setValueAtTime(0.22, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1800, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + 1.3);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(level, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);

    osc.connect(filter);
    overtone.connect(overGain);
    overGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.hallBus);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 2.0);
    overtone.stop(now + 2.0);
  }

  public stop(): void {
    if (!this.active) return;
    this.active = false;

    if (this.tickTimer !== null) {
      clearInterval(this.tickTimer);
      this.tickTimer = null;
    }
    if (this.musicTimer !== null) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    }
  }

  public setVolume(nextVolume: number): void {
    this.volume = Math.max(0, Math.min(1, nextVolume));
    try {
      sessionStorage.setItem(SESSION_VOL_KEY, String(this.volume));
    } catch {
      // Ignore
    }
    if (this.ctx && this.userGain && !this.muted) {
      this.userGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public setMuted(nextMuted: boolean): void {
    this.muted = nextMuted;
    try {
      sessionStorage.setItem(SESSION_MUTED_KEY, String(this.muted));
    } catch {
      // Ignore
    }
    if (this.ctx && this.userGain) {
      this.userGain.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.06);
    }
  }

  private playEscapementTick(isPrimary: boolean): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(isPrimary ? 2350 : 2050, now);
    osc.frequency.exponentialRampToValueAtTime(380, now + 0.018);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(isPrimary ? 2500 : 2150, now);
    filter.Q.setValueAtTime(4.8, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(isPrimary ? 0.048 : 0.032, now + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.026);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.03);
  }

  public onScrollProgress(progress: number): void {
    if (!this.active || this.muted || !this.ctx || !this.hallBus) return;
    const step = Math.floor(progress * 24);
    if (step === this.lastScrollStep) return;
    this.lastScrollStep = step;

    const barIdx = Math.floor(this.stepIndex / 4) % PROGRESSION.length;
    const notes = PROGRESSION[barIdx].melody;
    const freq = notes[step % notes.length] * 2;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.014, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

    osc.connect(gain);
    gain.connect(this.hallBus);

    osc.start(now);
    osc.stop(now + 0.28);
  }
}

export const luxuryAudio = new LuxuryAudioEngine();
