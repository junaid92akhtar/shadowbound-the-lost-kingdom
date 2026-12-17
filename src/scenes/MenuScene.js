import { GAME_WIDTH, GAME_HEIGHT, PALETTE } from '../config.js';

export default class MenuScene extends Phaser.Scene {
  constructor() { super('Menu'); }

  create() {
    const save = this.registry.get('save');
    const g = this.add.graphics();
    g.fillStyle(PALETTE.night, 1).fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    this.drawBackground(g);

    this.tweens.add({
      targets: g,
      alpha: { from: 0.75, to: 1 },
      duration: 2200,
      yoyo: true,
      repeat: -1,
    });

    this.add.text(240, 48, 'SHADOWBOUND', {
      fontFamily: 'Georgia', fontSize: '28px', color: '#72e7d1',
      stroke: '#090d1a', strokeThickness: 4,
    }).setOrigin(0.5);
    this.add.text(240, 72, 'THE LOST KINGDOM', {
      fontFamily: 'Georgia', fontSize: '11px', color: '#d6b35c',
      letterSpacing: 3,
    }).setOrigin(0.5);

    const panel = this.add.graphics();
    panel.fillStyle(0x15152d, 0.92).fillRoundedRect(170, 96, 140, 132, 8);
    panel.lineStyle(1, PALETTE.cyan, 0.45).strokeRoundedRect(170, 96, 140, 132, 8);

    this.button(240, 116, 'NEW GAME', () => this.startNew(save));
    this.button(240, 142, 'CONTINUE', () => this.continueGame(save));
    this.button(240, 168, 'LEVEL SELECT', () => this.showLevelSelect(save));
    this.button(240, 194, 'SETTINGS', () => this.showSettings(save));
    this.button(240, 220, 'CREDITS', () => this.showCredits());

    this.input.once('pointerdown', () => {
      if (!this.audio) this.audio = this.registry.get('save');
    });
  }

  drawBackground(g) {
    g.fillStyle(0x10182a, 1).fillRect(0, 150, 480, 120);
    g.fillStyle(0x1a1e32, 1);
    for (let i = 0; i < 9; i++) {
      g.fillTriangle(i * 70 - 20, 150, i * 70 + 35, 60, i * 70 + 80, 150);
    }
    g.fillStyle(0x090d1a, 1);
    for (let i = 0; i < 12; i++) {
      g.fillRect(i * 44, 195 + (i % 3) * 8, 7, 75);
      g.fillTriangle(i * 44 - 8, 195, i * 44 + 3, 160, i * 44 + 14, 195);
    }
  }

  button(x, y, label, callback) {
    const bg = this.add.graphics();
    bg.fillStyle(0x20243d, 1).fillRoundedRect(x - 58, y - 9, 116, 18, 4);
    bg.lineStyle(1, PALETTE.gold, 0.45).strokeRoundedRect(x - 58, y - 9, 116, 18, 4);
    const text = this.add.text(x, y, label, {
      fontFamily: 'Georgia', fontSize: '10px', color: '#f1e6ba',
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    text.on('pointerover', () => text.setColor('#72e7d1'));
    text.on('pointerout', () => text.setColor('#f1e6ba'));
    text.on('pointerdown', callback);
  }

  startNew(save) {
    save.reset();
    this.registry.set('save', save);
    this.game.registry.set('save', save);
    this.registry.set('currentLevel', 1);
    this.scene.start('LevelIntro');
  }

  continueGame(save) {
    this.registry.set('currentLevel', save.data.unlockedLevel || 1);
    this.scene.start('LevelIntro');
  }

  showLevelSelect(save) {
    this.children.removeAll();
    const g = this.add.graphics();
    g.fillStyle(PALETTE.night, 1).fillRect(0, 0, 480, 270);
    this.add.text(240, 28, 'LEVEL SELECT', {
      fontFamily: 'Georgia', fontSize: '18px', color: '#72e7d1',
    }).setOrigin(0.5);
    const names = ['Forgotten Forest', 'Ancient Ruins', 'Frozen Mountains', 'Shadow Castle', 'Dark Kingdom'];
    names.forEach((name, i) => {
      const unlocked = i + 1 <= save.data.unlockedLevel;
      const x = 95 + (i % 3) * 145;
      const y = 72 + Math.floor(i / 3) * 70;
      this.button(x, y, `${i + 1}  ${unlocked ? name : 'LOCKED'}`, () => {
        if (unlocked) {
          this.registry.set('currentLevel', i + 1);
          this.scene.start('LevelIntro');
        }
      });
    });
    this.button(240, 238, 'BACK', () => this.scene.restart());
  }

  showSettings(save) {
    this.children.removeAll();
    const g = this.add.graphics();
    g.fillStyle(PALETTE.night, 1).fillRect(0, 0, 480, 270);
    this.add.text(240, 30, 'SETTINGS', {
      fontFamily: 'Georgia', fontSize: '18px', color: '#72e7d1',
    }).setOrigin(0.5);
    const settings = save.data.settings;
    const rows = [
      ['MASTER', 'master'],
      ['MUSIC', 'music'],
      ['SFX', 'sfx'],
    ];
    rows.forEach((row, i) => {
      const y = 78 + i * 42;
      this.add.text(135, y, row[0], { fontFamily: 'Georgia', fontSize: '10px', color: '#f1e6ba' }).setOrigin(1, 0.5);
      [-1, 1].forEach((dir) => {
        this.button(dir < 0 ? 205 : 335, y, dir < 0 ? '-' : '+', () => {
          settings[row[1]] = Phaser.Math.Clamp(settings[row[1]] + dir * 0.1, 0, 1);
          save.save();
          this.scene.restart();
        });
      });
      this.add.text(270, y, `${Math.round(settings[row[1]] * 100)}%`, {
        fontFamily: 'Georgia', fontSize: '12px', color: '#72e7d1',
      }).setOrigin(0.5);
    });
    this.button(240, 210, settings.muted ? 'UNMUTE' : 'MUTE', () => {
      settings.muted = !settings.muted;
      save.save();
      this.scene.restart();
    });
    this.button(240, 238, 'BACK', () => this.scene.restart());
  }

  showCredits() {
    this.children.removeAll();
    const g = this.add.graphics();
    g.fillStyle(PALETTE.night, 1).fillRect(0, 0, 480, 270);
    this.add.text(240, 45, 'CREDITS', {
      fontFamily: 'Georgia', fontSize: '18px', color: '#72e7d1',
    }).setOrigin(0.5);
    this.add.text(240, 112, 'A complete original adventure\nby the Shadowbound development team',
      { fontFamily: 'Georgia', fontSize: '11px', color: '#f1e6ba', align: 'center', lineSpacing: 8 }).setOrigin(0.5);
    this.add.text(240, 180, 'Art, code, audio and world design generated procedurally',
      { fontFamily: 'Georgia', fontSize: '9px', color: '#9bd5d9', align: 'center' }).setOrigin(0.5);
    this.button(240, 238, 'BACK', () => this.scene.restart());
  }
}
