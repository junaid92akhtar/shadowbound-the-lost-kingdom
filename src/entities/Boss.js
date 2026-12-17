import Enemy from './Enemy.js';

export default class Boss extends Enemy {
  constructor(scene, x, y) {
    super(scene, x, y, 'guardian');
    this.textureName = 'guardian';
    this.setScale(2);
    this.setSize(28, 28).setOffset(0, 0);
    this.health = 24;
    this.maxHealth = 24;
    this.phase = 1;
    this.actionCooldown = 1000;
    this.isAttacking = false;
  }

  update(time, delta, player) {
    if (!this.active || this.dead || !player?.active) return;
    this.actionCooldown -= delta;
    const dx = player.x - this.x;
    this.direction = dx >= 0 ? 1 : -1;
    this.setFlipX(this.direction < 0);
    this.phase = this.health <= 8 ? 3 : this.health <= 16 ? 2 : 1;

    if (!this.isAttacking) {
      const distance = Math.abs(dx);
      if (distance < 150) this.setVelocityX(this.direction * (45 + this.phase * 12));
      else this.setVelocityX(this.direction * 30);
    }

    if (this.actionCooldown <= 0) this.performAttack(player);
  }

  performAttack(player) {
    this.actionCooldown = this.phase === 3 ? 850 : this.phase === 2 ? 1100 : 1400;
    this.isAttacking = true;
    this.setTint(0x9966aa);
    this.scene.time.delayedCall(300, () => {
      if (!this.active) return;
      this.clearTint();
      const count = this.phase === 1 ? 3 : 5;
      for (let i = 0; i < count; i++) {
        const angle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y)
          + (i - (count - 1) / 2) * 0.22;
        const projectile = this.scene.physics.add.sprite(this.x, this.y - 8, 'coin');
        projectile.setTint(0xcf4e68).setCircle(4);
        projectile.setVelocity(Math.cos(angle) * (150 + this.phase * 25), Math.sin(angle) * (150 + this.phase * 25));
        projectile.setData('damage', 1).setData('enemyProjectile', true);
        this.scene.enemyProjectiles.add(projectile);
      }
      this.isAttacking = false;
    });
  }

  defeat() {
    if (this.dead) return;
    this.dead = true;
    this.scene.events.emit('bossDefeated');
  }
}
