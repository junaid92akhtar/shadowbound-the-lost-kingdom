const KEY = 'shadowbound-save-v1';

export class SaveManager {
  constructor() {
    this.data = this.load();
  }

  defaultData() {
    return {
      version: 1,
      unlockedLevel: 1,
      completed: [],
      crystals: [],
      coins: 0,
      bestScores: {},
      settings: { master: 0.7, music: 0.55, sfx: 0.8, muted: false },
    };
  }

  load() {
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY));
      if (!parsed || parsed.version !== 1) return this.defaultData();
      return {
        ...this.defaultData(),
        ...parsed,
        completed: Array.isArray(parsed.completed) ? parsed.completed : [],
        crystals: Array.isArray(parsed.crystals) ? parsed.crystals : [],
        bestScores: parsed.bestScores && typeof parsed.bestScores === 'object' ? parsed.bestScores : {},
        settings: { ...this.defaultData().settings, ...(parsed.settings || {}) },
      };
    } catch {
      return this.defaultData();
    }
  }

  save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(this.data));
    } catch {
      // Storage may be unavailable in private browsing; gameplay remains usable.
    }
  }

  completeLevel(level, score) {
    if (!this.data.completed.includes(level)) this.data.completed.push(level);
    this.data.unlockedLevel = Math.max(this.data.unlockedLevel, Math.min(5, level + 1));
    this.data.bestScores[level] = Math.max(this.data.bestScores[level] || 0, score);
    this.save();
  }

  collectCrystal(level) {
    if (!this.data.crystals.includes(level)) this.data.crystals.push(level);
    this.save();
  }

  reset() {
    this.data = this.defaultData();
    this.save();
  }
}
