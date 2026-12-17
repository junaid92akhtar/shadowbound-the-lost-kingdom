# SHADOWBOUND: The Lost Kingdom

## Art Bible

- Logical canvas: 480 x 270, presented with nearest-neighbor pixel scaling.
- All runtime art is original procedural pixel art generated from shared palettes and shape primitives.
- Arin: 16 x 24 silhouette, dark navy cloak, cyan crystal, gold sword, warm skin tone.
- Outline rule: 1 px dark outline on characters and props; 2 px highlights on magical objects.
- Palette: night navy `#090d1a`, shadow `#15152d`, forest `#173c32`, moss `#3d7762`, ruin `#6f6a75`, ice `#9bd5d9`, castle `#3d3557`, gold `#d6b35c`, cyan `#72e7d1`, danger `#cf4e68`.
- Lighting direction: upper-left; emissive crystal and magical effects use bloom-like translucent outlines.

## Technical Plan

- Phaser 3.90 in ES modules with Vite for local serving and GitHub Pages builds.
- A fixed 480 x 270 logical viewport scales responsively; mobile controls overlay the canvas.
- Generated textures avoid external art dependencies and copyright risk.
- SaveManager owns versioned LocalStorage data.
- InputManager normalizes keyboard and mobile controls.
- AudioManager uses Web Audio synthesis for all effects and ambient music.
- Entity classes share combat health and knockback behavior.
- Five level configs describe terrain, hazards, enemies, collectibles, checkpoints, exits, and boss rules.
- Scene flow: Boot -> Preload -> Menu -> LevelIntro -> Game -> UIScene -> Pause/Complete/GameOver/Victory.

## Five-Level Plan

1. Forgotten Forest: movement tutorial, ground enemies, platforms, one crystal.
2. Ancient Ruins: moving platforms, traps, ranged enemies, hidden passage, one crystal.
3. Frozen Mountains: slippery ice, falling platforms, wraiths, fall hazards, one crystal.
4. Shadow Castle: elite guard, archers, dark corridors, secret room, one crystal.
5. Dark Kingdom: final gauntlet and multi-phase Shadow King, final crystal.

## Milestones

1. Pre-production: complete project map and first playable foundation.
2. Foundation: responsive movement, camera, collision, forest exit.
3. Core gameplay: health, combat, enemy AI, pickups, checkpoints, HUD.
4. World: all five levels, traps, secrets, boss.
5. Presentation: menus, audio, particles, transitions, procedural art polish.
6. QA: browser, touch, save, restart, victory and no-critical-error pass.
7. Delivery: README, build and deployment instructions.
