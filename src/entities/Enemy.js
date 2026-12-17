export default class Enemy extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, type = 'walker') {
    const key = type === 'wraith' ? 'wraith'
      : type === 'hunter' ? 'hunter'
      : type === 'archer' ? 'archer'
      : type === 'guardian' ? 'guardian' : 'walker';
    super(scene, x, y, key);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.type = type;
    this.health = type === 'guardian' ? 6 : type === 'hunter' ? 4 : type === 'archer' ? 3 : 2;
    this.maxHealth = this.health;
    this.speed = type === 'hunter' ? 58 : type === 'wraith' ? 42 : 32;
    this.direction = -1;
    this.activeRange = type === 'archer' ? 190 : 155;
    this.attackCooldown = 0;
    this.dead = false;
    this.setSize(type === 'guardian' ? 24 : 18, type === 'guardian' ? 24 : 18);
    if (type === 'wraith') this.body.setAllowGravity(false);
  }

  update(time, delta, player) {
    if (!this.active || this.dead || !player?.active) return;
    this.attackCooldown = Math.max(0, this.attackCooldown - delta);
    const dx = player.x - this.x;
    const dy = player.y - this.y;
    const distance = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);

    if (distance < this.activeRange) {
      this.direction = dx >= 0 ? 1 : -1;
      this.setFlipX(this.direction < 0);
    }

    if (this.type === 'wraith') {
      this.setVelocity(this.direction * this.speed, Phaser.Math.Clamp(dy * 0.8, -38, 38));
      if (distance < 45 && this.attackCooldown <= 0) this.shootAt(player);
    } else if (this.type === 'archer') {
      this.setVelocityX(distance < 90 ? -this.direction * 24 : 0);
      if (distance < 210 && this.attackCooldown <= 0) this.shootAt(player);
    } else if (this.type === 'hunter') {
      this.setVelocityX(distance < this.activeRange ? this.direction * this.speed : 0);
    } else {
      if (this.body.blocked.left) this.direction = 1;
      if (this.body.blocked.right) this.direction = -1;
      this.setVelocityX(this.direction * this.speed);
    }
  }

  shootAt(player) {
    this.attackCooldown = this.type === 'archer' ? 1500 : 2200;
    const projectile = this.scene.physics.add.sprite(this.x, this.y - 4, 'coin');
    projectile.setTint(0xcf4e68);
    projectile.setCircle(4);
    projectile.setVelocity(
      (player.x - this.x) * 0.75,
      (player.y - this.y) * 0.75,
    );
    projectile.setData('damage', 1);
    projectile.setData('enemyProjectile', true);
    this.scene.enemyProjectiles.add(projectile);
  }

  takeDamage(amount = 1, knockbackDirection = 1) {
    if (this.dead) return;
    this.health -= amount;
    if (this.scene.events) this.scene.events.emit('bossHealth', this.health);
    this.setVelocityX(knockbackDirection * 150);
    this.setVelocityY(-70);
    this.setTint(0xfff1d2);
    this.scene.time.delayedCall(70, () => this.clearTint());
    this.scene.audio.sfx('enemyHit');
    if (this.health <= 0) this.defeat();
  }

  defeat() {
    this.dead = true;
    this.disableBody(true, false);
    this.setTint(0x3d3557);
    this.scene.tweens.add({
      targets: this,
      alpha: 0,
      y: this.y - 12,
      duration: 280,
      ease: 'Quad.easeOut',
      onComplete: () => this.destroy(),
    });
  }
}
