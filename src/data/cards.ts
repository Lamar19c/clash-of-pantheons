import type { CardDefinition } from '../types';

export const ALL_CARDS: CardDefinition[] = [
  // ── Starter Cards (Zeus) ──
  {
    id: 'strike_zeus', name: { en: 'Strike', zh: '打击' }, type: 'attack', cost: 1, damage: 6,
    description: { en: 'Deal 6 damage.', zh: '造成6点伤害。' }, rarity: 'common', hero: 'zeus',
    upgrade: { damage: 9 }, flavor: { en: 'A basic strike.', zh: '一记基础打击。' },
  },
  {
    id: 'defend_zeus', name: { en: 'Defend', zh: '防御' }, type: 'skill', cost: 1, block: 5,
    description: { en: 'Gain 5 Block.', zh: '获得5点格挡。' }, rarity: 'common', hero: 'zeus',
    upgrade: { block: 8 }, flavor: { en: 'A basic block.', zh: '基础防御。' },
  },
  {
    id: 'lightning_bolt', name: { en: 'Lightning Bolt', zh: '闪电箭' }, type: 'attack', cost: 1, damage: 8, block: 2,
    description: { en: 'Deal 8 damage. Gain 2 Block.', zh: '造成8点伤害，获得2点格挡。' }, rarity: 'common', hero: 'zeus',
    upgrade: { damage: 11, block: 3 }, flavor: { en: 'The sky obeys Zeus.', zh: '天空俯首于宙斯。' },
  },
  {
    id: 'thunder_clap', name: { en: 'Thunder Clap', zh: '雷鸣掌' }, type: 'attack', cost: 2, damage: 14,
    description: { en: 'Deal 14 damage.', zh: '造成14点伤害。' }, rarity: 'common', hero: 'zeus',
    upgrade: { damage: 18 }, flavor: { en: 'A thunderous blow.', zh: '雷霆一击。' },
  },
  {
    id: 'aegis', name: { en: 'Aegis', zh: '神盾' }, type: 'skill', cost: 1, block: 8,
    description: { en: 'Gain 8 Block.', zh: '获得8点格挡。' }, rarity: 'common', hero: 'zeus',
    upgrade: { block: 11 }, flavor: { en: 'The divine shield.', zh: '神之盾牌。' },
  },
  {
    id: 'divine_presence', name: { en: 'Divine Presence', zh: '神威' }, type: 'power', cost: 1,
    description: { en: 'At the start of each turn, gain 2 Strength.', zh: '每回合开始时，获得2点力量。' },
    rarity: 'uncommon', hero: 'zeus', upgrade: { cost: 0 }, flavor: { en: 'Gods demand respect.', zh: '神明令人敬畏。' },
  },
  {
    id: 'storm_fury', name: { en: 'Storm Fury', zh: '风暴之怒' }, type: 'attack', cost: 2, damage: 10,
    description: { en: 'Deal 10 damage to ALL enemies.', zh: '对所有敌人造成10点伤害。' },
    rarity: 'uncommon', hero: 'zeus', upgrade: { damage: 14 }, flavor: { en: 'The storm consumes all.', zh: '风暴吞噬一切。' },
  },
  {
    id: 'olympian_will', name: { en: 'Olympian Will', zh: '奥林匹斯意志' }, type: 'skill', cost: 1, block: 10,
    description: { en: 'Gain 10 Block. Apply 1 Weak to an enemy.', zh: '获得10点格挡。对一名敌人施加1层虚弱。' },
    rarity: 'uncommon', hero: 'zeus', upgrade: { block: 13 }, flavor: { en: 'The will of Olympus.', zh: '奥林匹斯的意志。' },
  },
  {
    id: 'sky_dominion', name: { en: 'Sky Dominion', zh: '天空主宰' }, type: 'power', cost: 2,
    description: { en: 'Whenever you play an Attack, gain 2 Block.', zh: '每打出一张攻击牌，获得2点格挡。' },
    rarity: 'rare', hero: 'zeus', upgrade: { cost: 1 }, flavor: { en: 'The sky is his domain.', zh: '天空是他的领域。' },
  },

  // ── Starter Cards (Wukong) ──
  {
    id: 'strike_wukong', name: { en: 'Strike', zh: '打击' }, type: 'attack', cost: 1, damage: 6,
    description: { en: 'Deal 6 damage.', zh: '造成6点伤害。' }, rarity: 'common', hero: 'wukong',
    upgrade: { damage: 9 }, flavor: { en: 'The staff strikes true.', zh: '金箍棒精准一击。' },
  },
  {
    id: 'defend_wukong', name: { en: 'Defend', zh: '防御' }, type: 'skill', cost: 1, block: 5,
    description: { en: 'Gain 5 Block.', zh: '获得5点格挡。' }, rarity: 'common', hero: 'wukong',
    upgrade: { block: 8 }, flavor: { en: 'Iron skin.', zh: '铜皮铁骨。' },
  },
  {
    id: 'staff_spin', name: { en: 'Staff Spin', zh: '金箍棒舞' }, type: 'attack', cost: 1, damage: 4, block: 4,
    description: { en: 'Deal 4 damage. Gain 4 Block.', zh: '造成4点伤害，获得4点格挡。' },
    rarity: 'common', hero: 'wukong', upgrade: { damage: 6, block: 6 },
    flavor: { en: 'The staff dances.', zh: '金箍棒起舞。' },
  },
  {
    id: 'cloud_somersault', name: { en: 'Cloud Somersault', zh: '筋斗云' }, type: 'skill', cost: 1, draw: 2, block: 3,
    description: { en: 'Draw 2 cards. Gain 3 Block.', zh: '抽2张牌，获得3点格挡。' },
    rarity: 'common', hero: 'wukong', upgrade: { draw: 3, block: 4 },
    flavor: { en: 'Ten thousand miles in a single leap.', zh: '一个筋斗十万八千里。' },
  },
  {
    id: 'trickster_stance', name: { en: 'Trickster Stance', zh: '猴王架势' }, type: 'power', cost: 1,
    description: { en: 'At the start of each turn, draw 1 additional card.', zh: '每回合开始时，额外抽1张牌。' },
    rarity: 'uncommon', hero: 'wukong', upgrade: { cost: 0 },
    flavor: { en: 'Expect the unexpected.', zh: '神出鬼没。' },
  },
  {
    id: 'shadow_strike', name: { en: 'Shadow Strike', zh: '分身一击' }, type: 'attack', cost: 1, damage: 7,
    description: { en: 'Deal 7 damage. Next turn, gain 1 Energy.', zh: '造成7点伤害。下回合获得1点能量。' },
    rarity: 'uncommon', hero: 'wukong', upgrade: { damage: 10 },
    flavor: { en: 'A strike from everywhere.', zh: '无处不在的一击。' },
  },
  {
    id: 'immortal_peach', name: { en: 'Immortal Peach', zh: '仙桃' }, type: 'skill', cost: 1,
    description: { en: 'Heal 8 HP. Gain 5 Block.', zh: '回复8点生命。获得5点格挡。' },
    rarity: 'uncommon', hero: 'wukong', upgrade: { block: 7 },
    flavor: { en: 'Stolen from the celestial garden.', zh: '从蟠桃园偷来的。' },
  },
  {
    id: 'seventy_two_transforms', name: { en: '72 Transformations', zh: '七十二变' }, type: 'power', cost: 2,
    description: { en: 'At the start of each turn, gain 1 Strength and 1 Dexterity.', zh: '每回合开始时，获得1点力量和1点敏捷。' },
    rarity: 'rare', hero: 'wukong', upgrade: { cost: 1 },
    flavor: { en: 'Master of countless forms.', zh: '变化万千。' },
  },

  // ── Neutral Cards ──
  {
    id: 'ambrosia_drop', name: { en: 'Ambrosia Drop', zh: '神露滴' }, type: 'skill', cost: 1, block: 6,
    description: { en: 'Gain 6 Block. Heal 3 HP.', zh: '获得6点格挡，回复3点生命。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { block: 9 },
    flavor: { en: 'Food of the gods.', zh: '众神之食。' },
  },
  {
    id: 'fury', name: { en: 'Fury', zh: '狂怒' }, type: 'attack', cost: 2, damage: 12,
    description: { en: 'Deal 12 damage. Apply 1 Vulnerable.', zh: '造成12点伤害，施加1层易伤。' },
    rarity: 'common', hero: 'neutral', upgrade: { damage: 16 },
    flavor: { en: 'Unleash the rage within.', zh: '释放内心的愤怒。' },
  },
  {
    id: 'divine_inspiration', name: { en: 'Divine Inspiration', zh: '神启' }, type: 'skill', cost: 0, draw: 1,
    description: { en: 'Draw 1 card. Gain 2 Block.', zh: '抽1张牌。获得2点格挡。' },
    rarity: 'common', hero: 'neutral', upgrade: { draw: 2, block: 3 },
    flavor: { en: 'The gods whisper.', zh: '神明低语。' },
  },
  {
    id: 'smite', name: { en: 'Smite', zh: '天罚' }, type: 'attack', cost: 3, damage: 24,
    description: { en: 'Deal 24 damage.', zh: '造成24点伤害。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { damage: 30 },
    flavor: { en: 'Judgment from above.', zh: '来自上天的审判。' },
  },
  {
    id: 'meditation', name: { en: 'Meditation', zh: '冥想' }, type: 'skill', cost: 1,
    description: { en: 'Gain 5 Block. Next turn, gain 1 Energy.', zh: '获得5点格挡。下回合获得1点能量。' },
    rarity: 'common', hero: 'neutral', upgrade: { block: 8 },
    flavor: { en: 'Inner peace.', zh: '内心平静。' },
  },
  {
    id: 'curse_of_hubris', name: { en: 'Curse of Hubris', zh: '傲慢诅咒' }, type: 'curse', cost: 0,
    description: { en: 'Unplayable. At end of turn, lose 2 HP.', zh: '无法打出。回合结束时失去2点生命。' },
    rarity: 'common', hero: 'neutral', upgrade: {},
    flavor: { en: 'Pride comes before the fall.', zh: '骄兵必败。' },
  },
];
