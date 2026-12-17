import { PALETTE } from '../config.js';

export default class UIScene extends Phaser.Scene {
  constructor() { super('UIScene'); }

  create(data) {
    this.level = data.level;
    this.health = 5;
    this.heartIcons = [];
    this.makeHearts();
    this.levelText = this.add.text(240, 12, `${this.level.id}  •  ${this.level.name}`, {
      fontFamily: 'Georgia', fontSize: '8px', color: '#f1e6ba',
      backgroundColor: '#090d1acc', padding: { x: 6, y: 3 },
    }).setOrigin(0.5).setScrollFactor(0);

    this.coinText = this.add.text(408, 14, '0', {
      fontFamily: 'Georgia', fontSize: '10px', color: '#d6b35c',
    }).setOrigin(0, 0.5).setScrollFactor(0);
    this.add.image(398, 14, 'coin').setScale(0.9).setScrollFactor(0);

    this.crystalText = this.add.text(454, 14, '0/1', {
      fontFamily: 'Georgia', fontSize: '9px', color: '#72e7d1',
    }).setOrigin(0, 0.5).setScrollFactor(0);
    this.add.image(445, 14, 'crystal').setScale(0.8).setScrollFactor(0);

    this.bossBar = this.add.container(240, 38).setVisible(false);
    const bossBg = this.add.graphics().fillStyle(0x090d1a, 0.9).fillRect(-82, -5, 164, 10);
    this.bossFill = this.add.graphics();
    this.bossBar.add([bossBg, this.bossFill]);
    this.bossLabel = this.add.text(240, 25, 'SHADOW KING', {
      fontFamily: 'Georgia', fontSize: '8px', color: '#cf4e68',
    }).setOrigin(0.5).setVisible(false);

    this.gameScene = this.scene.get('Game');
    this.gameScene.events.on('playerHealth', this.updateHealth.bind(this));
    this.gameScene.events.on('hudUpdate', this.updateCoins.bind(this));
    this.gameScene.events.on('crystalCollected', this.updateCrystal.bind(this));
    this.gameScene.events.on('bossHealth', this.updateBoss.bind(this));
    this.gameScene.events.on('bossDefeated', this.hideBoss.bind(this));

    if (this.level.boss) this.time.delayedCall(500, () => this.showBoss(24));
    this.createMobileControls();
  }

  makeHearts() {
    for (let i = 0; i < 5; i++) {
      const heart = this.add.image(12 + i * 13, 14, 'heart').setScale(0.75).setScrollFactor(0);
      this.heartIcons.push(heart);
    }
  }

  updateHealth(value) {
    this.health = value;
    this.heartIcons.forEach((heart, i) => heart.setAlpha(i < value ? 1 : 0.15));
  }

  updateCoins() {
    this.coinText.setText(String(this.gameScene.coinCount));
  }

  updateCrystal() {
    this.crystalText.setText('1/1');
  }

  showBoss(maxHealth) {
    this.bossBar.setVisible(true);
    this.bossLabel.setVisible(true);
    this.maxBossHealth = maxHealth;
    this.updateBoss(maxHealth);
  }

  updateBoss(value) {
    this.bossFill.clear();
    this.bossFill.fillStyle(PALETTE.danger, 1);
    this.bossFill.fillRect(-78, -1, 156 * (value / this.maxBossHealth), 3);
  }

  hideBoss() {
    this.bossBar.setVisible(false);
    this.bossLabel.setVisible(false);
  }

  createMobileControls() {
    if (!this.sys.game.device.os.desktop) {
      const input = this.gameScene.inputManager;
      this.controlButton(35, 238, 24, 24, 'L', () => {}, (down) => { input.mobile.left = down; });
      this.controlButton(82, 238, 24, 24, 'R', () => {}, (down) => { input.mobile.right = down; });
      this.controlButton(382, 238, 26, 26, 'JUMP', () => { input.mobile.jump = true; });
      this.controlButton(430, 238, 26, 26, 'ATK', () => { input.mobile.attack = true; });
      this.controlButton(334, 238, 22, 22, 'E', () => { input.mobile.interact = true; });
    }
  }

  controlButton(x, y, w, h, label, onPress, onToggle) {
    const container = this.add.container(x, y).setScrollFactor(0).setDepth(100);
    const g = this.add.graphics();
    g.fillStyle(0x15152d, 0.72).fillCircle(0, 0, w);
    g.lineStyle(1, PALETTE.cyan, 0.55).strokeCircle(0, 0, w);
    const text = this.add.text(0, 0, label, {
      fontFamily: 'Georgia', fontSize: label.length > 1 ? '7px' : '10px', color: '#f1e6ba',
    }).setOrigin(0.5);
    container.add([g, text]);
    container.setSize(w * 2, w * 2).setInteractive();
    container.on('pointerdown', () => {
      if (onToggle) onToggle(true);
      if (onPress) onPress();
    });
    container.on('pointerup', () => { if (onToggle) onToggle(false); });
    container.on('pointerout', () => { if (onToggle) onToggle(false); });
  }
}
