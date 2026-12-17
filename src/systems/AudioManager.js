export class AudioManager {
  constructor(scene) {
    this.scene = scene;
    this.save = scene.registry.get('save');
    this.ctx = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx?.state === 'suspended') this.ctx.resume();
  }

  get settings() {
    return this.save?.data?.settings || { master: 0.7, music: 0.55, sfx: 0.8, muted: false };
  }

  tone(frequency, duration = 0.08, type = 'square', volume = 0.12, slide = 0) {
    this.ensureContext();
    if (!this.ctx || this.settings.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);
    if (slide) osc.frequency.linearRampToValueAtTime(frequency + slide, now + duration);
    gain.gain.setValueAtTime(volume * this.settings.master * this.settings.sfx, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  sfx(name) {
    const sounds = {
      jump: [180, 0.08, 'square', 0.12, 90],
      doubleJump: [240, 0.1, 'triangle', 0.1, 120],
      attack: [150, 0.06, 'sawtooth', 0.08, -40],
      coin: [880, 0.07, 'square', 0.09, 220],
      crystal: [420, 0.35, 'triangle', 0.12, 520],
      hurt: [110, 0.18, 'sawtooth', 0.14, -40],
      enemyHit: [90, 0.08, 'square', 0.1, -20],
      checkpoint: [330, 0.25, 'triangle', 0.11, 330],
      victory: [520, 0.5, 'triangle', 0.12, 260],
    };
    if (sounds[name]) this.tone(...sounds[name]);
  }

  music(level = 0) {
    this.ensureContext();
    if (this.musicTimer || this.settings.muted) return;
    const notes = [
      [110, 147, 165, 196], [98, 147, 196, 220], [73, 110, 147, 165],
      [82, 123, 165, 196], [65, 98, 130, 196],
    ];
    const sequence = notes[level] || notes[0];
    let i = 0;
    this.musicTimer = this.scene.time.addEvent({
      delay: 600,
      loop: true,
      callback: () => {
        if (this.settings.muted) return;
        this.ensureContext();
        this.tone(sequence[i % sequence.length], 0.38, 'triangle',
          0.025 * this.settings.music * this.settings.master, 2);
        i++;
      },
    });
  }

  stopMusic() {
    if (this.musicTimer) {
      this.musicTimer.remove(false);
      this.musicTimer = null;
    }
  }
}
