// Child-Friendly Catchy Adventure Music & Slapstick Cartoon Sound Engine
// Original upbeat adventure soundtrack with live Web Audio scheduler and cartoon props sounds

class SoundManager {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private isMusicPlaying: boolean = false;
  private sfxEnabled: boolean = true;
  private musicEnabled: boolean = true;
  private sfxVolume: number = 0.8;
  private musicVolume: number = 0.5;

  private schedulerTimer: number | null = null;
  private nextNoteTime: number = 0;
  private currentStep: number = 0;

  constructor() {
    this.loadPreferences();
  }

  private loadPreferences() {
    try {
      const saved = localStorage.getItem('itihasa_audio_settings_v3');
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
      localStorage.setItem('itihasa_audio_settings_v3', JSON.stringify({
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

      this.musicGain.gain.setValueAtTime(this.musicEnabled ? this.musicVolume * 0.25 : 0, this.ctx.currentTime);
      this.sfxGain.gain.setValueAtTime(this.sfxEnabled ? this.sfxVolume * 0.45 : 0, this.ctx.currentTime);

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
      this.sfxGain.gain.setValueAtTime(enabled ? this.sfxVolume * 0.45 : 0, this.ctx.currentTime);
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
      this.sfxGain.gain.setValueAtTime(this.sfxEnabled ? Math.max(0, Math.min(1, sfxVol * 0.45)) : 0, this.ctx.currentTime);
    }
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setValueAtTime(this.musicEnabled ? Math.max(0, Math.min(1, musicVol * 0.25)) : 0, this.ctx.currentTime);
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

  // --- CATCHY, PLAYFUL, CHILD-FRIENDLY ADVENTURE MUSIC ---
  // Energetic 128 BPM cheerful marimba & bounce acoustic bass, perfectly looping without sudden stops!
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

    const tempoBPM = 128;
    const stepDuration = 60 / tempoBPM / 2; // 0.234s per eighth note

    // Catchy, joyful child adventure melody (Marimba & Glockenspiel)
    // C Major adventure: C, E, G, A, G, E, D, C, D, E, G, C6
    const melody = [
      523.25, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33, 523.25,
      587.33, 659.25, 783.99, 0,      659.25, 587.33, 523.25, 0,
      659.25, 783.99, 1046.5, 0,      880.00, 783.99, 659.25, 783.99,
      880.00, 1046.5, 1174.6, 1046.5, 783.99, 659.25, 523.25, 0
    ];

    // Bouncy acoustic bass line
    const bass = [
      130.81, 196.00, 130.81, 196.00, 146.83, 220.00, 146.83, 220.00,
      110.00, 164.81, 110.00, 164.81, 130.81, 196.00, 130.81, 0,
      130.81, 196.00, 130.81, 196.00, 87.31,  130.81, 87.31,  130.81,
      98.00,  146.83, 98.00,  146.83, 130.81, 196.00, 130.81, 0
    ];

    // Lookahead schedule up to 0.45s ahead
    while (this.nextNoteTime < this.ctx.currentTime + 0.45) {
      const idx = this.currentStep % melody.length;
      const freq = melody[idx];
      const bFreq = bass[idx];

      if (freq > 0) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.nextNoteTime);

        // Glockenspiel harmonic
        const osc2 = this.ctx.createOscillator();
        const gain2 = this.ctx.createGain();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(freq * 2, this.nextNoteTime);

        gain.gain.setValueAtTime(0.08, this.nextNoteTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.nextNoteTime + stepDuration * 1.5);

        gain2.gain.setValueAtTime(0.03, this.nextNoteTime);
        gain2.gain.exponentialRampToValueAtTime(0.0001, this.nextNoteTime + stepDuration);

        osc.connect(gain);
        osc2.connect(gain2);
        gain.connect(this.musicGain);
        gain2.connect(this.musicGain);

        osc.start(this.nextNoteTime);
        osc2.start(this.nextNoteTime);
        osc.stop(this.nextNoteTime + stepDuration * 1.6);
        osc2.stop(this.nextNoteTime + stepDuration * 1.6);
      }

      if (bFreq > 0) {
        const bOsc = this.ctx.createOscillator();
        const bGain = this.ctx.createGain();
        bOsc.type = 'triangle';
        bOsc.frequency.setValueAtTime(bFreq, this.nextNoteTime);

        bGain.gain.setValueAtTime(0.12, this.nextNoteTime);
        bGain.gain.exponentialRampToValueAtTime(0.001, this.nextNoteTime + stepDuration * 1.8);

        bOsc.connect(bGain);
        bGain.connect(this.musicGain);

        bOsc.start(this.nextNoteTime);
        bOsc.stop(this.nextNoteTime + stepDuration * 2);
      }

      this.nextNoteTime += stepDuration;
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

  // --- CARTOON SLAPSTICK SOUND EFFECTS ---

  // Tom Wooden Mallet Hit Sound (Harmless cartoon "SQUEAK-BONK" with rubbery boing!)
  public playMalletHit() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;

    // 1. High toy squeak
    const squeak = this.ctx.createOscillator();
    const sGain = this.ctx.createGain();
    squeak.type = 'sine';
    squeak.frequency.setValueAtTime(1400, t);
    squeak.frequency.exponentialRampToValueAtTime(2200, t + 0.06);
    squeak.frequency.exponentialRampToValueAtTime(1200, t + 0.12);

    sGain.gain.setValueAtTime(0.25, t);
    sGain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);

    squeak.connect(sGain);
    sGain.connect(this.sfxGain);
    squeak.start(t);
    squeak.stop(t + 0.15);

    // 2. Wooden Mallet Bonk (Warm wooden hollow tap)
    const bonk = this.ctx.createOscillator();
    const bGain = this.ctx.createGain();
    bonk.type = 'triangle';
    bonk.frequency.setValueAtTime(380, t + 0.05);
    bonk.frequency.exponentialRampToValueAtTime(110, t + 0.22);

    bGain.gain.setValueAtTime(0.3, t + 0.05);
    bGain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);

    bonk.connect(bGain);
    bGain.connect(this.sfxGain);
    bonk.start(t + 0.05);
    bonk.stop(t + 0.26);

    // 3. Rubbery cartoon boing rebound
    setTimeout(() => {
      if (!this.ctx || !this.sfxGain) return;
      const t2 = this.ctx.currentTime;
      const boing = this.ctx.createOscillator();
      const bg = this.ctx.createGain();
      boing.type = 'sine';
      boing.frequency.setValueAtTime(260, t2);
      boing.frequency.linearRampToValueAtTime(450, t2 + 0.12);
      boing.frequency.linearRampToValueAtTime(200, t2 + 0.28);

      bg.gain.setValueAtTime(0.2, t2);
      bg.gain.exponentialRampToValueAtTime(0.001, t2 + 0.3);

      boing.connect(bg);
      bg.connect(this.sfxGain);
      boing.start(t2);
      boing.stop(t2 + 0.32);
    }, 150);
  }

  // Jerry Cheese Munch & Joyful Celebration Sound
  public playCheeseEat() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    // Bubbly happy arpeggio
    [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((f, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t + idx * 0.06);

      gain.gain.setValueAtTime(0.22, t + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.06 + 0.2);

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t + idx * 0.06);
      osc.stop(t + idx * 0.06 + 0.22);
    });

    // Munch & nibble pops
    setTimeout(() => {
      if (!this.ctx || !this.sfxGain) return;
      const t2 = this.ctx.currentTime;
      [800, 1100, 950].forEach((freq, i) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t2 + i * 0.08);
        gain.gain.setValueAtTime(0.18, t2 + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, t2 + i * 0.08 + 0.1);
        osc.connect(gain);
        gain.connect(this.sfxGain!);
        osc.start(t2 + i * 0.08);
        osc.stop(t2 + i * 0.08 + 0.12);
      });
    }, 200);
  }

  // Comical Slide Whistle
  public playSlipWhistle() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    const whistle = this.ctx.createOscillator();
    const wGain = this.ctx.createGain();
    whistle.type = 'sine';
    whistle.frequency.setValueAtTime(1100, t);
    whistle.frequency.exponentialRampToValueAtTime(280, t + 0.38);

    wGain.gain.setValueAtTime(0.2, t);
    wGain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);

    whistle.connect(wGain);
    wGain.connect(this.sfxGain);
    whistle.start(t);
    whistle.stop(t + 0.42);
  }

  // Streak celebration fanfare
  public playStreakCelebration() {
    if (!this.sfxEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const t = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
    notes.forEach((f, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t + i * 0.09);

      gain.gain.setValueAtTime(0.24, t + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.09 + 0.35);

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t + i * 0.09);
      osc.stop(t + i * 0.09 + 0.38);
    });
  }

  // Level Complete fanfare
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
