function fn() {
  return {
    // Pokémons originais
    bulbasaur: {
      id: 1,
      name: 'bulbasaur',
      base_experience: 64,
      height: 7,
      weight: 69,
      is_default: true,
      order: 1,
      types: [
        { slot: 1, type: { name: 'grass' } },
        { slot: 2, type: { name: 'poison' } }
      ],
      abilities: [
        { ability: { name: 'overgrow' }, is_hidden: false, slot: 1 },
        { ability: { name: 'chlorophyll' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 45, stat: { name: 'hp' } },
        { base_stat: 49, stat: { name: 'attack' } },
        { base_stat: 49, stat: { name: 'defense' } },
        { base_stat: 65, stat: { name: 'special-attack' } },
        { base_stat: 65, stat: { name: 'special-defense' } },
        { base_stat: 45, stat: { name: 'speed' } }
      ]
    },
    pikachu: {
      id: 25,
      name: 'pikachu',
      base_experience: 112,
      height: 4,
      weight: 60,
      is_default: true,
      order: 35,
      types: [
        { slot: 1, type: { name: 'electric' } }
      ],
      abilities: [
        { ability: { name: 'static' }, is_hidden: false, slot: 1 },
        { ability: { name: 'lightning-rod' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 35, stat: { name: 'hp' } },
        { base_stat: 55, stat: { name: 'attack' } },
        { base_stat: 40, stat: { name: 'defense' } },
        { base_stat: 50, stat: { name: 'special-attack' } },
        { base_stat: 50, stat: { name: 'special-defense' } },
        { base_stat: 90, stat: { name: 'speed' } }
      ]
    },
    charmander: {
      id: 4,
      name: 'charmander',
      base_experience: 62,
      height: 6,
      weight: 85,
      is_default: true,
      order: 5,
      types: [
        { slot: 1, type: { name: 'fire' } }
      ],
      abilities: [
        { ability: { name: 'blaze' }, is_hidden: false, slot: 1 },
        { ability: { name: 'solar-power' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 39, stat: { name: 'hp' } },
        { base_stat: 52, stat: { name: 'attack' } },
        { base_stat: 43, stat: { name: 'defense' } },
        { base_stat: 60, stat: { name: 'special-attack' } },
        { base_stat: 50, stat: { name: 'special-defense' } },
        { base_stat: 65, stat: { name: 'speed' } }
      ]
    },
    squirtle: {
      id: 7,
      name: 'squirtle',
      base_experience: 63,
      height: 5,
      weight: 90,
      is_default: true,
      order: 10,
      types: [
        { slot: 1, type: { name: 'water' } }
      ],
      abilities: [
        { ability: { name: 'torrent' }, is_hidden: false, slot: 1 },
        { ability: { name: 'rain-dish' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 44, stat: { name: 'hp' } },
        { base_stat: 48, stat: { name: 'attack' } },
        { base_stat: 65, stat: { name: 'defense' } },
        { base_stat: 50, stat: { name: 'special-attack' } },
        { base_stat: 64, stat: { name: 'special-defense' } },
        { base_stat: 43, stat: { name: 'speed' } }
      ]
    },
    eevee: {
      id: 133,
      name: 'eevee',
      base_experience: 65,
      height: 3,
      weight: 65,
      is_default: true,
      order: 215,
      types: [
        { slot: 1, type: { name: 'normal' } }
      ],
      abilities: [
        { ability: { name: 'run-away' }, is_hidden: false, slot: 1 },
        { ability: { name: 'adaptability' }, is_hidden: false, slot: 2 },
        { ability: { name: 'anticipation' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 55, stat: { name: 'hp' } },
        { base_stat: 55, stat: { name: 'attack' } },
        { base_stat: 50, stat: { name: 'defense' } },
        { base_stat: 45, stat: { name: 'special-attack' } },
        { base_stat: 65, stat: { name: 'special-defense' } },
        { base_stat: 55, stat: { name: 'speed' } }
      ]
    },
    charizard: {
      id: 6,
      name: 'charizard',
      base_experience: 267,
      height: 17,
      weight: 905,
      is_default: true,
      order: 7,
      types: [
        { slot: 1, type: { name: 'fire' } },
        { slot: 2, type: { name: 'flying' } }
      ],
      abilities: [
        { ability: { name: 'blaze' }, is_hidden: false, slot: 1 },
        { ability: { name: 'solar-power' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 78, stat: { name: 'hp' } },
        { base_stat: 84, stat: { name: 'attack' } },
        { base_stat: 78, stat: { name: 'defense' } },
        { base_stat: 109, stat: { name: 'special-attack' } },
        { base_stat: 85, stat: { name: 'special-defense' } },
        { base_stat: 100, stat: { name: 'speed' } }
      ]
    },
    blastoise: {
      id: 9,
      name: 'blastoise',
      base_experience: 265,
      height: 16,
      weight: 855,
      is_default: true,
      order: 12,
      types: [
        { slot: 1, type: { name: 'water' } }
      ],
      abilities: [
        { ability: { name: 'torrent' }, is_hidden: false, slot: 1 },
        { ability: { name: 'rain-dish' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 79, stat: { name: 'hp' } },
        { base_stat: 83, stat: { name: 'attack' } },
        { base_stat: 100, stat: { name: 'defense' } },
        { base_stat: 85, stat: { name: 'special-attack' } },
        { base_stat: 105, stat: { name: 'special-defense' } },
        { base_stat: 78, stat: { name: 'speed' } }
      ]
    },
    venusaur: {
      id: 3,
      name: 'venusaur',
      base_experience: 263,
      height: 20,
      weight: 1000,
      is_default: true,
      order: 3,
      types: [
        { slot: 1, type: { name: 'grass' } },
        { slot: 2, type: { name: 'poison' } }
      ],
      abilities: [
        { ability: { name: 'overgrow' }, is_hidden: false, slot: 1 },
        { ability: { name: 'chlorophyll' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 80, stat: { name: 'hp' } },
        { base_stat: 82, stat: { name: 'attack' } },
        { base_stat: 83, stat: { name: 'defense' } },
        { base_stat: 100, stat: { name: 'special-attack' } },
        { base_stat: 100, stat: { name: 'special-defense' } },
        { base_stat: 80, stat: { name: 'speed' } }
      ]
    },
    mewtwo: {
      id: 150,
      name: 'mewtwo',
      base_experience: 340,
      height: 20,
      weight: 1220,
      is_default: true,
      order: 248,
      types: [
        { slot: 1, type: { name: 'psychic' } }
      ],
      abilities: [
        { ability: { name: 'pressure' }, is_hidden: false, slot: 1 },
        { ability: { name: 'unnerve' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 106, stat: { name: 'hp' } },
        { base_stat: 110, stat: { name: 'attack' } },
        { base_stat: 90, stat: { name: 'defense' } },
        { base_stat: 154, stat: { name: 'special-attack' } },
        { base_stat: 90, stat: { name: 'special-defense' } },
        { base_stat: 130, stat: { name: 'speed' } }
      ]
    },
    mew: {
      id: 151,
      name: 'mew',
      base_experience: 270,
      height: 4,
      weight: 40,
      is_default: true,
      order: 249,
      types: [
        { slot: 1, type: { name: 'psychic' } }
      ],
      abilities: [
        { ability: { name: 'synchronize' }, is_hidden: false, slot: 1 }
      ],
      stats: [
        { base_stat: 100, stat: { name: 'hp' } },
        { base_stat: 100, stat: { name: 'attack' } },
        { base_stat: 100, stat: { name: 'defense' } },
        { base_stat: 100, stat: { name: 'special-attack' } },
        { base_stat: 100, stat: { name: 'special-defense' } },
        { base_stat: 100, stat: { name: 'speed' } }
      ]
    },
    gengar: {
      id: 94,
      name: 'gengar',
      base_experience: 250,
      height: 15,
      weight: 405,
      is_default: true,
      order: 139,
      types: [
        { slot: 1, type: { name: 'ghost' } },
        { slot: 2, type: { name: 'poison' } }
      ],
      abilities: [
        { ability: { name: 'cursed-body' }, is_hidden: false, slot: 1 }
      ],
      stats: [
        { base_stat: 60, stat: { name: 'hp' } },
        { base_stat: 65, stat: { name: 'attack' } },
        { base_stat: 60, stat: { name: 'defense' } },
        { base_stat: 130, stat: { name: 'special-attack' } },
        { base_stat: 75, stat: { name: 'special-defense' } },
        { base_stat: 110, stat: { name: 'speed' } }
      ]
    },
    dragonite: {
      id: 149,
      name: 'dragonite',
      base_experience: 300,
      height: 22,
      weight: 2100,
      is_default: true,
      order: 247,
      types: [
        { slot: 1, type: { name: 'dragon' } },
        { slot: 2, type: { name: 'flying' } }
      ],
      abilities: [
        { ability: { name: 'inner-focus' }, is_hidden: false, slot: 1 },
        { ability: { name: 'multiscale' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 91, stat: { name: 'hp' } },
        { base_stat: 134, stat: { name: 'attack' } },
        { base_stat: 95, stat: { name: 'defense' } },
        { base_stat: 100, stat: { name: 'special-attack' } },
        { base_stat: 100, stat: { name: 'special-defense' } },
        { base_stat: 80, stat: { name: 'speed' } }
      ]
    },
    lucario: {
      id: 448,
      name: 'lucario',
      base_experience: 184,
      height: 12,
      weight: 540,
      is_default: true,
      order: 549,
      types: [
        { slot: 1, type: { name: 'fighting' } },
        { slot: 2, type: { name: 'steel' } }
      ],
      abilities: [
        { ability: { name: 'steadfast' }, is_hidden: false, slot: 1 },
        { ability: { name: 'inner-focus' }, is_hidden: false, slot: 2 },
        { ability: { name: 'justified' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 70, stat: { name: 'hp' } },
        { base_stat: 110, stat: { name: 'attack' } },
        { base_stat: 70, stat: { name: 'defense' } },
        { base_stat: 115, stat: { name: 'special-attack' } },
        { base_stat: 70, stat: { name: 'special-defense' } },
        { base_stat: 90, stat: { name: 'speed' } }
      ]
    },
    gardevoir: {
      id: 282,
      name: 'gardevoir',
      base_experience: 259,
      height: 16,
      weight: 484,
      is_default: true,
      order: 337,
      types: [
        { slot: 1, type: { name: 'psychic' } },
        { slot: 2, type: { name: 'fairy' } }
      ],
      abilities: [
        { ability: { name: 'synchronize' }, is_hidden: false, slot: 1 },
        { ability: { name: 'trace' }, is_hidden: false, slot: 2 },
        { ability: { name: 'telepathy' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 68, stat: { name: 'hp' } },
        { base_stat: 65, stat: { name: 'attack' } },
        { base_stat: 65, stat: { name: 'defense' } },
        { base_stat: 125, stat: { name: 'special-attack' } },
        { base_stat: 115, stat: { name: 'special-defense' } },
        { base_stat: 80, stat: { name: 'speed' } }
      ]
    },
    gyarados: {
      id: 130,
      name: 'gyarados',
      base_experience: 189,
      height: 65,
      weight: 2350,
      is_default: true,
      order: 201,
      types: [
        { slot: 1, type: { name: 'water' } },
        { slot: 2, type: { name: 'flying' } }
      ],
      abilities: [
        { ability: { name: 'intimidate' }, is_hidden: false, slot: 1 },
        { ability: { name: 'moxie' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 95, stat: { name: 'hp' } },
        { base_stat: 125, stat: { name: 'attack' } },
        { base_stat: 79, stat: { name: 'defense' } },
        { base_stat: 60, stat: { name: 'special-attack' } },
        { base_stat: 100, stat: { name: 'special-defense' } },
        { base_stat: 81, stat: { name: 'speed' } }
      ]
    },
    snorlax: {
      id: 143,
      name: 'snorlax',
      base_experience: 189,
      height: 21,
      weight: 4600,
      is_default: true,
      order: 235,
      types: [
        { slot: 1, type: { name: 'normal' } }
      ],
      abilities: [
        { ability: { name: 'immunity' }, is_hidden: false, slot: 1 },
        { ability: { name: 'thick-fat' }, is_hidden: false, slot: 2 },
        { ability: { name: 'gluttony' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 160, stat: { name: 'hp' } },
        { base_stat: 110, stat: { name: 'attack' } },
        { base_stat: 65, stat: { name: 'defense' } },
        { base_stat: 65, stat: { name: 'special-attack' } },
        { base_stat: 110, stat: { name: 'special-defense' } },
        { base_stat: 30, stat: { name: 'speed' } }
      ]
    },
    jolteon: {
      id: 135,
      name: 'jolteon',
      base_experience: 184,
      height: 8,
      weight: 245,
      is_default: true,
      order: 217,
      types: [
        { slot: 1, type: { name: 'electric' } }
      ],
      abilities: [
        { ability: { name: 'volt-absorb' }, is_hidden: false, slot: 1 },
        { ability: { name: 'quick-feet' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 65, stat: { name: 'hp' } },
        { base_stat: 65, stat: { name: 'attack' } },
        { base_stat: 60, stat: { name: 'defense' } },
        { base_stat: 110, stat: { name: 'special-attack' } },
        { base_stat: 95, stat: { name: 'special-defense' } },
        { base_stat: 130, stat: { name: 'speed' } }
      ]
    },
    flareon: {
      id: 136,
      name: 'flareon',
      base_experience: 184,
      height: 9,
      weight: 250,
      is_default: true,
      order: 218,
      types: [
        { slot: 1, type: { name: 'fire' } }
      ],
      abilities: [
        { ability: { name: 'flash-fire' }, is_hidden: false, slot: 1 },
        { ability: { name: 'guts' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 65, stat: { name: 'hp' } },
        { base_stat: 130, stat: { name: 'attack' } },
        { base_stat: 60, stat: { name: 'defense' } },
        { base_stat: 95, stat: { name: 'special-attack' } },
        { base_stat: 110, stat: { name: 'special-defense' } },
        { base_stat: 65, stat: { name: 'speed' } }
      ]
    },
    vaporeon: {
      id: 134,
      name: 'vaporeon',
      base_experience: 184,
      height: 10,
      weight: 290,
      is_default: true,
      order: 216,
      types: [
        { slot: 1, type: { name: 'water' } }
      ],
      abilities: [
        { ability: { name: 'water-absorb' }, is_hidden: false, slot: 1 },
        { ability: { name: 'hydration' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 130, stat: { name: 'hp' } },
        { base_stat: 65, stat: { name: 'attack' } },
        { base_stat: 60, stat: { name: 'defense' } },
        { base_stat: 110, stat: { name: 'special-attack' } },
        { base_stat: 95, stat: { name: 'special-defense' } },
        { base_stat: 65, stat: { name: 'speed' } }
      ]
    },
    espeon: {
      id: 196,
      name: 'espeon',
      base_experience: 184,
      height: 9,
      weight: 265,
      is_default: true,
      order: 219,
      types: [
        { slot: 1, type: { name: 'psychic' } }
      ],
      abilities: [
        { ability: { name: 'synchronize' }, is_hidden: false, slot: 1 },
        { ability: { name: 'magic-bounce' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 65, stat: { name: 'hp' } },
        { base_stat: 65, stat: { name: 'attack' } },
        { base_stat: 60, stat: { name: 'defense' } },
        { base_stat: 130, stat: { name: 'special-attack' } },
        { base_stat: 95, stat: { name: 'special-defense' } },
        { base_stat: 110, stat: { name: 'speed' } }
      ]
    },
    umbreon: {
      id: 197,
      name: 'umbreon',
      base_experience: 184,
      height: 10,
      weight: 270,
      is_default: true,
      order: 220,
      types: [
        { slot: 1, type: { name: 'dark' } }
      ],
      abilities: [
        { ability: { name: 'synchronize' }, is_hidden: false, slot: 1 },
        { ability: { name: 'inner-focus' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 95, stat: { name: 'hp' } },
        { base_stat: 65, stat: { name: 'attack' } },
        { base_stat: 110, stat: { name: 'defense' } },
        { base_stat: 60, stat: { name: 'special-attack' } },
        { base_stat: 130, stat: { name: 'special-defense' } },
        { base_stat: 65, stat: { name: 'speed' } }
      ]
    },
    leafeon: {
      id: 470,
      name: 'leafeon',
      base_experience: 184,
      height: 10,
      weight: 255,
      is_default: true,
      order: 571,
      types: [
        { slot: 1, type: { name: 'grass' } }
      ],
      abilities: [
        { ability: { name: 'leaf-guard' }, is_hidden: false, slot: 1 },
        { ability: { name: 'chlorophyll' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 65, stat: { name: 'hp' } },
        { base_stat: 110, stat: { name: 'attack' } },
        { base_stat: 130, stat: { name: 'defense' } },
        { base_stat: 60, stat: { name: 'special-attack' } },
        { base_stat: 65, stat: { name: 'special-defense' } },
        { base_stat: 95, stat: { name: 'speed' } }
      ]
    },
    glaceon: {
      id: 471,
      name: 'glaceon',
      base_experience: 184,
      height: 8,
      weight: 259,
      is_default: true,
      order: 572,
      types: [
        { slot: 1, type: { name: 'ice' } }
      ],
      abilities: [
        { ability: { name: 'snow-cloak' }, is_hidden: false, slot: 1 },
        { ability: { name: 'ice-body' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 65, stat: { name: 'hp' } },
        { base_stat: 60, stat: { name: 'attack' } },
        { base_stat: 110, stat: { name: 'defense' } },
        { base_stat: 130, stat: { name: 'special-attack' } },
        { base_stat: 95, stat: { name: 'special-defense' } },
        { base_stat: 65, stat: { name: 'speed' } }
      ]
    },
    sylveon: {
      id: 700,
      name: 'sylveon',
      base_experience: 184,
      height: 10,
      weight: 235,
      is_default: true,
      order: 801,
      types: [
        { slot: 1, type: { name: 'fairy' } }
      ],
      abilities: [
        { ability: { name: 'cute-charm' }, is_hidden: false, slot: 1 },
        { ability: { name: 'pixilate' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 95, stat: { name: 'hp' } },
        { base_stat: 65, stat: { name: 'attack' } },
        { base_stat: 65, stat: { name: 'defense' } },
        { base_stat: 110, stat: { name: 'special-attack' } },
        { base_stat: 130, stat: { name: 'special-defense' } },
        { base_stat: 60, stat: { name: 'speed' } }
      ]
    },
    arceus: {
      id: 493,
      name: 'arceus',
      base_experience: 360,
      height: 32,
      weight: 3200,
      is_default: true,
      order: 543,
      types: [
        { slot: 1, type: { name: 'normal' } }
      ],
      abilities: [
        { ability: { name: 'multitype' }, is_hidden: false, slot: 1 }
      ],
      stats: [
        { base_stat: 120, stat: { name: 'hp' } },
        { base_stat: 120, stat: { name: 'attack' } },
        { base_stat: 120, stat: { name: 'defense' } },
        { base_stat: 120, stat: { name: 'special-attack' } },
        { base_stat: 120, stat: { name: 'special-defense' } },
        { base_stat: 120, stat: { name: 'speed' } }
      ]
    },
    rayquaza: {
      id: 384,
      name: 'rayquaza',
      base_experience: 340,
      height: 70,
      weight: 2065,
      is_default: true,
      order: 434,
      types: [
        { slot: 1, type: { name: 'dragon' } },
        { slot: 2, type: { name: 'flying' } }
      ],
      abilities: [
        { ability: { name: 'air-lock' }, is_hidden: false, slot: 1 }
      ],
      stats: [
        { base_stat: 105, stat: { name: 'hp' } },
        { base_stat: 150, stat: { name: 'attack' } },
        { base_stat: 90, stat: { name: 'defense' } },
        { base_stat: 150, stat: { name: 'special-attack' } },
        { base_stat: 90, stat: { name: 'special-defense' } },
        { base_stat: 95, stat: { name: 'speed' } }
      ]
    },
    kyogre: {
      id: 382,
      name: 'kyogre',
      base_experience: 340,
      height: 45,
      weight: 3520,
      is_default: true,
      order: 432,
      types: [
        { slot: 1, type: { name: 'water' } }
      ],
      abilities: [
        { ability: { name: 'drizzle' }, is_hidden: false, slot: 1 }
      ],
      stats: [
        { base_stat: 100, stat: { name: 'hp' } },
        { base_stat: 100, stat: { name: 'attack' } },
        { base_stat: 90, stat: { name: 'defense' } },
        { base_stat: 150, stat: { name: 'special-attack' } },
        { base_stat: 140, stat: { name: 'special-defense' } },
        { base_stat: 90, stat: { name: 'speed' } }
      ]
    },
    groudon: {
      id: 383,
      name: 'groudon',
      base_experience: 340,
      height: 35,
      weight: 9500,
      is_default: true,
      order: 433,
      types: [
        { slot: 1, type: { name: 'ground' } }
      ],
      abilities: [
        { ability: { name: 'drought' }, is_hidden: false, slot: 1 }
      ],
      stats: [
        { base_stat: 100, stat: { name: 'hp' } },
        { base_stat: 150, stat: { name: 'attack' } },
        { base_stat: 140, stat: { name: 'defense' } },
        { base_stat: 100, stat: { name: 'special-attack' } },
        { base_stat: 90, stat: { name: 'special-defense' } },
        { base_stat: 90, stat: { name: 'speed' } }
      ]
    },
    dialga: {
      id: 483,
      name: 'dialga',
      base_experience: 340,
      height: 54,
      weight: 6830,
      is_default: true,
      order: 533,
      types: [
        { slot: 1, type: { name: 'steel' } },
        { slot: 2, type: { name: 'dragon' } }
      ],
      abilities: [
        { ability: { name: 'pressure' }, is_hidden: false, slot: 1 },
        { ability: { name: 'telepathy' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 100, stat: { name: 'hp' } },
        { base_stat: 120, stat: { name: 'attack' } },
        { base_stat: 120, stat: { name: 'defense' } },
        { base_stat: 150, stat: { name: 'special-attack' } },
        { base_stat: 100, stat: { name: 'special-defense' } },
        { base_stat: 90, stat: { name: 'speed' } }
      ]
    },
    palkia: {
      id: 484,
      name: 'palkia',
      base_experience: 340,
      height: 42,
      weight: 3360,
      is_default: true,
      order: 534,
      types: [
        { slot: 1, type: { name: 'water' } },
        { slot: 2, type: { name: 'dragon' } }
      ],
      abilities: [
        { ability: { name: 'pressure' }, is_hidden: false, slot: 1 },
        { ability: { name: 'telepathy' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 90, stat: { name: 'hp' } },
        { base_stat: 120, stat: { name: 'attack' } },
        { base_stat: 100, stat: { name: 'defense' } },
        { base_stat: 150, stat: { name: 'special-attack' } },
        { base_stat: 120, stat: { name: 'special-defense' } },
        { base_stat: 100, stat: { name: 'speed' } }
      ]
    },
    giratina: {
      id: 487,
      name: 'giratina',
      base_experience: 340,
      height: 45,
      weight: 7500,
      is_default: true,
      order: 537,
      types: [
        { slot: 1, type: { name: 'ghost' } },
        { slot: 2, type: { name: 'dragon' } }
      ],
      abilities: [
        { ability: { name: 'pressure' }, is_hidden: false, slot: 1 },
        { ability: { name: 'telepathy' }, is_hidden: true, slot: 3 }
      ],
      stats: [
        { base_stat: 150, stat: { name: 'hp' } },
        { base_stat: 100, stat: { name: 'attack' } },
        { base_stat: 120, stat: { name: 'defense' } },
        { base_stat: 100, stat: { name: 'special-attack' } },
        { base_stat: 120, stat: { name: 'special-defense' } },
        { base_stat: 90, stat: { name: 'speed' } }
      ]
    },
    darkrai: {
      id: 491,
      name: 'darkrai',
      base_experience: 270,
      height: 15,
      weight: 505,
      is_default: true,
      order: 541,
      types: [
        { slot: 1, type: { name: 'dark' } }
      ],
      abilities: [
        { ability: { name: 'bad-dreams' }, is_hidden: false, slot: 1 }
      ],
      stats: [
        { base_stat: 70, stat: { name: 'hp' } },
        { base_stat: 90, stat: { name: 'attack' } },
        { base_stat: 90, stat: { name: 'defense' } },
        { base_stat: 135, stat: { name: 'special-attack' } },
        { base_stat: 90, stat: { name: 'special-defense' } },
        { base_stat: 125, stat: { name: 'speed' } }
      ]
    }
  };
}