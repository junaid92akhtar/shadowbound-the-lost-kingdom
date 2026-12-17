export default class VictoryScene extends Phaser.Scene {
  constructor() { super('Victory'); }

  create(data) {
    const g = this.add.graphics();
    g.fillStyle(0x090d1a, 1).fillRect(0, 0, 480, 270);
    g.fillStyle(0x72e7d1, 0.2);
    for (let i = 0; i < 16; i++) g.fillCircle(30 + i * 29, 70 + (i % 4) * 26, 20);
    this.add.text(240, 55, 'ELDORIA IS FREE', {
      fontFamily: 'Georgia', fontSize: '22px', color: '#72e7d1',
    }).setOrigin(0.5);
    this.add.text(240, 102, 'Arin returns the five crystals to their thrones.', {
      fontFamily: 'Georgia', fontSize: '9px', color: '#f1e6ba',
      align: 'center',
    }).setOrigin(0.5);
    this.add.text(240, 128, 'Dawn breaks over the Lost Kingdom.', {
      fontFamily: 'Georgia', fontSize: '9px', color: '#d6b35c',
    }).setOrigin(0.5);
    this.add.text(240, 162, `FINAL SCORE  ${data?.score || 0}`, {
      fontFamily: 'Georgia', fontSize: '11px', color: '#72e7d1',
    }).setOrigin(0.5);
    this.button(240, 220, 'MAIN MENU', () => this.scene.start('Menu'));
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
