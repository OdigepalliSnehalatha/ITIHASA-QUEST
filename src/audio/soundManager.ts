// Procedural Web Audio API Sound Engine
// Zero external asset dependencies, works offline and instantly!

class SoundManager {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private musicOscillators: OscillatorNode[] = [];
  private isMusicPlaying: boolean = false;
  private sfxEnabled: boolean = true;
  private musicEnabled: boolean = true;
  private currentMusicTimer: number | null = null;

  constructor() {
    // AudioContext will be initialized on first user interaction
  }

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.musicGain.gain.setValueAtTime(0.25, this.ctx.currentTime);
      this.sfxGain.gain.setValueAtTime(0.4, this.ctx.currentTime);

      this.musicGain.connect(this.ctx.destination);
      this.sfxGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setSoundEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (!enabled && this.isMusicPlaying) {
      this.stopMusic();
    } else if (enabled && !this.isMusicPlaying) {
      this.startAmbientMusic();
    }
  }

  public setVolume(sfxVol: number, musicVol: number) {
    this.initCtx();
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setValueAtTime(Math.max(0, Math.min(1, sfxVol * 0.5)), this.ctx.currentTime);
    }
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setValueAtTime(Math.max(0, Math.min(1, musicVol * 0.3)), this.ctx.currentTime);
    }
  }

  // --- Cartoon & Game SFX ---

  // Rule A: Jerry celebration & correct answer
  public playCorrectAnswer() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    // Ascending celebratory arpeggio (C5 -> E5 -> G5 -> C6)
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t + idx * 0.08);

      gain.gain.setValueAtTime(0.2, t + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.08 + 0.3);

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t + idx * 0.08);
      osc.stop(t + idx * 0.08 + 0.32);
    });

    // Sparkling cheese collect chime
    setTimeout(() => this.playCheeseCollect(), 200);
  }

  // Jerry cheese munch
  public playCheeseCollect() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, t);
    osc.frequency.exponentialRampToValueAtTime(1760, t + 0.15);

    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.22);
  }

  // Rule B: Wrong answer & Tom chases Jerry
  public playWrongAnswer() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    // Cartoon comic slide-down "womp-womp"
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(260, t);
    osc.frequency.linearRampToValueAtTime(130, t + 0.3);

    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.35);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.38);

    // Funny slide whistle chase tone
    const whistle = this.ctx.createOscillator();
    const whistleGain = this.ctx.createGain();
    whistle.type = 'sine';
    whistle.frequency.setValueAtTime(600, t + 0.25);
    whistle.frequency.exponentialRampToValueAtTime(1400, t + 0.5);
    whistle.frequency.exponentialRampToValueAtTime(500, t + 0.75);

    whistleGain.gain.setValueAtTime(0.15, t + 0.25);
    whistleGain.gain.exponentialRampToValueAtTime(0.001, t + 0.8);

    whistle.connect(whistleGain);
    whistleGain.connect(this.sfxGain);
    whistle.start(t + 0.25);
    whistle.stop(t + 0.82);
  }

  // Rule C: Three consecutive correct answers
  public playStreakCelebration() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    // Grand fanfare
    const chords = [
      [523.25, 659.25, 783.99], // C Major
      [587.33, 739.99, 880.00], // D Major
      [659.25, 830.61, 987.77], // E Major
      [1046.50, 1318.51, 1567.98] // High C Major
    ];

    chords.forEach((chord, i) => {
      const stepTime = t + i * 0.15;
      chord.forEach(f => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, stepTime);
        gain.gain.setValueAtTime(0.15, stepTime);
        gain.gain.exponentialRampToValueAtTime(0.001, stepTime + 0.4);
        osc.connect(gain);
        gain.connect(this.sfxGain!);
        osc.start(stepTime);
        osc.stop(stepTime + 0.42);
      });
    });
  }

  // Rule D: Three consecutive wrong answers (Tom catches Jerry, gentle encouragement)
  public playStreakEncouragement() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    // Harmless comic "boing-thump"
    const boing = this.ctx.createOscillator();
    const boingGain = this.ctx.createGain();
    boing.type = 'triangle';
    boing.frequency.setValueAtTime(320, t);
    boing.frequency.exponentialRampToValueAtTime(110, t + 0.25);
    boingGain.gain.setValueAtTime(0.2, t);
    boingGain.gain.exponentialRampToValueAtTime(0.01, t + 0.3);

    boing.connect(boingGain);
    boingGain.connect(this.sfxGain);
    boing.start(t);
    boing.stop(t + 0.32);

    // Warm encouraging harp-like chord
    const warmNotes = [392.00, 493.88, 587.33, 783.99]; // G Major
    warmNotes.forEach((f, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t + 0.35 + idx * 0.08);
      gain.gain.setValueAtTime(0.12, t + 0.35 + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35 + idx * 0.08 + 0.6);
      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t + 0.35 + idx * 0.08);
      osc.stop(t + 0.35 + idx * 0.08 + 0.65);
    });
  }

  // Rule E: Level complete fanfare
  public playLevelComplete() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    // Royal trumpets
    const melody = [523.25, 523.25, 523.25, 659.25, 783.99, 1046.50];
    const delays = [0, 0.12, 0.24, 0.36, 0.54, 0.8];
    const lens = [0.1, 0.1, 0.1, 0.16, 0.24, 0.8];

    melody.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t + delays[idx]);
      gain.gain.setValueAtTime(0.2, t + delays[idx]);
      gain.gain.exponentialRampToValueAtTime(0.001, t + delays[idx] + lens[idx]);
      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t + delays[idx]);
      osc.stop(t + delays[idx] + lens[idx] + 0.05);
    });
  }

  // Rule F: Unlock new level / world portal sound
  public playLevelUnlocked() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    // Shimmering celestial chord with sweeping frequency
    const sweep = this.ctx.createOscillator();
    const sweepGain = this.ctx.createGain();
    sweep.type = 'sine';
    sweep.frequency.setValueAtTime(300, t);
    sweep.frequency.exponentialRampToValueAtTime(1600, t + 0.8);
    sweepGain.gain.setValueAtTime(0.2, t);
    sweepGain.gain.exponentialRampToValueAtTime(0.001, t + 0.9);

    sweep.connect(sweepGain);
    sweepGain.connect(this.sfxGain);
    sweep.start(t);
    sweep.stop(t + 0.95);

    // Chime bells
    [880, 1108.73, 1318.51, 1760].forEach((freq, i) => {
      const bell = this.ctx!.createOscillator();
      const bGain = this.ctx!.createGain();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(freq, t + 0.4 + i * 0.12);
      bGain.gain.setValueAtTime(0.18, t + 0.4 + i * 0.12);
      bGain.gain.exponentialRampToValueAtTime(0.001, t + 0.4 + i * 0.12 + 0.7);
      bell.connect(bGain);
      bGain.connect(this.sfxGain!);
      bell.start(t + 0.4 + i * 0.12);
      bell.stop(t + 0.4 + i * 0.12 + 0.75);
    });
  }

  // Click & UI sound
  public playClick() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, t);
    osc.frequency.exponentialRampToValueAtTime(300, t + 0.05);
    gain.gain.setValueAtTime(0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.07);
  }

  // --- Indian Ambient Drone & Sitar Melody ---
  public startAmbientMusic() {
    if (!this.musicEnabled || this.isMusicPlaying) return;
    this.initCtx();
    if (!this.ctx || !this.musicGain) return;

    this.isMusicPlaying = true;
    const t = this.ctx.currentTime;

    // Tanpura Drone (Sa - Pa - Sa' - Sa base: C#3 / 138.59 Hz, G#3 / 207.65 Hz)
    const droneFreqs = [138.59, 207.65, 277.18, 69.3];
    droneFreqs.forEach(freq => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      const filter = this.ctx!.createBiquadFilter();

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(600, t);

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.03, t);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain!);
      osc.start(t);
      this.musicOscillators.push(osc);
    });

    // Indian Raga Mohanam / Bhupali scale notes (Sa, Ri, Ga, Pa, Dha)
    const ragaNotes = [277.18, 311.13, 349.23, 415.30, 466.16, 554.37, 622.25, 698.46];

    const playMelodyNote = () => {
      if (!this.isMusicPlaying || !this.ctx || !this.musicGain) return;
      const noteTime = this.ctx.currentTime;
      const note = ragaNotes[Math.floor(Math.random() * ragaNotes.length)];
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      // Sitar-like acoustic attack and slow resonance
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note, noteTime);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(note * 1.5, noteTime);
      filter.Q.setValueAtTime(3, noteTime);

      gain.gain.setValueAtTime(0.08, noteTime);
      gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 1.2);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);

      osc.start(noteTime);
      osc.stop(noteTime + 1.25);

      const nextDelay = 1200 + Math.random() * 2000;
      this.currentMusicTimer = window.setTimeout(playMelodyNote, nextDelay);
    };

    this.currentMusicTimer = window.setTimeout(playMelodyNote, 800);
  }

  public stopMusic() {
    this.isMusicPlaying = false;
    if (this.currentMusicTimer) {
      clearTimeout(this.currentMusicTimer);
      this.currentMusicTimer = null;
    }
    this.musicOscillators.forEach(osc => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore
      }
    });
    this.musicOscillators = [];
  }
}

export const soundManager = new SoundManager();
