// Upgraded Procedural Web Audio Adventure Music & Cartoon Sound Engine
// 100% original, energetic, playful cartoon adventure soundtrack with seamless looping

class SoundManager {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private isMusicPlaying: boolean = false;
  private sfxEnabled: boolean = true;
  private musicEnabled: boolean = true;
  private sfxVolume: number = 0.8;
  private musicVolume: number = 0.5;

  // Music Scheduler State
  private schedulerTimer: number | null = null;
  private nextNoteTime: number = 0;
  private currentStep: number = 0;

  constructor() {
    this.loadPreferences();
  }

  private loadPreferences() {
    try {
      const saved = localStorage.getItem('itihasa_audio_settings_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.sfxEnabled === 'boolean') this.sfxEnabled = parsed.sfxEnabled;
        if (typeof parsed.musicEnabled === 'boolean') this.musicEnabled = parsed.musicEnabled;
        if (typeof parsed.sfxVolume === 'number') this.sfxVolume = parsed.sfxVolume;
        if (typeof parsed.musicVolume === 'number') this.musicVolume = parsed.musicVolume;
      }
    } catch {
      // fallback
    }
  }

  private savePreferences() {
    try {
      localStorage.setItem('itihasa_audio_settings_v2', JSON.stringify({
        sfxEnabled: this.sfxEnabled,
        musicEnabled: this.musicEnabled,
        sfxVolume: this.sfxVolume,
        musicVolume: this.musicVolume
      }));
    } catch {
      // ignore
    }
  }

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.musicGain.gain.setValueAtTime(this.musicEnabled ? this.musicVolume * 0.22 : 0, this.ctx.currentTime);
      this.sfxGain.gain.setValueAtTime(this.sfxEnabled ? this.sfxVolume * 0.4 : 0, this.ctx.currentTime);

      this.musicGain.connect(this.ctx.destination);
      this.sfxGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setSoundEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
    this.savePreferences();
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setValueAtTime(enabled ? this.sfxVolume * 0.4 : 0, this.ctx.currentTime);
    }
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    this.savePreferences();
    if (!enabled && this.isMusicPlaying) {
      this.stopMusic();
    } else if (enabled && !this.isMusicPlaying) {
      this.startAmbientMusic();
    }
  }

  public setVolume(sfxVol: number, musicVol: number) {
    this.sfxVolume = sfxVol;
    this.musicVolume = musicVol;
    this.savePreferences();
    this.initCtx();
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setValueAtTime(this.sfxEnabled ? Math.max(0, Math.min(1, sfxVol * 0.4)) : 0, this.ctx.currentTime);
    }
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setValueAtTime(this.musicEnabled ? Math.max(0, Math.min(1, musicVol * 0.22)) : 0, this.ctx.currentTime);
    }
  }

  public getPreferences() {
    return {
      sfxEnabled: this.sfxEnabled,
      musicEnabled: this.musicEnabled,
      sfxVolume: this.sfxVolume,
      musicVolume: this.musicVolume
    };
  }

  // --- PLAYFUL, ENERGETIC ADVENTURE BACKGROUND SOUNDTRACK ---
  // A jaunty, cheerful 16-bar melodic cartoon loop (120 BPM) that plays seamlessly across questions without abrupt cuts!
  public startAmbientMusic() {
    if (!this.musicEnabled || this.isMusicPlaying) return;
    this.initCtx();
    if (!this.ctx || !this.musicGain) return;

    this.isMusicPlaying = true;
    this.currentStep = 0;
    this.nextNoteTime = this.ctx.currentTime + 0.1;
    this.scheduleAdventureLoop();
  }

  private scheduleAdventureLoop() {
    if (!this.isMusicPlaying || !this.ctx || !this.musicGain) return;

    const tempoBPM = 124;
    const sixteenth = 60 / tempoBPM / 4; // 0.121s per 16th note

    // Melodic notes: C Major playful adventure scale (Marimba & Glockenspiel timbre)
    // C4=261.63, D4=293.66, E4=329.63, F4=349.23, G4=392.00, A4=440.00, B4=493.88, C5=523.25, D5=587.33, E5=659.25, G5=783.99
    const melodyPattern = [
      // Bar 1: C Major bouncing motif
      523.25, 0, 659.25, 523.25, 783.99, 0, 659.25, 0,
      // Bar 2: G Major cheerful step
      587.33, 0, 493.88, 0, 587.33, 659.25, 587.33, 0,
      // Bar 3: A Minor playful trot
      440.00, 0, 523.25, 0, 659.25, 0, 523.25, 440.00,
      // Bar 4: F Major to G Major resolve
      349.23, 0, 440.00, 523.25, 392.00, 0, 493.88, 0,
      // Bar 5: Higher octave flourish
      659.25, 0, 783.99, 0, 1046.50, 0, 783.99, 659.25,
      // Bar 6: Playful syncopated run
      587.33, 659.25, 587.33, 493.88, 392.00, 0, 493.88, 0,
      // Bar 7: Jaunty walking notes
      440.00, 523.25, 659.25, 783.99, 659.25, 523.25, 440.00, 0,
      // Bar 8: Cheerful resolve
      523.25, 0, 392.00, 0, 523.25, 0, 0, 0
    ];

    // Bassline accompaniment (Plucked Pizzicato Bass)
    const bassPattern = [
      130.81, 0, 196.00, 0, 130.81, 0, 196.00, 0, // C
      98.00, 0, 146.83, 0, 98.00, 0, 146.83, 0,   // G
      110.00, 0, 164.81, 0, 110.00, 0, 164.81, 0, // Am
      87.31, 0, 130.81, 0, 98.00, 0, 146.83, 0,   // F -> G
      130.81, 0, 196.00, 0, 130.81, 0, 196.00, 0, // C
      98.00, 0, 146.83, 0, 98.00, 0, 146.83, 0,   // G
      110.00, 0, 164.81, 0, 110.00, 0, 164.81, 0, // Am
      130.81, 0, 196.00, 0, 130.81, 0, 0, 0        // C resolve
    ];

    // Lookahead schedule up to 0.4 seconds ahead
    while (this.nextNoteTime < this.ctx.currentTime + 0.4) {
      const stepIdx = this.currentStep % melodyPattern.length;
      const freq = melodyPattern[stepIdx];
      const bassFreq = bassPattern[stepIdx];

      // Play melody note if not a rest
      if (freq > 0) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.nextNoteTime);

        // Warm playful acoustic marimba harmonic
        const osc2 = this.ctx.createOscillator();
        const gain2 = this.ctx.createGain();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(freq * 2, this.nextNoteTime);

        gain.gain.setValueAtTime(0.09, this.nextNoteTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.nextNoteTime + sixteenth * 1.8);

        gain2.gain.setValueAtTime(0.04, this.nextNoteTime);
        gain2.gain.exponentialRampToValueAtTime(0.0001, this.nextNoteTime + sixteenth * 1.2);

        osc.connect(gain);
        osc2.connect(gain2);
        gain.connect(this.musicGain);
        gain2.connect(this.musicGain);

        osc.start(this.nextNoteTime);
        osc2.start(this.nextNoteTime);
        osc.stop(this.nextNoteTime + sixteenth * 2);
        osc2.stop(this.nextNoteTime + sixteenth * 2);
      }

      // Play bass note
      if (bassFreq > 0) {
        const bOsc = this.ctx.createOscillator();
        const bGain = this.ctx.createGain();
        bOsc.type = 'triangle';
        bOsc.frequency.setValueAtTime(bassFreq, this.nextNoteTime);

        bGain.gain.setValueAtTime(0.12, this.nextNoteTime);
        bGain.gain.exponentialRampToValueAtTime(0.001, this.nextNoteTime + sixteenth * 2.5);

        bOsc.connect(bGain);
        bGain.connect(this.musicGain);

        bOsc.start(this.nextNoteTime);
        bOsc.stop(this.nextNoteTime + sixteenth * 3);
      }

      this.nextNoteTime += sixteenth * 2; // Move by eighth note
      this.currentStep++;
    }

    this.schedulerTimer = window.setTimeout(() => this.scheduleAdventureLoop(), 100);
  }

  public stopMusic() {
    this.isMusicPlaying = false;
    if (this.schedulerTimer) {
      clearTimeout(this.schedulerTimer);
      this.schedulerTimer = null;
    }
  }

  // --- CARTOON SOUND EFFECTS ---

  // Correct Answer: Cheerful cartoon xylophone arpeggio + Jerry cheese munch!
  public playCorrectAnswer() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    // Bouncy rising xylophone (C5, E5, G5, C6)
    [523.25, 659.25, 783.99, 1046.50].forEach((f, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t + idx * 0.07);

      gain.gain.setValueAtTime(0.25, t + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.07 + 0.22);

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t + idx * 0.07);
      osc.stop(t + idx * 0.07 + 0.24);
    });

    // Jerry Cheese Munch sound (satisfying pop-crunch)
    setTimeout(() => {
      if (!this.ctx || !this.sfxGain) return;
      const t2 = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(700, t2);
      osc.frequency.exponentialRampToValueAtTime(1400, t2 + 0.08);
      osc.frequency.exponentialRampToValueAtTime(900, t2 + 0.16);

      gain.gain.setValueAtTime(0.2, t2);
      gain.gain.exponentialRampToValueAtTime(0.001, t2 + 0.18);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t2);
      osc.stop(t2 + 0.2);
    }, 240);
  }

  // Wrong Answer: Funny slide-down slip whistle + rubbery cartoon boing!
  public playWrongAnswer() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    // Comical slide whistle down
    const whistle = this.ctx.createOscillator();
    const wGain = this.ctx.createGain();
    whistle.type = 'sine';
    whistle.frequency.setValueAtTime(950, t);
    whistle.frequency.exponentialRampToValueAtTime(260, t + 0.35);

    wGain.gain.setValueAtTime(0.18, t);
    wGain.gain.exponentialRampToValueAtTime(0.001, t + 0.38);

    whistle.connect(wGain);
    wGain.connect(this.sfxGain);
    whistle.start(t);
    whistle.stop(t + 0.4);

    // Rubbery cartoon boing!
    setTimeout(() => {
      if (!this.ctx || !this.sfxGain) return;
      const t2 = this.ctx.currentTime;
      const boing = this.ctx.createOscillator();
      const bGain = this.ctx.createGain();
      boing.type = 'triangle';
      boing.frequency.setValueAtTime(220, t2);
      boing.frequency.exponentialRampToValueAtTime(80, t2 + 0.22);

      bGain.gain.setValueAtTime(0.22, t2);
      bGain.gain.exponentialRampToValueAtTime(0.001, t2 + 0.25);

      boing.connect(bGain);
      bGain.connect(this.sfxGain);
      boing.start(t2);
      boing.stop(t2 + 0.26);
    }, 260);
  }

  // 3 Consecutive Correct Answers: Grand cheerful Tom & Jerry fanfare!
  public playStreakCelebration() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    notes.forEach((f, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t + i * 0.1);

      gain.gain.setValueAtTime(0.2, t + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.1 + 0.4);

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t + i * 0.1);
      osc.stop(t + i * 0.1 + 0.42);
    });
  }

  // 3 Consecutive Wrong Answers: Gentle slapstick catch & warm harp encouragement
  public playStreakEncouragement() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    // Cartoon "bonk-thump"
    const bonk = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    bonk.type = 'triangle';
    bonk.frequency.setValueAtTime(320, t);
    bonk.frequency.exponentialRampToValueAtTime(140, t + 0.2);
    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    bonk.connect(gain);
    gain.connect(this.sfxGain);
    bonk.start(t);
    bonk.stop(t + 0.24);

    // Warm encouraging chord
    [392.00, 493.88, 587.33, 783.99].forEach((f, i) => {
      const osc = this.ctx!.createOscillator();
      const g = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t + 0.25 + i * 0.08);
      g.gain.setValueAtTime(0.12, t + 0.25 + i * 0.08);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.25 + i * 0.08 + 0.5);
      osc.connect(g);
      g.connect(this.sfxGain!);
      osc.start(t + 0.25 + i * 0.08);
      osc.stop(t + 0.25 + i * 0.08 + 0.55);
    });
  }

  // Level Complete: Triumphant adventure victory fanfare!
  public playLevelComplete() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    const melody = [523.25, 523.25, 523.25, 659.25, 783.99, 1046.50];
    const delays = [0, 0.12, 0.24, 0.36, 0.52, 0.75];
    const durations = [0.1, 0.1, 0.1, 0.14, 0.2, 0.7];

    melody.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t + delays[idx]);
      gain.gain.setValueAtTime(0.25, t + delays[idx]);
      gain.gain.exponentialRampToValueAtTime(0.001, t + delays[idx] + durations[idx]);
      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t + delays[idx]);
      osc.stop(t + delays[idx] + durations[idx] + 0.05);
    });
  }

  // Level Unlocked: Shimmering portal chime
  public playLevelUnlocked() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98].forEach((freq, i) => {
      const bell = this.ctx!.createOscillator();
      const bGain = this.ctx!.createGain();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(freq, t + i * 0.08);
      bGain.gain.setValueAtTime(0.18, t + i * 0.08);
      bGain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.08 + 0.6);
      bell.connect(bGain);
      bGain.connect(this.sfxGain!);
      bell.start(t + i * 0.08);
      bell.stop(t + i * 0.08 + 0.65);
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
    osc.frequency.setValueAtTime(580, t);
    osc.frequency.exponentialRampToValueAtTime(320, t + 0.05);
    gain.gain.setValueAtTime(0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.07);
  }
}

export const soundManager = new SoundManager();
