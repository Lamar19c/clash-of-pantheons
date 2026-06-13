import type { GodDefinition } from '../types';

export const ALL_GODS: GodDefinition[] = [
  // ── Neutral Gods ──
  {
    id: 'ares', name: { en: 'Ares', zh: '阿瑞斯' }, preferredType: 'attack', favorThreshold: 6,
    ultimateName: { en: "War God's Frenzy", zh: '战神之怒' },
    ultimateDescription: { en: 'Deal 30 damage to all enemies.', zh: '对所有敌人造成30点伤害。' },
    ultimateEffect: { type: 'damage_all', value: 30 }, hero: 'neutral',
  },
  {
    id: 'athena', name: { en: 'Athena', zh: '雅典娜' }, preferredType: 'skill', favorThreshold: 5,
    ultimateName: { en: 'Divine Strategy', zh: '神圣策略' },
    ultimateDescription: { en: 'Gain 25 Block. Draw cards until your hand is full.', zh: '获得25点格挡，抽牌至手牌上限。' },
    ultimateEffect: { type: 'block_draw', value: 25 }, hero: 'neutral',
  },
  {
    id: 'apollo', name: { en: 'Apollo', zh: '阿波罗' }, preferredType: 'power', favorThreshold: 7,
    ultimateName: { en: 'Solar Flare', zh: '太阳耀斑' },
    ultimateDescription: { en: 'Double all damage this turn.', zh: '本回合所有伤害翻倍。' },
    ultimateEffect: { type: 'double_damage' }, hero: 'neutral',
  },
  {
    id: 'thor', name: { en: 'Thor', zh: '索尔' }, preferredType: 'attack', favorThreshold: 6,
    ultimateName: { en: "Mjolnir's Wrath", zh: '雷神之锤' },
    ultimateDescription: { en: 'Deal 25 damage to all enemies. Apply 2 Vulnerable.', zh: '对所有敌人造成25点伤害，施加2层易伤。' },
    ultimateEffect: { type: 'damage_all', value: 25 }, hero: 'neutral',
  },
  {
    id: 'odin', name: { en: 'Odin', zh: '奥丁' }, preferredType: 'skill', favorThreshold: 5,
    ultimateName: { en: "Allfather's Wisdom", zh: '众神之父的智慧' },
    ultimateDescription: { en: 'Gain 3 Strength and 3 Dexterity this combat.', zh: '本场战斗获得3点力量和3点敏捷。' },
    ultimateEffect: { type: 'strength_buff', value: 3 }, hero: 'neutral',
  },
  {
    id: 'freyja', name: { en: 'Freyja', zh: '芙蕾雅' }, preferredType: 'power', favorThreshold: 7,
    ultimateName: { en: "Freyja's Blessing", zh: '芙蕾雅的祝福' },
    ultimateDescription: { en: 'Heal 20 HP. Gain 10 Block.', zh: '回复20点生命，获得10点格挡。' },
    ultimateEffect: { type: 'heal', value: 20 }, hero: 'neutral',
  },
  // ── Zeus-specific Gods ──
  {
    id: 'nezha', name: { en: 'Nezha', zh: '哪吒' }, preferredType: 'attack', favorThreshold: 6,
    ultimateName: { en: 'Fire-Tipped Spear', zh: '火尖枪' },
    ultimateDescription: { en: 'Deal 20 damage to all enemies. Apply 2 Weak.', zh: '对所有敌人造成20点伤害，施加2层虚弱。' },
    ultimateEffect: { type: 'damage_all', value: 20 }, hero: 'zeus',
  },
  {
    id: 'guanyin', name: { en: 'Guanyin', zh: '观音' }, preferredType: 'skill', favorThreshold: 5,
    ultimateName: { en: 'Compassionate Mercy', zh: '慈悲为怀' },
    ultimateDescription: { en: 'Heal 30 HP. Gain 15 Block.', zh: '回复30点生命，获得15点格挡。' },
    ultimateEffect: { type: 'heal', value: 30 }, hero: 'zeus',
  },
  // ── Wukong-specific Gods ──
  {
    id: 'longwang', name: { en: 'Dragon King', zh: '龙王' }, preferredType: 'power', favorThreshold: 5,
    ultimateName: { en: "Dragon King's Flood", zh: '龙王之洪' },
    ultimateDescription: { en: 'Apply 3 Weak and 3 Vulnerable to all enemies.', zh: '对所有敌人施加3层虚弱和3层易伤。' },
    ultimateEffect: { type: 'debuff_all', statusToApply: 'weak', statusAmount: 3 }, hero: 'wukong',
  },
];
