import { PHYSICS } from '../config.js';

export default class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'arin_idle');
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setCollideWorldBounds(true);
    this.setSize(14, 22).setOffset(5, 2);
    this.setMaxVelocity(PHYSICS.moveMax, 520);
    this.setDragX(PHYSICS.friction);
    this.body.setMaxVelocity(PHYSICS.moveMax, 520);

    this.input = scene.inputManager;
    this.health = 5;
    this.maxHealth = 5;
    this.invulnerable = 0;
    this.attacking = false;
    this.attackCooldown = 0;
    this.jumpCount = 0;
    this.coyoteLeft = 0;
    this.jumpBufferLeft = 0;
    this.lastGrounded = false;
    this.facing = 1;
    this.checkpoint = { x, y };
  }

  update(time, delta) {
    if (!this.active) return;
    const dt = Math.min(delta, 32);
    this.invulnerable = Math.max(0, this.invulnerable - dt);
    this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    this.jumpBufferLeft = Math.max(0, this.jumpBufferLeft - dt);
    this.coyoteLeft = Math.max(0, this.coyoteLeft - dt);

    const grounded = this.body.blocked.down || this.body.touching.down;
    if (grounded) {
      this.coyoteLeft = PHYSICS.coyoteTime;
      if (this.lastGrounded === false) this.scene.events.emit('land');
      if (this.jumpCount !== 0) this.jumpCount = 0;
    }
    this.lastGrounded = grounded;

    if (this.input.jumpPressed()) this.jumpBufferLeft = PHYSICS.jumpBuffer;
    if (this.jumpBufferLeft > 0) this.tryJump(grounded);

    if (this.input.isLeft() || this.input.isRight()) {
      const direction = (this.input.isRight() ? 1 : 0) - (this.input.isLeft() ? 1 : 0);
      this.facing = direction || this.facing;
      this.setFlipX(this.facing < 0);
      const max = grounded ? PHYSICS.moveMax : PHYSICS.airMoveMax;
      this.setAccelerationX(direction * (grounded ? PHYSICS.moveAcceleration : PHYSICS.moveAcceleration * 0.72));
      this.setMaxVelocity(max, 520);
    } else {
      this.setAccelerationX(0);
      if (grounded) this.setDragX(PHYSICS.friction);
      else this.setDragX(PHYSICS.airFriction);
    }

    if (this.input.attackPressed()) this.attack();
    this.input.consumeMobile();

    if (grounded) {
      const walking = Math.abs(this.body.velocity.x) > 8;
      // Keep the stable idle frame; generated variants are visual accents only.
    } else {
      // Stable frame avoids texture-frame churn while airborne.
    }

    if (this.invulnerable > 0) this.setAlpha(Math.floor(time / 60) % 2 ? 0.35 : 1);
    else this.setAlpha(1);
  }

  tryJump(grounded) {
    if (this.coyoteLeft > 0) {
      this.setVelocityY(-PHYSICS.jumpVelocity);
      this.jumpCount = 1;
      this.jumpBufferLeft = 0;
      this.coyoteLeft = 0;
      this.scene.audio.sfx('jump');
      this.scene.events.emit('jump');
    } else if (this.jumpCount < 2) {
      this.setVelocityY(-PHYSICS.doubleJumpVelocity);
      this.jumpCount = 2;
      this.jumpBufferLeft = 0;
      this.scene.audio.sfx('doubleJump');
      this.scene.events.emit('doubleJump');
    }
  }

  attack() {
    if (this.attackCooldown > 0 || this.attacking) return;
    this.attacking = true;
    this.attackCooldown = 330;
    this.scene.audio.sfx('attack');
    this.scene.events.emit('playerAttack', this);
    this.scene.time.delayedCall(100, () => {
      if (!this.active) return;
      this.attacking = false;
    });
  }

  takeDamage(amount = 1, sourceX = this.x) {
    if (this.invulnerable > 0 || !this.active) return;
    this.health = Math.max(0, this.health - amount);
    this.invulnerable = 1200;
    this.setVelocity((this.x < sourceX ? -1 : 1) * 170, -220);
    this.scene.audio.sfx('hurt');
    this.scene.events.emit('playerHealth', this.health);
    this.scene.cameras.main.shake(100, 0.004);
    if (this.health <= 0) this.die();
  }

  respawn() {
    this.health = this.maxHealth;
    this.setPosition(this.checkpoint.x, this.checkpoint.y);
    this.setVelocity(0, 0);
    this.invulnerable = 1000;
    this.scene.events.emit('playerHealth', this.health);
  }

  die() {
    this.setActive(false).setVisible(false).setVelocity(0, 0);
    this.scene.time.delayedCall(500, () => {
      this.scene.finishGameOver();
    });
  }
}
