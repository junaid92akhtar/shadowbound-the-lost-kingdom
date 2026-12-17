export default class PreloadScene extends Phaser.Scene {
  constructor() { super('Preload'); }

  create() {
    const g = this.add.graphics();
    g.fillStyle(0x090d1a, 1).fillRect(0, 0, 480, 270);
    g.fillStyle(0x72e7d1, 1).fillRect(120, 148, 240, 3);
    g.fillStyle(0xd6b35c, 1).fillRect(120, 148, 240 * 0.75, 3);
    this.add.text(240, 132, 'SHADOWBOUND', {
      fontFamily: 'Georgia',
      fontSize: '18px',
      color: '#72e7d1',
    }).setOrigin(0.5);
    this.time.delayedCall(350, () => this.scene.start('Menu'));
  }
}
