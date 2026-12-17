import { PALETTE } from '../config.js';

export default class PauseScene extends Phaser.Scene {
  constructor() { super('Pause'); }

  create() {
    const g = this.add.graphics();
    g.fillStyle(0x090d1a, 0.82).fillRect(0, 0, 480, 270);
    g.lineStyle(1, PALETTE.cyan, 0.5).strokeRoundedRect(170, 48, 140, 174, 8);
    g.fillStyle(0x15152d, 0.95).fillRoundedRect(170, 48, 140, 174, 8);
    this.add.text(240, 72, 'PAUSED', {
      fontFamily: 'Georgia', fontSize: '16px', color: '#72e7d1',
    }).setOrigin(0.5);
    this.button(240, 108, 'RESUME', () => this.resume());
    this.button(240, 136, 'RESTART', () => this.restart());
    this.button(240, 164, 'SETTINGS', () => this.settings());
    this.button(240, 192, 'MAIN MENU', () => this.mainMenu());
  }

  button(x, y, label, callback) {
    const text = this.add.text(x, y, label, {
      fontFamily: 'Georgia', fontSize: '10px', color: '#f1e6ba',
      backgroundColor: '#20243d', padding: { x: 12, y: 5 },
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    text.on('pointerover', () => text.setColor('#72e7d1'));
    text.on('pointerout', () => text.setColor('#f1e6ba'));
    text.on('pointerdown', callback);
  }

  resume() {
    this.scene.stop();
    this.scene.resume('Game');
  }

  restart() {
    this.scene.stop('UIScene');
    this.scene.stop();
    this.scene.start('Game');
  }

  settings() {
    const save = this.registry.get('save');
    save.data.settings.muted = !save.data.settings.muted;
    save.save();
  }

  mainMenu() {
    this.scene.stop('UIScene');
    this.scene.stop();
    this.scene.stop('Game');
    this.scene.start('Menu');
  }
}
