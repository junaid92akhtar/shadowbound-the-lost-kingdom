const ground = (level) => {
  const widths = { 1: [0, 360, 420, 620, 760, 980, 1120, 1320, 1500], 2: [0, 300, 390, 620, 760, 980, 1120, 1360, 1520], 3: [0, 280, 390, 570, 720, 900, 1040, 1260, 1450], 4: [0, 320, 430, 650, 820, 1030, 1180, 1390, 1580], 5: [0, 260, 380, 560, 720, 900, 1080, 1300, 1560] };
  const xs = widths[level];
  return xs.map((x, i) => i === xs.length - 1 ? null : { x: x + (xs[i + 1] - x) / 2, y: 250, w: xs[i + 1] - x - 8, h: 20, kind: 'ground' }).filter(Boolean);
};

export const levels = [
  {
    id: 1, name: 'FORGOTTEN FOREST', subtitle: 'The kingdom remembers',
    width: 1600, theme: 'forest', spawn: { x: 50, y: 210 }, exit: { x: 1540, y: 210 },
    platforms: [
      ...ground(1),
      { x: 170, y: 190, w: 84, h: 10 }, { x: 300, y: 160, w: 70, h: 10 },
      { x: 470, y: 190, w: 76, h: 10 }, { x: 650, y: 150, w: 96, h: 10 },
      { x: 820, y: 190, w: 88, h: 10 }, { x: 1040, y: 170, w: 90, h: 10 },
      { x: 1240, y: 145, w: 72, h: 10 }, { x: 1380, y: 190, w: 74, h: 10 },
    ],
    enemies: [{ x: 330, y: 228, type: 'walker' }, { x: 720, y: 228, type: 'walker' }, { x: 1100, y: 228, type: 'hunter' }, { x: 1270, y: 122, type: 'wraith' }],
    coins: [100, 190, 310, 480, 660, 830, 1060, 1250, 1390].map((x, i) => ({ x, y: i % 2 ? 130 : 210 })),
    crystal: { x: 1260, y: 118 }, checkpoint: { x: 850, y: 228 },
    lore: [{ x: 520, y: 175, text: 'Eldoria once sang beneath these boughs.' }],
  },
  {
    id: 2, name: 'ANCIENT RUINS', subtitle: 'Stone remembers the sun',
    width: 1600, theme: 'ruins', spawn: { x: 50, y: 210 }, exit: { x: 1540, y: 210 },
    platforms: [
      ...ground(2),
      { x: 150, y: 185, w: 70, h: 10 }, { x: 300, y: 150, w: 76, h: 10, moving: 'y', range: 30 },
      { x: 440, y: 180, w: 64, h: 10 }, { x: 590, y: 125, w: 80, h: 10, moving: 'x', range: 45 },
      { x: 720, y: 185, w: 74, h: 10 }, { x: 860, y: 150, w: 70, h: 10 },
      { x: 1060, y: 175, w: 84, h: 10, moving: 'y', range: 38 }, { x: 1230, y: 125, w: 90, h: 10 },
      { x: 1390, y: 185, w: 70, h: 10 },
    ],
    enemies: [{ x: 320, y: 228, type: 'archer' }, { x: 650, y: 228, type: 'walker' }, { x: 930, y: 228, type: 'hunter' }, { x: 1180, y: 228, type: 'archer' }, { x: 1450, y: 228, type: 'wraith' }],
    coins: [100, 240, 420, 600, 760, 900, 1080, 1240, 1410].map((x, i) => ({ x, y: i % 3 ? 155 : 210 })),
    crystal: { x: 590, y: 98 }, checkpoint: { x: 980, y: 228 },
    lore: [{ x: 780, y: 168, text: 'The old wards still point toward the north.' }],
  },
  {
    id: 3, name: 'FROZEN MOUNTAINS', subtitle: 'Above the clouds',
    width: 1500, theme: 'ice', spawn: { x: 50, y: 210 }, exit: { x: 1440, y: 210 },
    platforms: [
      ...ground(3),
      { x: 150, y: 180, w: 74, h: 10, slippery: true }, { x: 290, y: 145, w: 70, h: 10, falling: true },
      { x: 430, y: 175, w: 82, h: 10, slippery: true }, { x: 600, y: 135, w: 74, h: 10, falling: true },
      { x: 760, y: 170, w: 92, h: 10, slippery: true }, { x: 940, y: 130, w: 75, h: 10, falling: true },
      { x: 1080, y: 175, w: 82, h: 10, slippery: true }, { x: 1260, y: 145, w: 90, h: 10, falling: true },
    ],
    enemies: [{ x: 380, y: 228, type: 'wraith' }, { x: 620, y: 228, type: 'walker' }, { x: 850, y: 228, type: 'archer' }, { x: 1120, y: 228, type: 'hunter' }, { x: 1360, y: 228, type: 'wraith' }],
    coins: [110, 300, 470, 650, 790, 980, 1120, 1280, 1410].map((x, i) => ({ x, y: i % 2 ? 120 : 210 })),
    crystal: { x: 1285, y: 118 }, checkpoint: { x: 1010, y: 228 },
    lore: [{ x: 440, y: 150, text: 'A frozen sword waits for no tyrant.' }],
  },
  {
    id: 4, name: 'SHADOW CASTLE', subtitle: 'The halls have teeth',
    width: 1640, theme: 'castle', spawn: { x: 50, y: 210 }, exit: { x: 1580, y: 210 },
    platforms: [
      ...ground(4),
      { x: 180, y: 180, w: 76, h: 10 }, { x: 330, y: 140, w: 70, h: 10, moving: 'y', range: 40 },
      { x: 500, y: 180, w: 90, h: 10 }, { x: 690, y: 125, w: 72, h: 10, falling: true },
      { x: 820, y: 180, w: 68, h: 10 }, { x: 980, y: 145, w: 90, h: 10, moving: 'x', range: 40 },
      { x: 1160, y: 180, w: 74, h: 10 }, { x: 1320, y: 135, w: 94, h: 10 },
      { x: 1480, y: 185, w: 70, h: 10 },
    ],
    enemies: [{ x: 390, y: 228, type: 'guardian' }, { x: 700, y: 228, type: 'archer' }, { x: 920, y: 228, type: 'hunter' }, { x: 1120, y: 228, type: 'guardian' }, { x: 1360, y: 228, type: 'archer' }, { x: 1510, y: 228, type: 'wraith' }],
    coins: [120, 260, 410, 560, 740, 880, 1040, 1220, 1380, 1510].map((x, i) => ({ x, y: i % 3 ? 145 : 210 })),
    crystal: { x: 1355, y: 108 }, checkpoint: { x: 1040, y: 228 },
    lore: [{ x: 1180, y: 160, text: 'The king was not corrupted. He chose the darkness.' }],
  },
  {
    id: 5, name: 'THE DARK KINGDOM', subtitle: 'End the long night',
    width: 1750, theme: 'dark', spawn: { x: 50, y: 210 }, exit: { x: 1690, y: 210 },
    platforms: [
      ...ground(5),
      { x: 170, y: 180, w: 70, h: 10 }, { x: 330, y: 145, w: 70, h: 10, moving: 'y', range: 35 },
      { x: 480, y: 185, w: 80, h: 10 }, { x: 640, y: 130, w: 74, h: 10, falling: true },
      { x: 820, y: 175, w: 84, h: 10 }, { x: 1010, y: 145, w: 70, h: 10, moving: 'x', range: 45 },
      { x: 1160, y: 180, w: 86, h: 10 }, { x: 1340, y: 140, w: 70, h: 10 },
      { x: 1480, y: 185, w: 90, h: 10 },
    ],
    enemies: [{ x: 300, y: 228, type: 'hunter' }, { x: 520, y: 228, type: 'guardian' }, { x: 760, y: 228, type: 'archer' }, { x: 980, y: 228, type: 'wraith' }, { x: 1210, y: 228, type: 'guardian' }, { x: 1450, y: 228, type: 'archer' }],
    coins: [120, 260, 420, 580, 750, 890, 1060, 1220, 1400, 1550].map((x, i) => ({ x, y: i % 2 ? 150 : 210 })),
    crystal: { x: 1508, y: 158 }, checkpoint: { x: 1280, y: 228 },
    lore: [{ x: 620, y: 158, text: 'Five crystals, one heart. The kingdom lives in you.' }],
    boss: { x: 1540, y: 220 },
  },
];
