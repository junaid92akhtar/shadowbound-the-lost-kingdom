import { PALETTE } from '../config.js';
import { SaveManager } from '../systems/SaveManager.js';

export default class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }

  create() {
    this.registry.set('save', new SaveManager());
    this.game.registry.set('save', this.registry.get('save'));
    this.createPixelTextures();
    this.scene.start('Preload');
  }

  createPixelTextures() {
    this.createRectTexture('px', 1, 1, 0xffffff);
    this.createCharacterTextures();
    this.createEnemyTextures();
    this.createItemTextures();
  }

  createRectTexture(key, width, height, color) {
    if (this.textures.exists(key)) return;
    const g = this.add.graphics();
    g.fillStyle(color, 1);
    g.fillRect(0, 0, width, height);
    g.generateTexture(key, width, height);
    g.destroy();
  }

  createCharacterTextures() {
    const make = (key, variant = 'idle') => {
      if (this.textures.exists(key)) return;
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      g.fillStyle(PALETTE.shadow, 1);
      g.fillRect(4, 2, 8, 3);
      g.fillRect(2, 5, 12, 12);
      g.fillStyle(0x202b3a, 1);
      g.fillRect(5, 5, 7, 7);
      g.fillStyle(0xb66f52, 1);
      g.fillRect(6, 7, 5, 4);
      g.fillStyle(PALETTE.night, 1);
      g.fillRect(3, 17, 4, 7);
      g.fillRect(10, 17, 4, 7);
      g.fillStyle(PALETTE.cyan, 1);
      g.fillRect(11, 13, 2, 2);
      g.fillStyle(PALETTE.gold, 1);
      g.fillRect(14, 15, 7, 2);
      g.fillStyle(0xe6e0a3, 1);
      g.fillRect(20, 14, 2, 2);
      if (variant === 'attack') {
        g.fillStyle(PALETTE.cyan, 0.6);
        g.fillRect(18, 9, 9, 2);
        g.fillStyle(PALETTE.gold, 1);
        g.fillRect(15, 11, 12, 2);
      }
      if (variant === 'hurt') {
        g.fillStyle(PALETTE.danger, 1);
        g.fillRect(2, 2, 14, 22);
        g.fillStyle(PALETTE.shadow, 1);
        g.fillRect(4, 2, 8, 3);
        g.fillRect(2, 5, 12, 12);
      }
      g.generateTexture(key, 24, 24);
      g.destroy();
    };
    make('arin_idle');
    make('arin_walk');
    make('arin_run');
    make('arin_jump');
    make('arin_fall');
    make('arin_attack', 'attack');
    make('arin_hurt', 'hurt');
  }

  createEnemyTextures() {
    const enemy = (key, body, accent, size = 22) => {
      if (this.textures.exists(key)) return;
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      g.fillStyle(PALETTE.night, 1);
      g.fillRect(2, 2, size - 4, size - 5);
      g.fillStyle(body, 1);
      g.fillRect(4, 5, size - 8, size - 9);
      g.fillStyle(accent, 1);
      g.fillRect(size - 7, 8, 3, 3);
      g.fillRect(5, size - 6, 4, 4);
      g.fillRect(size - 9, size - 6, 4, 4);
      g.generateTexture(key, size, size);
      g.destroy();
    };
    enemy('walker', 0x3d3557, PALETTE.danger);
    enemy('wraith', 0x526a91, PALETTE.cyan, 20);
    enemy('hunter', 0x5e2f46, PALETTE.danger);
    enemy('archer', 0x2f4355, PALETTE.gold);
    enemy('guardian', 0x4a3d5c, PALETTE.cyan, 28);
  }

  createItemTextures() {
    const coin = this.make.graphics({ x: 0, y: 0, add: false });
    coin.fillStyle(PALETTE.gold, 1);
    coin.fillCircle(5, 5, 5);
    coin.fillStyle(0xffe7a3, 1);
    coin.fillCircle(4, 4, 2);
    coin.generateTexture('coin', 10, 10);
    coin.destroy();

    const crystal = this.make.graphics({ x: 0, y: 0, add: false });
    crystal.fillStyle(PALETTE.cyan, 0.35);
    crystal.fillRect(1, 1, 10, 14);
    crystal.fillStyle(PALETTE.cyan, 1);
    crystal.fillTriangle(6, 0, 12, 8, 6, 16);
    crystal.fillTriangle(6, 0, 0, 8, 6, 16);
    crystal.fillStyle(0xdafcff, 1);
    crystal.fillRect(5, 3, 2, 7);
    crystal.generateTexture('crystal', 12, 16);
    crystal.destroy();

    const heart = this.make.graphics({ x: 0, y: 0, add: false });
    heart.fillStyle(PALETTE.danger, 1);
    heart.fillRect(2, 2, 4, 4);
    heart.fillRect(6, 2, 4, 4);
    heart.fillRect(1, 5, 10, 4);
    heart.fillRect(3, 8, 6, 3);
    heart.fillRect(5, 11, 2, 2);
    heart.generateTexture('heart', 12, 13);
    heart.destroy();

    const checkpoint = this.make.graphics({ x: 0, y: 0, add: false });
    checkpoint.fillStyle(PALETTE.ruin, 1);
    checkpoint.fillRect(1, 18, 10, 2);
    checkpoint.fillStyle(PALETTE.gold, 1);
    checkpoint.fillRect(5, 2, 2, 18);
    checkpoint.fillTriangle(7, 4, 14, 7, 7, 10);
    checkpoint.generateTexture('checkpoint', 16, 20);
    checkpoint.destroy();
  }
}
