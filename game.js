const MAX_BATTLES = 24;

const classes = [
  {
    id: "warrior",
    name: "Warrior",
    glyph: "W",
    stat: { hp: 38, mp: 8, atk: 8, def: 4, speed: 8, focus: 1 },
    ability: {
      name: "Guarded Strike",
      cost: 0,
      trigger: "attack",
      text: "Every third attack deals bonus damage and grants armor for a turn.",
    },
  },
  {
    id: "mage",
    name: "Mage",
    glyph: "M",
    stat: { hp: 27, mp: 24, atk: 5, def: 1, speed: 9, focus: 5 },
    ability: {
      name: "Arcane Bolt",
      cost: 5,
      trigger: "spell",
      text: "Spends mana to blast the enemy before attacking.",
    },
  },
  {
    id: "ranger",
    name: "Ranger",
    glyph: "R",
    stat: { hp: 31, mp: 13, atk: 7, def: 2, speed: 13, focus: 3 },
    ability: {
      name: "Opening Volley",
      cost: 0,
      trigger: "start",
      text: "Begins each battle with a quick arrow and has a high dodge chance.",
    },
  },
  {
    id: "cleric",
    name: "Cleric",
    glyph: "C",
    stat: { hp: 34, mp: 20, atk: 5, def: 3, speed: 7, focus: 4 },
    ability: {
      name: "Renew",
      cost: 6,
      trigger: "heal",
      text: "Uses mana to heal when badly wounded.",
    },
  },
  {
    id: "rogue",
    name: "Rogue",
    glyph: "G",
    stat: { hp: 29, mp: 10, atk: 8, def: 1, speed: 15, focus: 2 },
    ability: {
      name: "Backstab",
      cost: 0,
      trigger: "crit",
      text: "Has a strong chance to land critical strikes.",
    },
  },
  {
    id: "paladin",
    name: "Paladin",
    glyph: "P",
    stat: { hp: 36, mp: 16, atk: 6, def: 4, speed: 6, focus: 3 },
    ability: {
      name: "Radiant Ward",
      cost: 5,
      trigger: "ward",
      text: "Blocks a heavy hit with mana and returns a flash of damage.",
    },
  },
];

const shopItems = [
  { id: "heal", name: "Healing Potion", cost: 7, text: "Restores 22 HP in battle.", kind: "heal", value: 22 },
  { id: "mana", name: "Mana Draught", cost: 5, text: "Restores 12 MP in battle.", kind: "mana", value: 12 },
  { id: "bomb", name: "Crackle Bomb", cost: 9, text: "Deals 14 damage in battle.", kind: "damage", value: 14 },
  { id: "ward", name: "Iron Charm", cost: 8, text: "Adds 3 defense for one battle.", kind: "buff", value: 3 },
  { id: "pepper", name: "Dragon Pepper", cost: 8, text: "Adds 4 attack for one battle.", kind: "power", value: 4 },
  { id: "sleep", name: "Moonseed Dust", cost: 10, text: "Makes the monster sleep through its next action.", kind: "sleep", value: 1 },
  { id: "smoke", name: "Blinksmoke Vial", cost: 11, text: "Greatly raises monster miss chance for 3 turns.", kind: "evasion", value: 3 },
  { id: "fireward", name: "Cinder Ward", cost: 2, text: "Negates one hit of fire damage.", kind: "elementWard", element: "fire" },
  { id: "iceward", name: "Frost Ward", cost: 2, text: "Negates one hit of ice damage.", kind: "elementWard", element: "ice" },
  { id: "stormward", name: "Storm Ward", cost: 2, text: "Negates one hit of storm damage.", kind: "elementWard", element: "storm" },
  { id: "poisonward", name: "Antitoxin Ward", cost: 2, text: "Negates one hit of poison damage.", kind: "elementWard", element: "poison" },
  { id: "shadowward", name: "Glimmer Ward", cost: 2, text: "Negates one hit of shadow damage.", kind: "elementWard", element: "shadow" },
];

const elements = {
  fire: { name: "Fire", adjective: "burning" },
  ice: { name: "Ice", adjective: "freezing" },
  storm: { name: "Storm", adjective: "crackling" },
  poison: { name: "Poison", adjective: "venomous" },
  shadow: { name: "Shadow", adjective: "withering" },
};

const elementalBattlePlan = {
  2: "fire",
  4: "ice",
  6: "poison",
  9: "storm",
  12: "fire",
  15: "shadow",
  18: "poison",
  21: "ice",
  24: "fire",
};

const monsterNames = [
  "Cave Skitter",
  "Ash Imp",
  "Mire Gnoll",
  "Bone Lantern",
  "Redcap Duelist",
  "Vault Beetle",
  "Gloom Acolyte",
  "Thornback",
  "Glass Wraith",
  "Oathbreaker",
  "Forge Hound",
  "Moon-Touched Troll",
  "Storm Harpy",
  "Crypt Marshal",
  "Blight Jester",
  "Rune Eater",
  "Ironbound Minotaur",
  "Dread Siren",
  "Hollow Knight",
  "Meteor Drake",
  "Elder Basilisk",
  "Grave Titan",
  "Crownless Lich",
];

const finalBoss = {
  name: "Aurelion, the Hoard Wyrm",
  glyph: "A",
  title: "Final Battle",
};

const heroNameParts = {
  first: [
    "Aldren",
    "Bryn",
    "Cassia",
    "Darian",
    "Elowen",
    "Finn",
    "Garrick",
    "Helia",
    "Isolde",
    "Jory",
    "Kael",
    "Liora",
    "Mira",
    "Niall",
    "Orla",
    "Perrin",
    "Rowan",
    "Seren",
    "Tamsin",
    "Varek",
    "Willa",
    "Yorick",
  ],
  lastPrefix: [
    "Ash",
    "Black",
    "Bright",
    "Dawn",
    "Duskwater",
    "Ember",
    "Frost",
    "Gold",
    "Grey",
    "Hawthorn",
    "Iron",
    "Moon",
    "Oak",
    "Raven",
    "Red",
    "Silver",
    "Stone",
    "Storm",
    "Thorn",
    "Vale",
  ],
  lastSuffix: [
    "brook",
    "fall",
    "field",
    "forge",
    "glen",
    "guard",
    "hollow",
    "keep",
    "mere",
    "shade",
    "song",
    "spire",
    "vale",
    "ward",
    "watch",
    "wick",
  ],
  titles: {
    warrior: ["the Stalwart", "Ironhand", "Shield-Born"],
    mage: ["of the Blue Star", "Spellwake", "the Emberwise"],
    ranger: ["Farstrider", "of Green Roads", "Hawk-Eyed"],
    cleric: ["Dawnkeeper", "the Gentle Flame", "Bellwarden"],
    rogue: ["Quickstep", "of the Velvet Knife", "Shadow-Grin"],
    paladin: ["Oathbound", "of the Sunward Gate", "Brightshield"],
  },
};

const upgrades = [
  { type: "Weapon", name: "Tempered Blade", text: "+3 attack.", apply: (p) => (p.atk += 3) },
  { type: "Armor", name: "Stitched Scale", text: "+3 defense and +6 max HP.", apply: (p) => { p.def += 3; p.maxHp += 6; p.hp += 6; } },
  { type: "Relic", name: "Amber Heart", text: "+12 max HP.", apply: (p) => { p.maxHp += 12; p.hp += 12; } },
  { type: "Focus", name: "Spellglass Ring", text: "+3 focus and +8 max MP.", apply: (p) => { p.focus += 3; p.maxMp += 8; p.mp += 8; } },
  { type: "Training", name: "Duelist Footwork", text: "+3 speed and +1 attack.", apply: (p) => { p.speed += 3; p.atk += 1; } },
  { type: "Ability", name: "Sharpened Instinct", text: "Critical hits become more common.", apply: (p) => (p.critBonus += 0.08) },
  { type: "Ability", name: "Battle Rhythm", text: "Recover 2 MP after each turn.", apply: (p) => (p.manaRegen += 2) },
  { type: "Kit", name: "Alchemist Pouch", text: "Gain a healing potion and a crackle bomb.", apply: (p) => { addItem(p, "heal"); addItem(p, "bomb"); } },
  { type: "Technique", name: "Executioner Mark", text: "Deal more damage to enemies below half health.", apply: (p) => (p.execute += 3) },
  { type: "Charm", name: "Lucky Tooth", text: "Gain +9 gold and a better dodge chance.", apply: (p) => { p.gold += 9; p.dodgeBonus += 0.05; } },
];

let state = {
  screen: "home",
  candidates: [],
  player: null,
  monster: null,
  battle: 0,
  turn: 0,
  log: [],
  history: [],
  pendingUpgrades: [],
  autoTimer: null,
  paused: false,
  resolving: false,
};

const app = document.getElementById("app");
let idCounter = 0;

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function sample(list, count) {
  const pool = [...list];
  const chosen = [];
  while (pool.length && chosen.length < count) {
    chosen.push(pool.splice(rand(0, pool.length - 1), 1)[0]);
  }
  return chosen;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function cloneClass(template) {
  const variance = () => rand(-1, 2);
  const p = {
    id: `hero-${Date.now()}-${idCounter++}`,
    classId: template.id,
    className: template.name,
    name: generateHeroName(template.id),
    glyph: template.glyph,
    ability: { ...template.ability },
    maxHp: template.stat.hp + rand(-2, 4),
    maxMp: template.stat.mp + rand(-1, 4),
    atk: template.stat.atk + variance(),
    def: Math.max(0, template.stat.def + rand(0, 2)),
    speed: template.stat.speed + rand(-1, 3),
    focus: template.stat.focus + rand(0, 2),
    gold: 22,
    inventory: [],
    critBonus: 0,
    dodgeBonus: 0,
    manaRegen: 0,
    execute: 0,
    attackCount: 0,
    wardUsed: false,
  };
  p.hp = p.maxHp;
  p.mp = p.maxMp;
  return p;
}

function generateHeroName(classId) {
  const first = pick(heroNameParts.first);
  const last = `${pick(heroNameParts.lastPrefix)}${pick(heroNameParts.lastSuffix)}`;
  const title = pick(heroNameParts.titles[classId] || ["the Bold"]);
  return Math.random() < 0.55 ? `${first} ${last}` : `${first} ${title}`;
}

function addItem(player, id) {
  const found = player.inventory.find((entry) => entry.id === id);
  if (found) found.qty += 1;
  else player.inventory.push({ id, qty: 1 });
}

function removeItem(player, id) {
  const found = player.inventory.find((entry) => entry.id === id);
  if (!found) return false;
  found.qty -= 1;
  player.inventory = player.inventory.filter((entry) => entry.qty > 0);
  return true;
}

function getItem(id) {
  return shopItems.find((item) => item.id === id);
}

function getItemCount(player, id) {
  return player.inventory.find((entry) => entry.id === id)?.qty || 0;
}

function getElementForBattle(level) {
  return elementalBattlePlan[level] || null;
}

function getElementWardId(element) {
  return `${element}ward`;
}

function startGame() {
  state = {
    ...state,
    screen: "choose",
    candidates: sample(classes, 3).map(cloneClass),
    player: null,
    monster: null,
    battle: 0,
    turn: 0,
    log: [],
    history: [],
    pendingUpgrades: [],
    paused: false,
    resolving: false,
  };
  stopAuto();
  render();
}

function chooseCharacter(id) {
  state.player = state.candidates.find((candidate) => candidate.id === id);
  addItem(state.player, "heal");
  state.screen = "shop";
  render();
}

function buyItem(id) {
  const item = getItem(id);
  if (!state.player || state.player.gold < item.cost) return;
  state.player.gold -= item.cost;
  addItem(state.player, id);
  render();
}

function nextBattle() {
  state.battle += 1;
  state.turn = 0;
  state.monster = createMonster(state.battle);
  state.player.attackCount = 0;
  state.player.wardUsed = false;
  state.paused = false;
  state.log = [`Battle ${state.battle}: ${state.player.name} faces ${state.monster.name}.`];
  state.screen = "battle";
  applyPreBattleItems();
  startBattleTriggers();
  render();
  startAuto();
}

function applyPreBattleItems() {
  const charm = state.player.inventory.find((entry) => entry.id === "ward");
  const pepper = state.player.inventory.find((entry) => entry.id === "pepper");
  state.player.tempDef = 0;
  state.player.tempAtk = 0;
  if (charm) {
    removeItem(state.player, "ward");
    state.player.tempDef = 3;
    state.log.unshift("The Iron Charm hardens into a temporary shield.");
  }
  if (pepper) {
    removeItem(state.player, "pepper");
    state.player.tempAtk = 4;
    state.log.unshift("Dragon Pepper sets every strike alight.");
  }
}

function startBattleTriggers() {
  if (state.player.classId === "ranger") {
    const damage = rand(4, 7) + Math.floor(state.player.speed / 4);
    state.monster.hp = Math.max(0, state.monster.hp - damage);
    state.log.unshift(`Opening Volley hits ${state.monster.name} for ${damage}.`);
  }
}

function createMonster(level) {
  const element = getElementForBattle(level);
  if (level === MAX_BATTLES) {
    return {
      name: finalBoss.name,
      glyph: finalBoss.glyph,
      maxHp: 108,
      hp: 108,
      maxMp: 28,
      mp: 28,
      atk: 16,
      def: 7,
      speed: 12,
      focus: 6,
      element,
      elementDamage: 6,
      boss: true,
    };
  }
  const growth = level - 1;
  const hp = 22 + Math.floor(growth * 3.6) + rand(0, 7);
  return {
    name: monsterNames[level - 1] || `${pick(["Dire", "Ancient", "Hungry"])} ${pick(["Wight", "Brute", "Serpent"])}`,
    glyph: String.fromCharCode(65 + ((level + rand(0, 12)) % 26)),
    maxHp: hp,
    hp,
    maxMp: 0,
    mp: 0,
    atk: 4 + Math.floor(growth * 0.52) + rand(0, 3),
    def: Math.floor(growth * 0.2) + rand(0, 2),
    speed: 5 + Math.floor(growth * 0.38) + rand(0, 5),
    focus: Math.floor(growth * 0.2),
    element,
    elementDamage: element ? 2 + Math.floor(growth * 0.18) + rand(0, 1) : 0,
    boss: level % 6 === 0,
  };
}

function startAuto() {
  stopAuto();
  if (state.paused) return;
  state.autoTimer = window.setInterval(resolveTurn, 850);
}

function stopAuto() {
  if (state.autoTimer) window.clearInterval(state.autoTimer);
  state.autoTimer = null;
}

function togglePause() {
  if (state.screen !== "battle") return;
  state.paused = !state.paused;
  if (state.paused) stopAuto();
  else startAuto();
  render();
}

function resolveTurn() {
  if (state.resolving || state.screen !== "battle" || state.paused) return;
  state.resolving = true;
  if (state.player.hp <= 0 || state.monster.hp <= 0) {
    endBattleIfNeeded();
    state.resolving = false;
    return;
  }
  state.turn += 1;
  const playerFirst = state.player.speed + rand(1, 8) >= state.monster.speed + rand(1, 8);
  const actors = playerFirst ? ["player", "monster"] : ["monster", "player"];
  for (const actor of actors) {
    if (state.player.hp <= 0 || state.monster.hp <= 0) break;
    actor === "player" ? playerAction() : monsterAction();
  }
  if (state.player.manaRegen > 0 && state.player.hp > 0) {
    state.player.mp = clamp(state.player.mp + state.player.manaRegen, 0, state.player.maxMp);
  }
  endBattleIfNeeded();
  state.resolving = false;
  render();
}

function playerAction() {
  const p = state.player;
  const m = state.monster;

  if (p.hp <= p.maxHp * 0.62 && !m.blindTurns && useBestItem("evasion")) return;
  if (p.hp <= p.maxHp * 0.58 && !m.sleepTurns && useBestItem("sleep")) return;
  if (p.hp <= p.maxHp * 0.38 && useBestItem("heal")) return;
  if (p.mp <= p.maxMp * 0.28 && useBestItem("mana")) return;
  if (m.hp <= 18 && useBestItem("bomb")) return;

  if (p.classId === "cleric" && p.hp <= p.maxHp * 0.45 && p.mp >= p.ability.cost) {
    p.mp -= p.ability.cost;
    const amount = rand(10, 15) + p.focus;
    p.hp = clamp(p.hp + amount, 0, p.maxHp);
    state.log.unshift(`Renew restores ${amount} HP.`);
    return;
  }

  if (p.classId === "mage" && p.mp >= p.ability.cost) {
    p.mp -= p.ability.cost;
    const damage = Math.max(2, rand(8, 12) + p.focus - Math.floor(m.def / 2));
    m.hp = Math.max(0, m.hp - damage);
    state.log.unshift(`Arcane Bolt burns ${m.name} for ${damage}.`);
    if (m.hp <= 0) return;
  }

  p.attackCount += 1;
  const attack = p.atk + (p.tempAtk || 0);
  let damage = Math.max(1, rand(attack - 2, attack + 3) - Math.floor(m.def * 0.65));
  const critChance = 0.08 + p.critBonus + (p.classId === "rogue" ? 0.18 : 0);
  if (Math.random() < critChance) {
    damage = Math.ceil(damage * 1.8);
    state.log.unshift(`${p.name} lands a critical hit for ${damage}.`);
  } else if (p.classId === "warrior" && p.attackCount % 3 === 0) {
    damage += 5 + Math.floor(p.def / 2);
    p.guard = 2;
    state.log.unshift(`Guarded Strike crashes in for ${damage}.`);
  } else {
    state.log.unshift(`${p.name} hits ${m.name} for ${damage}.`);
  }
  if (m.hp <= m.maxHp / 2) damage += p.execute;
  m.hp = Math.max(0, m.hp - damage);
}

function useBestItem(kind) {
  const entry = state.player.inventory.find((item) => getItem(item.id).kind === kind);
  if (!entry) return false;
  const item = getItem(entry.id);
  removeItem(state.player, entry.id);
  if (item.kind === "heal") {
    state.player.hp = clamp(state.player.hp + item.value, 0, state.player.maxHp);
    state.log.unshift(`${item.name} restores ${item.value} HP.`);
  }
  if (item.kind === "mana") {
    state.player.mp = clamp(state.player.mp + item.value, 0, state.player.maxMp);
    state.log.unshift(`${item.name} restores ${item.value} MP.`);
  }
  if (item.kind === "damage") {
    state.monster.hp = Math.max(0, state.monster.hp - item.value);
    state.log.unshift(`${item.name} bursts for ${item.value} damage.`);
  }
  if (item.kind === "sleep") {
    state.monster.sleepTurns = item.value;
    state.log.unshift(`${item.name} sends ${state.monster.name} swaying into sleep.`);
  }
  if (item.kind === "evasion") {
    state.monster.blindTurns = item.value;
    state.log.unshift(`${item.name} fills the arena with blinking smoke.`);
  }
  return true;
}

function monsterAction() {
  const p = state.player;
  const m = state.monster;
  if (m.sleepTurns > 0) {
    m.sleepTurns -= 1;
    state.log.unshift(`${m.name} loses its action to Moonseed sleep.`);
    return;
  }

  const smokeMiss = m.blindTurns > 0 ? 0.45 : 0;
  const dodgeChance = 0.04 + smokeMiss + p.dodgeBonus + (p.classId === "ranger" ? 0.08 : 0);
  if (Math.random() < dodgeChance) {
    if (m.blindTurns > 0) m.blindTurns -= 1;
    state.log.unshift(smokeMiss ? `${m.name} swings through the smoke.` : `${p.name} dodges ${m.name}.`);
    return;
  }
  if (m.blindTurns > 0) m.blindTurns -= 1;

  let incoming = rand(m.atk - 2, m.atk + 3);
  if (m.boss && state.turn % 4 === 0) {
    incoming += rand(5, 9);
    state.log.unshift(`${m.name} unleashes a brutal special attack.`);
  }

  if (p.classId === "paladin" && !p.wardUsed && p.mp >= p.ability.cost && incoming >= p.maxHp * 0.22) {
    p.mp -= p.ability.cost;
    p.wardUsed = true;
    incoming = Math.floor(incoming * 0.45);
    m.hp = Math.max(0, m.hp - (5 + p.focus));
    state.log.unshift("Radiant Ward absorbs the blow and flashes back.");
  }

  const defense = p.def + (p.tempDef || 0) + (p.guard || 0);
  const damage = Math.max(1, incoming - Math.floor(defense * 0.75));
  let elementalDamage = m.element ? m.elementDamage : 0;
  if (elementalDamage > 0) {
    const wardId = getElementWardId(m.element);
    const ward = state.player.inventory.find((entry) => entry.id === wardId);
    if (ward) {
      removeItem(state.player, wardId);
      state.log.unshift(`${getItem(wardId).name} negates ${elements[m.element].name.toLowerCase()} damage.`);
      elementalDamage = 0;
    }
  }
  p.hp = Math.max(0, p.hp - damage - elementalDamage);
  p.guard = 0;
  state.log.unshift(`${m.name} strikes for ${damage}.`);
  if (elementalDamage > 0) {
    state.log.unshift(`${m.name}'s ${elements[m.element].adjective} aura deals ${elementalDamage} ${m.element} damage.`);
  }
}

function endBattleIfNeeded() {
  if (state.monster.hp <= 0) {
    stopAuto();
    const reward = state.battle === MAX_BATTLES ? 0 : rand(9, 13) + Math.floor(state.battle * 0.9);
    if (reward) state.player.gold += reward;
    state.player.hp = clamp(state.player.hp + 8 + Math.floor(state.player.maxHp * 0.2), 1, state.player.maxHp);
    state.player.mp = clamp(state.player.mp + 5 + Math.floor(state.player.maxMp * 0.2), 0, state.player.maxMp);
    state.player.tempDef = 0;
    state.player.tempAtk = 0;
    state.history.push({
      battle: state.battle,
      enemy: state.monster.name,
      result: "Won",
      hp: state.player.hp,
    });
    if (state.battle >= MAX_BATTLES) {
      state.screen = "victory";
    } else if (state.battle % 2 === 0) {
      state.pendingUpgrades = sample(upgrades, 3);
      state.screen = "upgrade";
    } else {
      state.screen = "advance";
    }
  } else if (state.player.hp <= 0) {
    stopAuto();
    state.history.push({
      battle: state.battle,
      enemy: state.monster.name,
      result: "Lost",
      hp: 0,
    });
    state.screen = "gameover";
  }
}

function chooseUpgrade(index) {
  const upgrade = state.pendingUpgrades[index];
  if (!upgrade) return;
  upgrade.apply(state.player);
  state.pendingUpgrades = [];
  state.screen = "shop";
  render();
}

function render() {
  const screens = {
    home: renderHome,
    choose: renderChoose,
    shop: renderShop,
    advance: renderAdvance,
    battle: renderBattle,
    upgrade: renderUpgrade,
    gameover: renderGameOver,
    victory: renderVictory,
  };
  app.innerHTML = screens[state.screen]();
  bindEvents();
}

function bindEvents() {
  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      const value = button.dataset.value;
      if (action === "start") startGame();
      if (action === "choose") chooseCharacter(value);
      if (action === "buy") buyItem(value);
      if (action === "next") nextBattle();
      if (action === "pause") togglePause();
      if (action === "upgrade") chooseUpgrade(Number(value));
      if (action === "restart") startGame();
    });
  });
}

function renderHome() {
  return `
    <section class="screen">
      <div class="shell hero">
        <div class="hero-panel">
          <h1>Mini-Loot</h1>
          <p>Choose a fantasy hero, pack a few cheap tricks, and survive 24 automatic duels against an escalating monster ladder.</p>
          <button class="primary" data-action="start">Start New Run</button>
        </div>
        <div class="hero-art" role="img" aria-label="A campfire before mountain ruins"></div>
      </div>
    </section>
  `;
}

function renderChoose() {
  return `
    <section class="screen">
      <div class="shell">
        <div class="topbar">
          <div class="brand">
            <h1>Choose a Hero</h1>
            <p>Three adventurers answer the notice. One gets the purse.</p>
          </div>
        </div>
        <div class="grid three">
          ${state.candidates.map(renderCharacterCard).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderCharacterCard(player) {
  return `
    <article class="card">
      <div class="class-row">
        <div class="class-icon">${player.glyph}</div>
        <div>
          <h3>${player.name}</h3>
          <p class="trait">${player.className} - ${player.ability.name}</p>
        </div>
      </div>
      <div class="stat-grid">
        ${stat("HP", `${player.maxHp}`)}
        ${stat("MP", `${player.maxMp}`)}
        ${stat("ATK", `${player.atk}`)}
        ${stat("DEF", `${player.def}`)}
        ${stat("SPD", `${player.speed}`)}
      </div>
      <p class="trait">${player.ability.text}</p>
      <button class="primary" data-action="choose" data-value="${player.id}">Choose ${player.name}</button>
    </article>
  `;
}

function renderShop() {
  const battleLabel = state.battle === 0 ? "Before Battle 1" : `After Battle ${state.battle}`;
  return `
    <section class="screen">
      <div class="shell grid two">
        <div>
          <div class="shop-head">
            <div class="brand">
              <h2>Market Table</h2>
              <p>${battleLabel}</p>
            </div>
            <button class="primary" data-action="next">${state.battle === 0 ? "Enter Battle 1" : "Continue"}</button>
          </div>
          ${renderRumorPanel()}
          ${renderPlayerSummary()}
        </div>
        <aside class="shop">
          <h3>Supplies</h3>
          <p class="fine">Gold: ${state.player.gold}</p>
          <div class="shop-list">
            ${shopItems.map(renderShopItem).join("")}
          </div>
        </aside>
      </div>
    </section>
  `;
}

function renderRumorPanel() {
  return `
    <section class="card rumor-panel">
      <h3>Road Rumors</h3>
      <p>${renderElementRumor()}</p>
    </section>
  `;
}

function renderElementRumor() {
  const rumors = [state.battle + 1, state.battle + 2]
    .filter((battle) => battle <= MAX_BATTLES)
    .map((battle) => {
      const element = getElementForBattle(battle);
      return `Battle ${battle}: ${element ? elements[element].name : "none"}`;
    });
  return rumors.length ? `Rumors: ${rumors.join(", ")}.` : "Rumors: the road ahead is quiet.";
}

function renderAdvance() {
  const last = state.history[state.history.length - 1];
  return `
    <section class="screen result">
      <div class="result-panel">
        <div class="result-head">
          <h1>Battle Won</h1>
          <button class="primary" data-action="next">Battle ${state.battle + 1}</button>
        </div>
        <p>${state.player.name} defeated ${last.enemy}. No merchant wagon appears on this stretch of road.</p>
        <div class="tag-row">
          ${stat("Gold", state.player.gold)}
          ${stat("HP", `${state.player.hp}/${state.player.maxHp}`)}
          ${stat("MP", `${state.player.mp}/${state.player.maxMp}`)}
        </div>
      </div>
    </section>
  `;
}

function renderShopItem(item) {
  return `
    <div class="item-row">
      <div>
        <strong>${item.name}</strong><br />
        <span>${item.text}</span>
      </div>
      <button data-action="buy" data-value="${item.id}" ${state.player.gold < item.cost ? "disabled" : ""}>${item.cost}g</button>
    </div>
  `;
}

function renderPlayerSummary() {
  const p = state.player;
  return `
    <article class="card">
      <div class="class-row">
        <div class="class-icon">${p.glyph}</div>
        <div>
          <h3>${p.name}</h3>
          <p class="trait">${p.className} - ${p.ability.name}</p>
        </div>
      </div>
      <div class="stat-grid">
        ${stat("HP", `${p.hp}/${p.maxHp}`)}
        ${stat("MP", `${p.mp}/${p.maxMp}`)}
        ${stat("ATK", tempStat(p.atk, p.tempAtk))}
        ${stat("DEF", tempStat(p.def, p.tempDef))}
        ${stat("SPD", p.speed)}
        ${stat("FOC", p.focus)}
      </div>
      <div class="inventory-list">
        ${p.inventory.length ? p.inventory.map(renderInventoryItem).join("") : `<p class="trait">No items packed.</p>`}
      </div>
    </article>
  `;
}

function renderInventoryItem(entry) {
  const item = getItem(entry.id);
  return `
    <div class="inventory-row">
      <strong>${item.name}</strong>
      <span>x${entry.qty}</span>
    </div>
  `;
}

function renderBattle() {
  return `
    <section class="screen">
      <div class="shell">
        <div class="battle-head">
          <div class="brand">
            <h2>Battle ${state.battle} / ${MAX_BATTLES}</h2>
            <p>${state.monster.boss ? "A dangerous foe blocks the road." : "The duel resolves automatically."}</p>
          </div>
          <div class="battle-actions">
            <button data-action="pause">${state.paused ? "Resume" : "Pause"}</button>
          </div>
        </div>
        <div class="battlefield">
          ${renderFighter(state.player, "player")}
          ${renderFighter(state.monster, "monster")}
        </div>
        <section class="log">
          <ol>${state.log.slice(0, 18).map((line) => `<li>${line}</li>`).join("")}</ol>
        </section>
      </div>
    </section>
  `;
}

function renderFighter(unit, side) {
  return `
    <article class="fighter ${side === "monster" ? "monster" : ""}">
      <div class="fighter-portrait">${sprite(unit.glyph, side, unit.boss)}</div>
      <div class="fighter-body">
        <h3>${unit.name}</h3>
        ${unit.className ? `<p class="trait">${unit.className}</p>` : ""}
        <div class="bars">
          ${bar("HP", unit.hp, unit.maxHp, "hp")}
          ${unit.maxMp ? bar("MP", unit.mp, unit.maxMp, "mp") : ""}
        </div>
        <div class="tag-row">
          ${stat("ATK", tempStat(unit.atk, unit.tempAtk))}
          ${stat("DEF", tempStat(unit.def, unit.tempDef))}
          ${stat("SPD", unit.speed)}
          ${stat("FOC", unit.focus || 0)}
          ${unit.element ? stat("ELEM", `${elements[unit.element].name} +${unit.elementDamage}`) : ""}
        </div>
        ${side === "player" ? renderWardCounts(unit) : ""}
      </div>
    </article>
  `;
}

function renderWardCounts(player) {
  return `
    <div class="tag-row" aria-label="Elemental wards">
      ${Object.keys(elements).map((element) => stat(elements[element].name, getItemCount(player, getElementWardId(element)))).join("")}
    </div>
  `;
}

function renderUpgrade() {
  return `
    <section class="screen">
      <div class="shell">
        <div class="topbar">
          <div class="brand">
            <h1>Choose an Upgrade</h1>
            <p>Battle ${state.battle} cleared. Pick one reward, then restock.</p>
          </div>
        </div>
        <div class="grid three">
          ${state.pendingUpgrades.map((upgrade, index) => `
            <article class="upgrade-card">
              <span class="type">${upgrade.type}</span>
              <h3>${upgrade.name}</h3>
              <p class="trait">${upgrade.text}</p>
              <button class="primary" data-action="upgrade" data-value="${index}">Take Upgrade</button>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderGameOver() {
  return renderResult("Run Ended", `${state.player.name} fell in battle ${state.battle} against ${state.monster.name}.`, "Try Again");
}

function renderVictory() {
  return renderResult("Victory", `${state.player.name} completed all 24 battles and claimed the final hoard.`, "New Run");
}

function renderResult(title, copy, button) {
  return `
    <section class="screen result">
      <div class="result-panel">
        <div class="result-head">
          <h1>${title}</h1>
          <button class="primary" data-action="restart">${button}</button>
        </div>
        <p>${copy}</p>
        <section class="history">
          <h3>Battle Log</h3>
          <ul class="history-list">
            ${state.history.map((entry) => `<li>Battle ${entry.battle}: ${entry.enemy} - ${entry.result} with ${entry.hp} HP remaining</li>`).join("")}
          </ul>
        </section>
      </div>
    </section>
  `;
}

function stat(label, value) {
  return `<span class="stat"><strong>${label}</strong> ${value}</span>`;
}

function tempStat(base, bonus) {
  return bonus ? `${base}+${bonus}` : base;
}

function bar(label, value, max, cls) {
  const pct = max ? clamp((value / max) * 100, 0, 100) : 0;
  return `
    <div class="bar">
      <div class="bar-label"><span>${label}</span><span>${value}/${max}</span></div>
      <div class="bar-track"><div class="bar-fill ${cls}" style="width:${pct}%"></div></div>
    </div>
  `;
}

function sprite(glyph, side, boss) {
  const body = side === "monster" ? "#8f584a" : "#527c80";
  const accent = boss ? "#e5b958" : side === "monster" ? "#a7b26d" : "#e8d388";
  return `
    <svg class="sprite" viewBox="0 0 240 240" role="img" aria-label="${side} figure">
      <path d="M120 18 182 56l28 78-38 72H68l-38-72 28-78Z" fill="${body}" stroke="#eee0b0" stroke-width="5" />
      <path d="M72 114c18-32 78-32 96 0v62H72Z" fill="#1f2727" opacity=".45" />
      <circle cx="88" cy="98" r="9" fill="${accent}" />
      <circle cx="152" cy="98" r="9" fill="${accent}" />
      <path d="M86 148c20 15 48 15 68 0" fill="none" stroke="${accent}" stroke-width="8" stroke-linecap="round" />
      <text x="120" y="216" text-anchor="middle" font-family="Georgia, serif" font-size="54" font-weight="800" fill="#f4f0df">${glyph}</text>
    </svg>
  `;
}

render();
