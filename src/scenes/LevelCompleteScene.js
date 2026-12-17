import { PALETTE } from '../config.js';

export default class LevelCompleteScene extends Phaser.Scene {
  constructor() { super('LevelComplete'); }

  create(data) {
    this.cameras.main.setBackgroundColor(PALETTE.night);
    this.add.text(240, 62, 'LEVEL COMPLETE', {
      fontFamily: 'Georgia', fontSize: '20px', color: '#72e7d1',
    }).setOrigin(0.5);
    this.add.text(240, 112, data.level.name, {
      fontFamily: 'Georgia', fontSize: '12px', color: '#d6b35c',
    }).setOrigin(0.5);
    this.add.text(240, 145, `COINS  ${data.coins}    SCORE  ${data.score}`, {
      fontFamily: 'Georgia', fontSize: '10px', color: '#f1e6ba',
    }).setOrigin(0.5);
    this.button(240, 205, 'NEXT LEVEL', () => {
      this.registry.set('currentLevel', data.level.id + 1);
      this.scene.start('LevelIntro');
    });
  }

  button(x, y, label, callback) {
    const text = this.add.text(x, y, label, {
      fontFamily: 'Georgia', fontSize: '11px', color: '#f1e6ba',
      backgroundColor: '#20243d', padding: { x: 16, y: 7 },
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    text.on('pointerover', () => text.setColor('#72e7d1'));
    text.on('pointerout', () => text.setColor('#f1e6ba'));
    text.on('pointerdown', callback);
  }
}
