// ITIHASA QUEST — Unique 11-Category Audio & Game Action Sound Engine
// Original procedural Web Audio synthesizer providing:
//   - 11 distinct category musical themes (never overlapping, fades out on category/screen change)
//   - 12 separate, clear, pleasant game action sound effects
//   - Mobile browser touch/click unlock and persistent localStorage preferences

export type CategoryAudioId =
  | 'ramayana'
  | 'mahabharata'
  | 'ancient_history'
  | 'medieval_history'
  | 'modern_history'
  | 'freedom_fighters'
  | 'culture_heritage'
  | 'science_math'
  | 'sacred_literature'
  | 'world_history'
  | 'general_knowledge';

interface CategoryMusicProfile {
  bpm: number;
  melody: number[]; // Hz (0 = rest)
  bass: number[]; // Hz (0 = rest)
  droneHz?: number;
  melodyWave: OscillatorType;
  harmonicRatio: number;
  bassWave: OscillatorType;
  filterCutoff: number;
  noteRelease: number;
  percussionStyle: 'mridangam' | 'timpani' | 'ghatam' | 'tabla' | 'march' | 'chime' | 'none';
}

// 11 completely distinct musical themes, one per category
const CATEGORY_MUSIC_PROFILES: Record<string, CategoryMusicProfile> = {
  // 1. Ramayana: Noble epic Indian instrumental theme (Kafi/Dorian sitar + tanpura drone + mridangam)
  ramayana: {
    bpm: 94,
    droneHz: 146.83, // D3
    melodyWave: 'triangle',
    harmonicRatio: 2,
    bassWave: 'sine',
    filterCutoff: 2400,
    noteRelease: 1.7,
    percussionStyle: 'mridangam',
    melody: [
      293.66, 349.23, 392.0, 440.0, 523.25, 440.0, 392.0, 349.23,
      329.63, 349.23, 392.0, 440.0, 392.0, 349.23, 293.66, 0,
      440.0, 523.25, 587.33, 523.25, 440.0, 392.0, 349.23, 392.0,
      440.0, 392.0, 349.23, 329.63, 293.66, 0, 293.66, 0
    ],
    bass: [
      146.83, 0, 220.0, 0, 146.83, 0, 220.0, 0,
      130.81, 0, 196.0, 0, 146.83, 0, 220.0, 0,
      174.61, 0, 220.0, 0, 146.83, 0, 196.0, 0,
      130.81, 0, 146.83, 0, 146.83, 0, 146.83, 0
    ]
  },

  // 2. Mahabharata: Grand orchestral / Indian epic theme (Heroic Bhairav-inspired + deep timpani)
  mahabharata: {
    bpm: 102,
    droneHz: 130.81, // C3
    melodyWave: 'sawtooth',
    harmonicRatio: 1.5,
    bassWave: 'triangle',
    filterCutoff: 1550,
    noteRelease: 1.4,
    percussionStyle: 'timpani',
    melody: [
      261.63, 0, 392.0, 415.3, 392.0, 329.63, 277.18, 261.63,
      261.63, 329.63, 392.0, 523.25, 493.88, 415.3, 392.0, 0,
      392.0, 415.3, 493.88, 523.25, 493.88, 415.3, 392.0, 329.63,
      277.18, 329.63, 392.0, 277.18, 261.63, 0, 261.63, 0
    ],
    bass: [
      130.81, 130.81, 196.0, 0, 130.81, 0, 196.0, 130.81,
      138.59, 0, 196.0, 0, 130.81, 0, 196.0, 0,
      164.81, 0, 196.0, 0, 138.59, 0, 130.81, 0,
      138.59, 0, 196.0, 0, 130.81, 0, 130.81, 0
    ]
  },

  // 3. Ancient History: Serene Bhopali pentatonic flute & clay ghatam atmosphere
  ancient_history: {
    bpm: 78,
    droneHz: 164.81, // E3
    melodyWave: 'sine',
    harmonicRatio: 2,
    bassWave: 'sine',
    filterCutoff: 2000,
    noteRelease: 2.2,
    percussionStyle: 'ghatam',
    melody: [
      329.63, 369.99, 415.3, 493.88, 0, 415.3, 369.99, 329.63,
      493.88, 554.37, 659.25, 0, 554.37, 493.88, 415.3, 0,
      329.63, 415.3, 493.88, 554.37, 493.88, 415.3, 369.99, 0,
      415.3, 369.99, 329.63, 277.18, 329.63, 0, 0, 0
    ],
    bass: [
      164.81, 0, 0, 246.94, 164.81, 0, 0, 246.94,
      138.59, 0, 0, 207.65, 164.81, 0, 0, 0,
      164.81, 0, 246.94, 0, 138.59, 0, 207.65, 0,
      164.81, 0, 246.94, 0, 164.81, 0, 0, 0
    ]
  },

  // 4. Medieval History: Royal court instrumental theme (Khamaj/Darbari + tabla)
  medieval_history: {
    bpm: 96,
    droneHz: 196.0, // G3
    melodyWave: 'triangle',
    harmonicRatio: 1.5,
    bassWave: 'triangle',
    filterCutoff: 2200,
    noteRelease: 1.5,
    percussionStyle: 'tabla',
    melody: [
      392.0, 440.0, 493.88, 587.33, 523.25, 493.88, 440.0, 392.0,
      493.88, 523.25, 587.33, 659.25, 587.33, 523.25, 493.88, 0,
      659.25, 587.33, 523.25, 493.88, 440.0, 493.88, 523.25, 440.0,
      392.0, 440.0, 349.23, 392.0, 392.0, 0, 0, 0
    ],
    bass: [
      196.0, 0, 293.66, 0, 196.0, 0, 293.66, 0,
      174.61, 0, 261.63, 0, 196.0, 0, 293.66, 0,
      164.81, 0, 246.94, 0, 146.83, 0, 220.0, 0,
      174.61, 0, 196.0, 0, 196.0, 0, 0, 0
    ]
  },

  // 5. Modern History: Period-inspired warm acoustic harpsichord/piano & steady march
  modern_history: {
    bpm: 104,
    melodyWave: 'triangle',
    harmonicRatio: 2,
    bassWave: 'triangle',
    filterCutoff: 2600,
    noteRelease: 1.3,
    percussionStyle: 'march',
    melody: [
      440.0, 523.25, 659.25, 523.25, 587.33, 698.46, 587.33, 493.88,
      523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 493.88, 0,
      440.0, 493.88, 523.25, 659.25, 698.46, 659.25, 587.33, 523.25,
      493.88, 440.0, 392.0, 440.0, 440.0, 0, 0, 0
    ],
    bass: [
      220.0, 0, 164.81, 0, 174.61, 0, 196.0, 0,
      130.81, 0, 196.0, 0, 196.0, 0, 146.83, 0,
      220.0, 0, 164.81, 0, 174.61, 0, 130.81, 0,
      196.0, 0, 164.81, 0, 220.0, 0, 0, 0
    ]
  },

  // 6. Freedom Fighters: Inspiring patriotic uplifting brass & snare march
  freedom_fighters: {
    bpm: 112,
    melodyWave: 'sawtooth',
    harmonicRatio: 2,
    bassWave: 'triangle',
    filterCutoff: 1900,
    noteRelease: 1.2,
    percussionStyle: 'march',
    melody: [
      392.0, 523.25, 523.25, 659.25, 783.99, 0, 659.25, 523.25,
      587.33, 659.25, 698.46, 783.99, 880.0, 0, 783.99, 659.25,
      523.25, 659.25, 783.99, 1046.5, 987.77, 880.0, 783.99, 659.25,
      587.33, 659.25, 587.33, 523.25, 523.25, 0, 0, 0
    ],
    bass: [
      130.81, 196.0, 130.81, 196.0, 130.81, 196.0, 164.81, 196.0,
      174.61, 220.0, 174.61, 220.0, 196.0, 246.94, 196.0, 246.94,
      130.81, 196.0, 164.81, 261.63, 174.61, 220.0, 130.81, 196.0,
      196.0, 146.83, 196.0, 130.81, 130.81, 0, 0, 0
    ]
  },

  // 7. Culture & Heritage: Vibrant traditional sitar/veena plucks + bright tabla
  culture_heritage: {
    bpm: 108,
    droneHz: 146.83, // D3
    melodyWave: 'triangle',
    harmonicRatio: 3,
    bassWave: 'sine',
    filterCutoff: 3000,
    noteRelease: 1.3,
    percussionStyle: 'tabla',
    melody: [
      587.33, 523.25, 493.88, 440.0, 493.88, 523.25, 587.33, 659.25,
      739.99, 659.25, 587.33, 523.25, 493.88, 440.0, 392.0, 440.0,
      587.33, 659.25, 739.99, 880.0, 783.99, 739.99, 659.25, 587.33,
      523.25, 493.88, 440.0, 392.0, 440.0, 587.33, 587.33, 0
    ],
    bass: [
      146.83, 0, 220.0, 146.83, 196.0, 0, 220.0, 0,
      146.83, 0, 220.0, 146.83, 164.81, 0, 196.0, 0,
      146.83, 0, 220.0, 0, 196.0, 0, 220.0, 0,
      130.81, 0, 196.0, 0, 146.83, 0, 146.83, 0
    ]
  },

  // 8. Science & Mathematics: Subtle cosmic discovery & exploration celesta/marimba (Lydian)
  science_math: {
    bpm: 100,
    melodyWave: 'sine',
    harmonicRatio: 2,
    bassWave: 'sine',
    filterCutoff: 3400,
    noteRelease: 1.8,
    percussionStyle: 'chime',
    melody: [
      523.25, 659.25, 739.99, 987.77, 783.99, 659.25, 739.99, 523.25,
      587.33, 739.99, 880.0, 1174.66, 987.77, 739.99, 659.25, 0,
      523.25, 783.99, 987.77, 1046.5, 987.77, 739.99, 659.25, 587.33,
      659.25, 739.99, 783.99, 659.25, 523.25, 0, 0, 0
    ],
    bass: [
      130.81, 0, 196.0, 0, 164.81, 0, 246.94, 0,
      146.83, 0, 220.0, 0, 185.0, 0, 246.94, 0,
      130.81, 0, 196.0, 0, 146.83, 0, 220.0, 0,
      164.81, 0, 196.0, 0, 130.81, 0, 0, 0
    ]
  },

  // 9. Sacred Books & Literature: Peaceful scholarly harp/santoor & meditative drone
  sacred_literature: {
    bpm: 68,
    droneHz: 130.81, // C3
    melodyWave: 'sine',
    harmonicRatio: 2,
    bassWave: 'sine',
    filterCutoff: 1900,
    noteRelease: 2.5,
    percussionStyle: 'chime',
    melody: [
      261.63, 329.63, 392.0, 523.25, 0, 392.0, 329.63, 0,
      293.66, 349.23, 440.0, 587.33, 0, 440.0, 349.23, 0,
      329.63, 392.0, 493.88, 659.25, 523.25, 440.0, 392.0, 0,
      349.23, 329.63, 293.66, 261.63, 261.63, 0, 0, 0
    ],
    bass: [
      130.81, 0, 196.0, 0, 130.81, 0, 196.0, 0,
      146.83, 0, 220.0, 0, 146.83, 0, 220.0, 0,
      164.81, 0, 246.94, 0, 174.61, 0, 196.0, 0,
      146.83, 0, 196.0, 0, 130.81, 0, 0, 0
    ]
  },

  // 10. World History: Adventurous historical exploration horn/strings (Mixolydian)
  world_history: {
    bpm: 106,
    melodyWave: 'triangle',
    harmonicRatio: 1.5,
    bassWave: 'triangle',
    filterCutoff: 2100,
    noteRelease: 1.4,
    percussionStyle: 'mridangam',
    melody: [
      293.66, 440.0, 440.0, 523.25, 587.33, 523.25, 440.0, 392.0,
      349.23, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 0,
      293.66, 440.0, 587.33, 659.25, 587.33, 523.25, 440.0, 392.0,
      440.0, 392.0, 349.23, 329.63, 293.66, 0, 0, 0
    ],
    bass: [
      146.83, 0, 220.0, 0, 130.81, 0, 196.0, 0,
      116.54, 0, 174.61, 0, 130.81, 0, 196.0, 0,
      146.83, 0, 220.0, 0, 174.61, 0, 220.0, 0,
      130.81, 0, 196.0, 0, 146.83, 0, 0, 0
    ]
  },

  // 11. Constitution & GK: Dignified noble civic brass & ceremonial chords
  general_knowledge: {
    bpm: 92,
    melodyWave: 'triangle',
    harmonicRatio: 2,
    bassWave: 'triangle',
    filterCutoff: 1950,
    noteRelease: 1.6,
    percussionStyle: 'timpani',
    melody: [
      349.23, 440.0, 523.25, 698.46, 659.25, 587.33, 523.25, 440.0,
      392.0, 440.0, 466.16, 587.33, 523.25, 440.0, 392.0, 0,
      349.23, 523.25, 698.46, 783.99, 698.46, 587.33, 523.25, 440.0,
      466.16, 440.0, 392.0, 349.23, 349.23, 0, 0, 0
    ],
    bass: [
      174.61, 0, 261.63, 0, 174.61, 0, 220.0, 0,
      196.0, 0, 233.08, 0, 130.81, 0, 196.0, 0,
      174.61, 0, 261.63, 0, 146.83, 0, 220.0, 0,
      116.54, 0, 130.81, 0, 174.61, 0, 0, 0
    ]
  }
};

class SoundManager {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private droneOsc: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;

  private isMusicPlaying: boolean = false;
  private activeCategory: string | null = null;
  private sfxEnabled: boolean = true;
  private musicEnabled: boolean = true;
  private sfxVolume: number = 0.8;
  private musicVolume: number = 0.5;

  private schedulerTimer: number | null = null;
  private fadeOutTimer: number | null = null;
  private nextNoteTime: number = 0;
  private currentStep: number = 0;
  private mobileUnlocked: boolean = false;

  constructor() {
    this.loadPreferences();
    this.setupMobileUnlock();
  }

  private setupMobileUnlock() {
    if (typeof window === 'undefined' || this.mobileUnlocked) return;
    const unlock = () => {
      this.mobileUnlocked = true;
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      // If music was requested before user gesture on mobile, start it once unlocked
      if (this.musicEnabled && this.activeCategory && !this.isMusicPlaying) {
        this.beginMusicScheduler(this.activeCategory);
      }
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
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
      // ignore storage errors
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

  private initCtx(): boolean {
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();

        this.musicGain = this.ctx.createGain();
        this.sfxGain = this.ctx.createGain();

        this.musicGain.gain.setValueAtTime(
          this.musicEnabled ? this.musicVolume * 0.28 : 0,
          this.ctx.currentTime
        );
        this.sfxGain.gain.setValueAtTime(
          this.sfxEnabled ? this.sfxVolume * 0.5 : 0,
          this.ctx.currentTime
        );

        this.musicGain.connect(this.ctx.destination);
        this.sfxGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return true;
    } catch {
      return false;
    }
  }

  public setSoundEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
    this.savePreferences();
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(enabled ? this.sfxVolume * 0.5 : 0, this.ctx.currentTime, 0.04);
    }
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    this.savePreferences();
    if (!enabled) {
      this.stopCategoryMusic();
    } else if (this.activeCategory) {
      this.startCategoryMusic(this.activeCategory);
    }
  }

  public setVolume(sfxVol: number, musicVol: number) {
    this.sfxVolume = Math.max(0, Math.min(1, sfxVol));
    this.musicVolume = Math.max(0, Math.min(1, musicVol));
    this.savePreferences();
    this.initCtx();
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(
        this.sfxEnabled ? this.sfxVolume * 0.5 : 0,
        this.ctx.currentTime,
        0.04
      );
    }
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(
        this.musicEnabled ? this.musicVolume * 0.28 : 0,
        this.ctx.currentTime,
        0.05
      );
    }
  }

  public getPreferences() {
    return {
      sfxEnabled: this.sfxEnabled,
      musicEnabled: this.musicEnabled,
      sfxVolume: this.sfxVolume,
      musicVolume: this.musicVolume,
      activeCategory: this.activeCategory,
      isMusicPlaying: this.isMusicPlaying
    };
  }

  // =========================================================================
  // CATEGORY MUSIC CONTROLLER (Exclusive per category, smooth fade transitions)
  // =========================================================================

  /**
   * Starts playing the unique musical theme for a category.
   * Never plays two tracks simultaneously. If switching categories, fades out
   * the previous track first. If already playing this category, continues seamlessly.
   */
  public startCategoryMusic(categoryId: string) {
    const normalizedId = CATEGORY_MUSIC_PROFILES[categoryId] ? categoryId : 'ramayana';

    // If the exact same category track is already playing, keep it seamless!
    if (this.isMusicPlaying && this.activeCategory === normalizedId) {
      return;
    }

    this.activeCategory = normalizedId;

    if (!this.musicEnabled) {
      this.stopSchedulerOnly();
      return;
    }

    if (this.fadeOutTimer) {
      clearTimeout(this.fadeOutTimer);
      this.fadeOutTimer = null;
    }

    // Stop any previous track before starting the new one
    if (this.isMusicPlaying) {
      this.fadeOutAndRestart(normalizedId);
    } else {
      this.beginMusicScheduler(normalizedId);
    }
  }

  private fadeOutAndRestart(nextCategoryId: string) {
    this.stopSchedulerOnly();
    if (this.ctx && this.musicGain) {
      const now = this.ctx.currentTime;
      this.musicGain.gain.setTargetAtTime(0.0001, now, 0.06);
      this.stopDrone();
    }
    this.fadeOutTimer = window.setTimeout(() => {
      this.fadeOutTimer = null;
      if (this.musicEnabled && this.activeCategory === nextCategoryId) {
        this.beginMusicScheduler(nextCategoryId);
      }
    }, 180);
  }

  private beginMusicScheduler(categoryId: string) {
    if (!this.musicEnabled) return;
    if (!this.initCtx() || !this.ctx || !this.musicGain) return;

    this.stopSchedulerOnly();
    this.stopDrone();

    const profile = CATEGORY_MUSIC_PROFILES[categoryId] || CATEGORY_MUSIC_PROFILES.ramayana;
    const now = this.ctx.currentTime;

    // Fade in master music gain smoothly
    this.musicGain.gain.cancelScheduledValues(now);
    this.musicGain.gain.setValueAtTime(0.001, now);
    this.musicGain.gain.linearRampToValueAtTime(this.musicVolume * 0.28, now + 0.35);

    // Optional soft tanpura/pad drone
    if (profile.droneHz) {
      try {
        this.droneOsc = this.ctx.createOscillator();
        this.droneGain = this.ctx.createGain();
        this.droneOsc.type = 'sine';
        this.droneOsc.frequency.setValueAtTime(profile.droneHz, now);
        this.droneGain.gain.setValueAtTime(0.045, now);
        this.droneOsc.connect(this.droneGain);
        this.droneGain.connect(this.musicGain);
        this.droneOsc.start(now);
      } catch {
        // ignore
      }
    }

    this.isMusicPlaying = true;
    this.currentStep = 0;
    this.nextNoteTime = now + 0.08;
    this.scheduleCategoryLoop(categoryId);
  }

  private scheduleCategoryLoop(categoryId: string) {
    if (!this.isMusicPlaying || !this.ctx || !this.musicGain || this.activeCategory !== categoryId) {
      return;
    }

    const profile = CATEGORY_MUSIC_PROFILES[categoryId] || CATEGORY_MUSIC_PROFILES.ramayana;
    const stepDuration = 60 / profile.bpm / 2;

    while (this.nextNoteTime < this.ctx.currentTime + 0.45) {
      const idx = this.currentStep % profile.melody.length;
      const freq = profile.melody[idx];
      const bFreq = profile.bass[idx];
      const t = this.nextNoteTime;

      // 1. Melody Instrument with gentle lowpass warmth
      if (freq > 0) {
        const osc = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = profile.melodyWave;
        osc.frequency.setValueAtTime(freq, t);

        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * profile.harmonicRatio, t);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(profile.filterCutoff, t);

        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.09, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + stepDuration * profile.noteRelease);

        osc.connect(filter);
        osc2.connect(filter);
        filter.connect(gain);
        gain.connect(this.musicGain);

        osc.start(t);
        osc2.start(t);
        const stopAt = t + stepDuration * (profile.noteRelease + 0.1);
        osc.stop(stopAt);
        osc2.stop(stopAt);
      }

      // 2. Bass / Harmony Foundation
      if (bFreq > 0) {
        const bOsc = this.ctx.createOscillator();
        const bGain = this.ctx.createGain();
        bOsc.type = profile.bassWave;
        bOsc.frequency.setValueAtTime(bFreq, t);

        bGain.gain.setValueAtTime(0.001, t);
        bGain.gain.linearRampToValueAtTime(0.11, t + 0.015);
        bGain.gain.exponentialRampToValueAtTime(0.0001, t + stepDuration * 1.8);

        bOsc.connect(bGain);
        bGain.connect(this.musicGain);
        bOsc.start(t);
        bOsc.stop(t + stepDuration * 1.9);
      }

      // 3. Subtle rhythmic percussion matching category character
      this.schedulePercussionStep(profile.percussionStyle, idx, t, stepDuration);

      this.nextNoteTime += stepDuration;
      this.currentStep++;
    }

    this.schedulerTimer = window.setTimeout(() => this.scheduleCategoryLoop(categoryId), 90);
  }

  private schedulePercussionStep(
    style: CategoryMusicProfile['percussionStyle'],
    stepIdx: number,
    t: number,
    _stepDuration: number
  ) {
    if (!this.ctx || !this.musicGain || style === 'none') return;
    const isDownbeat = stepIdx % 4 === 0;
    const isOffbeat = stepIdx % 4 === 2;
    if (!isDownbeat && !isOffbeat) return;

    if (style === 'tabla' || style === 'mridangam' || style === 'ghatam') {
      const drum = this.ctx.createOscillator();
      const dGain = this.ctx.createGain();
      drum.type = 'sine';
      const startHz = isDownbeat ? (style === 'mridangam' ? 140 : 165) : 280;
      const endHz = isDownbeat ? 65 : 190;
      drum.frequency.setValueAtTime(startHz, t);
      drum.frequency.exponentialRampToValueAtTime(endHz, t + 0.09);

      dGain.gain.setValueAtTime(isDownbeat ? 0.075 : 0.04, t);
      dGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);

      drum.connect(dGain);
      dGain.connect(this.musicGain);
      drum.start(t);
      drum.stop(t + 0.13);
    } else if (style === 'timpani' && isDownbeat) {
      const timp = this.ctx.createOscillator();
      const tGain = this.ctx.createGain();
      timp.type = 'triangle';
      timp.frequency.setValueAtTime(110, t);
      timp.frequency.exponentialRampToValueAtTime(55, t + 0.22);

      tGain.gain.setValueAtTime(0.09, t);
      tGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);

      timp.connect(tGain);
      tGain.connect(this.musicGain);
      timp.start(t);
      timp.stop(t + 0.25);
    } else if (style === 'march') {
      const tick = this.ctx.createOscillator();
      const tGain = this.ctx.createGain();
      tick.type = 'triangle';
      tick.frequency.setValueAtTime(isDownbeat ? 220 : 420, t);
      tick.frequency.exponentialRampToValueAtTime(90, t + 0.05);

      tGain.gain.setValueAtTime(isDownbeat ? 0.06 : 0.03, t);
      tGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);

      tick.connect(tGain);
      tGain.connect(this.musicGain);
      tick.start(t);
      tick.stop(t + 0.07);
    } else if (style === 'chime' && stepIdx % 8 === 0) {
      const chime = this.ctx.createOscillator();
      const cGain = this.ctx.createGain();
      chime.type = 'sine';
      chime.frequency.setValueAtTime(1318.51, t);
      cGain.gain.setValueAtTime(0.025, t);
      cGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
      chime.connect(cGain);
      cGain.connect(this.musicGain);
      chime.start(t);
      chime.stop(t + 0.48);
    }
  }

  private stopDrone() {
    if (this.droneOsc) {
      try {
        this.droneOsc.stop();
        this.droneOsc.disconnect();
      } catch {
        // ignore
      }
      this.droneOsc = null;
    }
    if (this.droneGain) {
      try {
        this.droneGain.disconnect();
      } catch {
        // ignore
      }
      this.droneGain = null;
    }
  }

  private stopSchedulerOnly() {
    this.isMusicPlaying = false;
    if (this.schedulerTimer) {
      clearTimeout(this.schedulerTimer);
      this.schedulerTimer = null;
    }
  }

  /**
   * Smoothly fades out and stops category music (used when leaving category screens).
   */
  public stopCategoryMusic(clearActiveCategory: boolean = false) {
    if (this.fadeOutTimer) {
      clearTimeout(this.fadeOutTimer);
      this.fadeOutTimer = null;
    }
    this.stopSchedulerOnly();
    if (clearActiveCategory) {
      this.activeCategory = null;
    }
    if (this.ctx && this.musicGain) {
      this.musicGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.08);
    }
    this.stopDrone();
  }

  // Legacy aliases kept for backwards compatibility
  public startAmbientMusic() {
    this.startCategoryMusic(this.activeCategory || 'ramayana');
  }
  public stopMusic() {
    this.stopCategoryMusic(true);
  }

  // =========================================================================
  // 12 DISTINCT GAME ACTION SOUND EFFECTS
  // =========================================================================

  private playTone(
    freq: number,
    delay: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'sine',
    endFreq?: number
  ) {
    if (!this.sfxEnabled) return;
    if (!this.initCtx() || !this.ctx || !this.sfxGain) return;

    const start = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), start + duration);
    }
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  // 1. Clicking a category card
  public playCategoryClick() {
    this.playTone(620, 0, 0.09, 0.2, 'triangle', 880);
    this.playTone(930, 0.04, 0.14, 0.14, 'sine');
  }

  // 2. Opening a category introduction screen
  public playCategoryOpen() {
    [440, 554.37, 659.25, 880].forEach((f, i) => {
      this.playTone(f, i * 0.055, 0.28, 0.16, 'sine');
    });
  }

  // 3. Starting a level
  public playLevelStart() {
    [392.0, 493.88, 587.33, 783.99].forEach((f, i) => {
      this.playTone(f, i * 0.06, 0.22, 0.2, 'triangle');
    });
  }

  // 4. Selecting an answer
  public playAnswerSelect() {
    this.playTone(540, 0, 0.06, 0.14, 'sine', 680);
  }

  // 5. Correct answer (Bright, pleasant ascending major triad chime + sparkle)
  public playCorrectAnswer() {
    this.playTone(523.25, 0.0, 0.18, 0.24, 'sine');
    this.playTone(659.25, 0.07, 0.2, 0.24, 'sine');
    this.playTone(783.99, 0.14, 0.24, 0.24, 'triangle');
    this.playTone(1046.5, 0.21, 0.36, 0.26, 'sine');
  }

  // 6. Wrong answer (Clearly distinct gentle descending muted wood tone — never harsh)
  public playWrongAnswer() {
    this.playTone(330, 0.0, 0.16, 0.24, 'triangle', 260);
    this.playTone(235, 0.14, 0.28, 0.24, 'sine', 165);
  }

  // 7. Unlocking a new level
  public playLevelUnlocked() {
    [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98].forEach((freq, i) => {
      this.playTone(freq, i * 0.07, 0.45, 0.18, 'sine');
    });
  }

  // 8. Earning stars
  public playEarnStars(count: number = 3) {
    const starNotes = [880, 1108.73, 1318.51];
    for (let i = 0; i < Math.min(3, Math.max(1, count)); i++) {
      this.playTone(starNotes[i], i * 0.14, 0.32, 0.22, 'sine');
    }
  }

  // 9. Earning gold or points (Crisp metallic coin twin-chime)
  public playEarnGold() {
    this.playTone(987.77, 0.0, 0.12, 0.2, 'sine');
    this.playTone(1318.51, 0.075, 0.28, 0.22, 'sine');
  }

  // 10. Completing a level (Heroic victory fanfare)
  public playLevelComplete() {
    const melody = [523.25, 523.25, 659.25, 783.99, 1046.5];
    const delays = [0, 0.11, 0.22, 0.35, 0.5];
    const durations = [0.1, 0.1, 0.14, 0.18, 0.65];
    melody.forEach((f, idx) => {
      this.playTone(f, delays[idx], durations[idx], 0.24, 'triangle');
    });
  }

  // 11. Opening the score screen
  public playScoreScreenOpen() {
    [392.0, 493.88, 587.33, 783.99, 987.77].forEach((f, i) => {
      this.playTone(f, i * 0.05, 0.42, 0.15, 'sine');
    });
  }

  // 12. Returning to the previous screen
  public playBackReturn() {
    this.playTone(480, 0, 0.08, 0.15, 'sine', 300);
  }

  // 13. Combo Streak (scaling sparkle pitch)
  public playComboStreak(streak: number = 3) {
    const base = 587.33 * Math.min(1.5, 1 + Math.max(0, streak - 2) * 0.08);
    [1, 1.25, 1.5, 2].forEach((mult, i) => {
      this.playTone(base * mult, i * 0.055, 0.28, 0.2, 'triangle');
    });
  }

  // 14. Hint / Lifeline Usage (thoughtful bell shimmer)
  public playHintUsed() {
    this.playTone(740, 0, 0.16, 0.17, 'sine');
    this.playTone(1108.73, 0.07, 0.26, 0.18, 'sine');
  }

  // 15. Hidden Treasure Chest Unlock
  public playTreasureUnlock() {
    [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98].forEach((f, i) => {
      this.playTone(f, i * 0.06, 0.35, 0.22, 'triangle');
    });
  }

  // 16. Boss Challenge Start (deep resonant war drum + brass call)
  public playBossStart() {
    this.playTone(110, 0, 0.35, 0.3, 'triangle', 55);
    this.playTone(110, 0.18, 0.35, 0.3, 'triangle', 55);
    this.playTone(293.66, 0.32, 0.28, 0.24, 'sawtooth');
    this.playTone(440.0, 0.48, 0.55, 0.24, 'triangle');
  }

  // --- Legacy Cartoon Sound Effects Aliases (kept compatible) ---
  public playClick() {
    this.playTone(580, 0, 0.06, 0.13, 'sine', 360);
  }

  public playCheeseEat() {
    this.playCorrectAnswer();
  }

  public playSlipWhistle() {
    this.playWrongAnswer();
  }

  public playMalletHit() {
    this.playWrongAnswer();
  }

  public playStreakCelebration() {
    this.playLevelUnlocked();
  }
}

export const soundManager = new SoundManager();
