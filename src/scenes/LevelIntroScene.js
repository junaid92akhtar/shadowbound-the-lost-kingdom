import { levels } from '../levels/levels.js';

export default class LevelIntroScene extends Phaser.Scene {
  constructor() { super('LevelIntro'); }

  create() {
    const level = levels[(this.registry.get('currentLevel') || 1) - 1];
    this.cameras.main.setBackgroundColor(level.theme === 'ice' ? '#8fc8cc' : level.theme === 'forest' ? '#173c32' : '#090d1a');
    this.add.text(240, 105, `LEVEL ${level.id}`, {
      fontFamily: 'Georgia', fontSize: '10px', color: '#d6b35c',
    }).setOrigin(0.5).setAlpha(0);
    const title = this.add.text(240, 132, level.name, {
      fontFamily: 'Georgia', fontSize: '21px', color: '#72e7d1',
      stroke: '#090d1a', strokeThickness: 3,
    }).setOrigin(0.5).setAlpha(0);
    this.add.text(240, 155, level.subtitle, {
      fontFamily: 'Georgia', fontSize: '9px', color: '#f1e6ba',
    }).setOrigin(0.5).setAlpha(0);
    this.tweens.add({ targets: this.children.list, alpha: 1, duration: 650 });
    this.time.delayedCall(1800, () => {
      this.cameras.main.fadeOut(350, 9, 13, 26);
      this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('Game'));
    });
  }
}
