export class InputManager {
  constructor(scene) {
    this.scene = scene;
    this.keys = scene.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
      arrowLeft: Phaser.Input.Keyboard.KeyCodes.LEFT,
      arrowRight: Phaser.Input.Keyboard.KeyCodes.RIGHT,
      jump: Phaser.Input.Keyboard.KeyCodes.SPACE,
      attack: Phaser.Input.Keyboard.KeyCodes.J,
      interact: Phaser.Input.Keyboard.KeyCodes.E,
      pause: Phaser.Input.Keyboard.KeyCodes.ESC,
    });
    this.mobile = { left: false, right: false, jump: false, attack: false, interact: false };
  }

  isLeft() { return this.mobile.left || this.keys.left.isDown || this.keys.arrowLeft.isDown; }
  isRight() { return this.mobile.right || this.keys.right.isDown || this.keys.arrowRight.isDown; }
  jumpPressed() { return Phaser.Input.Keyboard.JustDown(this.keys.jump) || this.mobile.jump; }
  attackPressed() { return Phaser.Input.Keyboard.JustDown(this.keys.attack) || this.mobile.attack; }
  interactPressed() { return Phaser.Input.Keyboard.JustDown(this.keys.interact) || this.mobile.interact; }
  pausePressed() { return Phaser.Input.Keyboard.JustDown(this.keys.pause); }

  consumeMobile() {
    this.mobile.jump = false;
    this.mobile.attack = false;
    this.mobile.interact = false;
  }
}
