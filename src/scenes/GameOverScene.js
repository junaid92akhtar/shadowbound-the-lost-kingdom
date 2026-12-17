export default class GameOverScene extends Phaser.Scene {
  constructor() { super('GameOver'); }

  create(data) {
    this.cameras.main.setBackgroundColor('#090d1a');
    this.add.text(240, 78, 'THE DARKNESS CLAIMS YOU', {
      fontFamily: 'Georgia', fontSize: '18px', color: '#cf4e68',
    }).setOrigin(0.5);
    this.add.text(240, 125, `Score  ${data.score}`, {
      fontFamily: 'Georgia', fontSize: '10px', color: '#f1e6ba',
    }).setOrigin(0.5);
    this.button(240, 174, 'TRY AGAIN', () => {
      this.registry.set('currentLevel', data.level);
      this.scene.start('Game');
    });
    this.button(240, 208, 'MAIN MENU', () => this.scene.start('Menu'));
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
