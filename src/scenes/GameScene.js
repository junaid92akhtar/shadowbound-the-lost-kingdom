import { GAME_HEIGHT, PALETTE } from '../config.js';
import { levels } from '../levels/levels.js';
import Player from '../entities/Player.js';
import Enemy from '../entities/Enemy.js';
import Boss from '../entities/Boss.js';
import { InputManager } from '../systems/InputManager.js';
import { AudioManager } from '../systems/AudioManager.js';

export default class GameScene extends Phaser.Scene {
  constructor() { super('Game'); }

  create() {
    this.level = levels[(this.registry.get('currentLevel') || 1) - 1];
    this.score = 0;
    this.coinCount = 0;
    this.worldWidth = this.level.width;
    this.physics.world.setBounds(0, 0, this.worldWidth, GAME_HEIGHT);
    this.cameras.main.setBounds(0, 0, this.worldWidth, GAME_HEIGHT);
    this.drawWorld();

    this.inputManager = new InputManager(this);
    this.audio = new AudioManager(this);
    this.audio.music(this.level.id - 1);

    this.platforms = this.physics.add.staticGroup();
    this.movingPlatforms = this.physics.add.group({ allowGravity: false, immovable: true });
    this.fallingPlatforms = this.physics.add.staticGroup();
    this.createPlatforms();

    this.player = new Player(this, this.level.spawn.x, this.level.spawn.y);
    this.physics.add.collider(this.player, this.platforms);
    this.physics.add.collider(this.player, this.movingPlatforms);
    this.physics.add.collider(this.player, this.fallingPlatforms);

    this.enemies = this.physics.add.group();
    this.level.enemies.forEach((enemy) => {
      const unit = new Enemy(this, enemy.x, enemy.y, enemy.type);
      this.enemies.add(unit);
    });
    this.physics.add.collider(this.enemies, this.platforms);
    this.physics.add.collider(this.enemies, this.movingPlatforms);
    this.physics.add.collider(this.player, this.enemies, this.playerEnemyContact.bind(this));

    this.enemyProjectiles = this.physics.add.group();
    this.physics.add.collider(this.enemyProjectiles, this.platforms, (p) => p.destroy());
    this.physics.add.overlap(this.player, this.enemyProjectiles, this.projectileContact.bind(this));

    this.createCollectibles();
    this.createCheckpoint();
    this.createExit();
    this.createLore();
    this.createBoss();
    this.createTraps();

    this.attackZone = this.add.zone(this.player.x, this.player.y, 32, 26);
    this.physics.add.existing(this.attackZone);
    this.attackZone.body.setAllowGravity(false);
    this.physics.add.overlap(this.attackZone, this.enemies, this.attackEnemy.bind(this));
    this.events.on('playerAttack', this.updateAttackZone.bind(this));
    this.events.on('land', () => this.audio.sfx('jump'));
    this.events.on('bossDefeated', this.onBossDefeated.bind(this));

    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.cameras.main.setDeadzone(120, 50);
    this.cameras.main.fadeIn(450, 9, 13, 26);
    this.scene.launch('UIScene', { level: this.level });
  }

  drawWorld() {
    const themes = {
      forest: [0x173c32, 0x3d7762],
      ruins: [0x29283a, 0x6f6a75],
      ice: [0x1d3b58, 0x9bd5d9],
      castle: [0x17132b, 0x3d3557],
      dark: [0x090d1a, 0x34213f],
    };
    const [back, front] = themes[this.level.theme] || themes.dark;
    const g = this.add.graphics();
    g.fillStyle(back, 1).fillRect(0, 0, this.worldWidth, 270);
    g.fillStyle(front, 0.28);
    for (let i = 0; i < this.worldWidth; i += 90) {
      g.fillRect(i + (i % 180) * 0.2, 205 - (i % 70), 28, 65);
      g.fillTriangle(i - 20, 205, i + 25, 145 - (i % 40), i + 70, 205);
    }
    g.fillStyle(PALETTE.night, 0.7);
    for (let i = 0; i < this.worldWidth; i += 140) {
      g.fillRect(i + 30, 40 + (i % 80), 2, 150);
      g.fillRect(i + 25, 55 + (i % 80), 12, 2);
    }
  }

  createPlatforms() {
    this.level.platforms.forEach((p, index) => {
      if (p.kind === 'ground') {
        const platform = this.platforms.create(p.x, p.y, 'px');
        platform.setDisplaySize(p.w, p.h).refreshBody();
        platform.setTint(this.themeColor());
        return;
      }
      let platform;
      if (p.moving) {
        platform = this.movingPlatforms.create(p.x, p.y, 'px');
        platform.setDisplaySize(p.w, p.h).refreshBody();
        platform.body.setAllowGravity(false).setImmovable(true);
        const axis = p.moving;
        this.tweens.add({
          targets: platform,
          [axis]: platform[axis] + (p.range || 30),
          yoyo: true,
          duration: 1800,
          repeat: -1,
          ease: 'Sine.easeInOut',
        });
      } else if (p.falling) {
        platform = this.fallingPlatforms.create(p.x, p.y, 'px');
        platform.setDisplaySize(p.w, p.h).refreshBody();
      } else {
        platform = this.platforms.create(p.x, p.y, 'px');
        platform.setDisplaySize(p.w, p.h).refreshBody();
      }
      platform.setTint(p.slippery ? 0x9bd5d9 : this.themeColor());
      platform.setData('falling', !!p.falling);
      platform.setData('slippery', !!p.slippery);
    });
  }

  themeColor() {
    return {
      forest: 0x264d3e,
      ruins: 0x77717e,
      ice: 0x6eb1b8,
      castle: 0x514565,
      dark: 0x34213f,
    }[this.level.theme] || 0x77717e;
  }

  createCollectibles() {
    this.coins = this.physics.add.group();
    this.level.coins.forEach((coin) => {
      const item = this.coins.create(coin.x, coin.y, 'coin');
      item.setCircle(5);
      item.setData('collected', false);
    });
    this.physics.add.overlap(this.player, this.coins, (player, coin) => {
      if (coin.getData('collected')) return;
      coin.setData('collected', true);
      coin.disableBody(true, true);
      this.coinCount++;
      this.score += 10;
      this.audio.sfx('coin');
      this.registry.set('coins', this.coinCount);
      this.events.emit('hudUpdate');
    });

    if (this.level.crystal) {
      this.crystal = this.physics.add.sprite(this.level.crystal.x, this.level.crystal.y, 'crystal');
      this.crystal.setCircle(7);
      this.tweens.add({ targets: this.crystal, y: this.crystal.y - 5, yoyo: true, repeat: -1, duration: 900 });
      this.physics.add.overlap(this.player, this.crystal, () => {
        if (!this.crystal.active) return;
        this.crystal.disableBody(true, true);
        this.score += 500;
        this.audio.sfx('crystal');
        this.registry.get('save').collectCrystal(this.level.id);
        this.showToast('ANCIENT CRYSTAL RECOVERED');
        this.events.emit('crystalCollected');
      });
    }

    this.hearts = this.physics.add.group();
  }

  createCheckpoint() {
    this.checkpoint = this.physics.add.staticSprite(this.level.checkpoint.x, this.level.checkpoint.y - 10, 'checkpoint');
    this.checkpointActivated = false;
    this.physics.add.overlap(this.player, this.checkpoint, () => {
      if (this.checkpointActivated) return;
      this.checkpointActivated = true;
      this.player.checkpoint = { x: this.checkpoint.x, y: this.checkpoint.y - 20 };
      this.checkpoint.setTint(PALETTE.cyan);
      this.audio.sfx('checkpoint');
      this.showToast('CHECKPOINT ACTIVATED');
    });
  }

  createExit() {
    this.exit = this.physics.add.staticSprite(this.level.exit.x, this.level.exit.y - 12, 'checkpoint');
    this.exit.setTint(PALETTE.gold);
    this.physics.add.overlap(this.player, this.exit, () => this.completeLevel());
  }

  createLore() {
    this.level.lore.forEach((lore) => {
      const zone = this.add.zone(lore.x, lore.y, 30, 30);
      this.physics.add.existing(zone, true);
      let shown = false;
      this.physics.add.overlap(this.player, zone, () => {
        if (shown) return;
        shown = true;
        this.showToast(lore.text);
      });
    });
  }

  createBoss() {
    if (!this.level.boss) return;
    this.boss = new Boss(this, this.level.boss.x, this.level.boss.y);
    this.enemies.add(this.boss);
    this.physics.add.collider(this.boss, this.platforms);
  }

  createTraps() {
    this.traps = this.physics.add.staticGroup();
    const trapPositions = this.level.theme === 'dark' || this.level.theme === 'castle'
      ? [560, 1010, 1480] : [730, 1180];
    trapPositions.forEach((x) => {
      const trap = this.traps.create(x, 238, 'px');
      trap.setDisplaySize(26, 6).refreshBody().setTint(PALETTE.danger);
      this.tweens.add({ targets: trap, alpha: 0.65, yoyo: true, repeat: -1, duration: 500 });
    });
    this.physics.add.overlap(this.player, this.traps, (player) => player.takeDamage(1, player.x));
  }

  update(time, delta) {
    if (!this.player || !this.player.active) return;
    if (this.inputManager.pausePressed()) {
      this.scene.launch('Pause');
      this.scene.pause();
      return;
    }
    this.player.update(time, delta);
    this.enemies.children.each((enemy) => {
      if (enemy?.active) enemy.update(time, delta, this.player);
    });
    this.updateAttackZone();

    if (this.player.y > 292) {
      this.player.takeDamage(5, this.player.x);
      this.player.respawn();
    }

    if (this.attackZone?.body) {
      this.attackZone.setPosition(
        this.player.x + this.player.facing * 18,
        this.player.y,
      );
    }

    this.fallingPlatforms.children.each((platform) => {
      if (!platform.active || !platform.getData('falling')) return;
      if (platform.body.touching.up && this.player.body.blocked.down) {
        platform.setData('falling', true);
        this.time.delayedCall(180, () => {
          if (!platform.active) return;
          platform.disableBody(true, false);
          this.tweens.add({
            targets: platform,
            y: platform.y + 55,
            alpha: 0,
            duration: 350,
            onComplete: () => platform.destroy(),
          });
        });
      }
    });
  }

  updateAttackZone() {
    if (!this.attackZone?.body) return;
    this.attackZone.setPosition(
      this.player.x + this.player.facing * 18,
      this.player.y,
    );
  }

  attackEnemy(zone, enemy) {
    if (!this.player.attacking || !enemy.active) return;
    enemy.takeDamage(1, this.player.facing);
  }

  playerEnemyContact(player, enemy) {
    player.takeDamage(1, enemy.x);
  }

  projectileContact(player, projectile) {
    projectile.destroy();
    player.takeDamage(projectile.getData('damage') || 1, projectile.x);
  }

  completeLevel() {
    if (this.level.id === 5 && !this.boss?.dead) return;
    if (this.levelComplete) return;
    this.levelComplete = true;
    this.audio.stopMusic();
    this.audio.sfx('victory');
    const save = this.registry.get('save');
    save.completeLevel(this.level.id, this.score);
    this.scene.stop('UIScene');
    this.scene.start(this.level.id === 5 ? 'Victory' : 'LevelComplete', {
      level: this.level,
      score: this.score,
      coins: this.coinCount,
    });
  }

  onBossDefeated() {
    this.boss.disableBody(true, false);
    this.tweens.add({
      targets: this.boss,
      alpha: 0,
      scale: 3,
      duration: 900,
      onComplete: () => this.completeLevel(),
    });
  }

  finishGameOver() {
    this.audio.stopMusic();
    this.scene.stop('UIScene');
    this.scene.start('GameOver', { level: this.level.id, score: this.score });
  }

  showToast(text) {
    const toast = this.add.text(this.cameras.main.scrollX + 240, 38, text, {
      fontFamily: 'Georgia', fontSize: '9px', color: '#f1e6ba',
      backgroundColor: '#090d1acc', padding: { x: 8, y: 5 },
    }).setOrigin(0.5).setDepth(100);
    this.tweens.add({ targets: toast, y: 28, alpha: 0, delay: 1500, duration: 650, onComplete: () => toast.destroy() });
  }

  shutdown() {
    this.audio?.stopMusic();
  }
}
