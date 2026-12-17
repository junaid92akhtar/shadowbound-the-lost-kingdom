# SHADOWBOUND: The Lost Kingdom

A complete responsive 2D pixel-art platform adventure built with Phaser 3 and Vite.

## Features

- Five distinct handcrafted levels
- Responsive keyboard and touch controls
- Double jump, coyote time and jump buffering
- Melee combat, four enemy classes and a boss
- Coins, crystals, lore fragments, checkpoints and fall hazards
- Moving and falling platforms
- Versioned LocalStorage save data
- Settings, pause, level complete, game over and victory scenes
- Procedural original pixel art and Web Audio sound synthesis

## Run locally

```bash
cd shadowbound
npm install
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`.

## Controls

- Move: `A` / `D` or arrow keys
- Jump / double jump: `Space`
- Attack: `J`
- Interact: `E`
- Pause: `Esc`
- Mobile: on-screen movement, jump, attack and interact controls

## Production build

```bash
npm run build
npm run preview
```

The deployable static site is generated in `dist/`. Vite can build with a repository subpath when configured through `base` in `vite.config.js`.

## GitHub Pages

1. Run `npm run build`.
2. Publish the contents of `dist/` to the repository's `gh-pages` branch, or configure a GitHub Actions Pages workflow.
3. If hosted below a repository subpath, set Vite `base` to `/repository-name/`.
