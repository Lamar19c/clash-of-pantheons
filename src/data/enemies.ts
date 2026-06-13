import type { EnemyDefinition } from '../types';

export const ALL_ENEMIES: EnemyDefinition[] = [
  // ── Act 1: Olympus ──
  { id: 'harpy', name: { en: 'Harpy', zh: '鹰身女妖' }, hp: 30, maxHp: 30, block: 0,
    patterns: [
      { minTurn: 1, weight: 40, intent: { type: 'attack', value: 8, description: 'Deal 8 damage' } },
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 5, description: 'Deal 5 damage' } },
      { minTurn: 2, weight: 30, intent: { type: 'block', value: 8, description: 'Gain 8 Block' } },
    ], isBoss: false, isElite: false, act: 1 },
  { id: 'satyr', name: { en: 'Satyr', zh: '萨堤尔' }, hp: 45, maxHp: 45, block: 0,
    patterns: [
      { minTurn: 1, weight: 50, intent: { type: 'attack', value: 10, description: 'Deal 10 damage' } },
      { minTurn: 2, weight: 30, intent: { type: 'buff', value: 2, description: 'Gain 2 Strength' } },
      { minTurn: 3, weight: 20, intent: { type: 'attack', value: 12, description: 'Deal 12 damage' } },
    ], isBoss: false, isElite: false, act: 1 },
  { id: 'minotaur_elite', name: { en: 'Minotaur', zh: '米诺陶洛斯' }, hp: 80, maxHp: 80, block: 0,
    patterns: [
      { minTurn: 1, weight: 40, intent: { type: 'attack', value: 15, description: 'Deal 15 damage' } },
      { minTurn: 1, weight: 30, intent: { type: 'block', value: 15, description: 'Gain 15 Block' } },
      { minTurn: 2, weight: 30, intent: { type: 'buff', value: 3, description: 'Gain 3 Strength' } },
    ], isBoss: false, isElite: true, act: 1 },
  { id: 'hydra_boss', name: { en: 'Hydra', zh: '九头蛇' }, hp: 120, maxHp: 120, block: 0,
    patterns: [
      { minTurn: 1, weight: 40, intent: { type: 'attack', value: 18, description: 'Deal 18 damage' } },
      { minTurn: 2, weight: 30, intent: { type: 'buff', value: 3, description: 'Gain 3 Strength' } },
      { minTurn: 3, weight: 30, intent: { type: 'attack', value: 12, description: 'Deal 12 damage x2' } },
    ], isBoss: true, isElite: false, act: 1 },

  // ── Act 2: Yggdrasil ──
  { id: 'draugr', name: { en: 'Draugr', zh: '尸鬼' }, hp: 50, maxHp: 50, block: 0,
    patterns: [
      { minTurn: 1, weight: 45, intent: { type: 'attack', value: 12, description: 'Deal 12 damage' } },
      { minTurn: 1, weight: 25, intent: { type: 'debuff', value: 2, description: 'Apply 2 Weak' } },
      { minTurn: 2, weight: 30, intent: { type: 'block', value: 10, description: 'Gain 10 Block' } },
    ], isBoss: false, isElite: false, act: 2 },
  { id: 'frost_giant', name: { en: 'Frost Giant', zh: '冰霜巨人' }, hp: 65, maxHp: 65, block: 0,
    patterns: [
      { minTurn: 1, weight: 35, intent: { type: 'attack', value: 18, description: 'Deal 18 damage' } },
      { minTurn: 2, weight: 35, intent: { type: 'block', value: 12, description: 'Gain 12 Block' } },
      { minTurn: 3, weight: 30, intent: { type: 'attack', value: 14, description: 'Deal 14 damage' } },
    ], isBoss: false, isElite: false, act: 2 },
  { id: 'fenrir_elite', name: { en: 'Fenrir', zh: '芬里尔' }, hp: 90, maxHp: 90, block: 0,
    patterns: [
      { minTurn: 1, weight: 35, intent: { type: 'attack', value: 22, description: 'Deal 22 damage' } },
      { minTurn: 2, weight: 35, intent: { type: 'debuff', value: 2, description: 'Apply 2 Vulnerable' } },
      { minTurn: 3, weight: 30, intent: { type: 'attack', value: 16, description: 'Deal 16 damage' } },
    ], isBoss: false, isElite: true, act: 2 },
  { id: 'jormungandr_boss', name: { en: 'Jörmungandr', zh: '耶梦加得' }, hp: 150, maxHp: 150, block: 0,
    patterns: [
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 22, description: 'Deal 22 damage' } },
      { minTurn: 1, weight: 30, intent: { type: 'debuff', value: 3, description: 'Apply 3 Poison' } },
      { minTurn: 3, weight: 40, intent: { type: 'attack', value: 28, description: 'Devour: Deal 28 damage' } },
    ], isBoss: true, isElite: false, act: 2 },

  // ── Act 3: Celestial Court ──
  { id: 'yaoguai', name: { en: 'Yaoguai', zh: '妖怪' }, hp: 60, maxHp: 60, block: 0,
    patterns: [
      { minTurn: 1, weight: 40, intent: { type: 'attack', value: 14, description: 'Deal 14 damage' } },
      { minTurn: 1, weight: 30, intent: { type: 'debuff', value: 1, description: 'Apply 1 Vulnerable' } },
      { minTurn: 2, weight: 30, intent: { type: 'buff', value: 2, description: 'Gain 2 Strength' } },
    ], isBoss: false, isElite: false, act: 3 },
  { id: 'celestial_guardian', name: { en: 'Celestial Guardian', zh: '天兵天将' }, hp: 75, maxHp: 75, block: 0,
    patterns: [
      { minTurn: 1, weight: 35, intent: { type: 'attack', value: 18, description: 'Deal 18 damage' } },
      { minTurn: 2, weight: 35, intent: { type: 'block', value: 15, description: 'Gain 15 Block' } },
      { minTurn: 3, weight: 30, intent: { type: 'buff', value: 4, description: 'Gain 4 Strength' } },
    ], isBoss: false, isElite: false, act: 3 },
  { id: 'erlang_elite', name: { en: 'Erlang Shen', zh: '二郎神' }, hp: 100, maxHp: 100, block: 0,
    patterns: [
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 24, description: 'Deal 24 damage' } },
      { minTurn: 2, weight: 35, intent: { type: 'block', value: 20, description: 'Gain 20 Block' } },
      { minTurn: 3, weight: 35, intent: { type: 'buff', value: 5, description: 'Gain 5 Strength' } },
    ], isBoss: false, isElite: true, act: 3 },
  { id: 'pantheon_tyrant_boss', name: { en: 'Pantheon Tyrant', zh: '万神殿暴君' }, hp: 200, maxHp: 200, block: 0,
    patterns: [
      { minTurn: 1, weight: 25, intent: { type: 'attack', value: 25, description: 'Deal 25 damage' } },
      { minTurn: 1, weight: 25, intent: { type: 'debuff', value: 3, description: 'Apply 3 Weak' } },
      { minTurn: 2, weight: 25, intent: { type: 'buff', value: 4, description: 'Gain 4 Strength' } },
      { minTurn: 3, weight: 25, intent: { type: 'attack', value: 35, description: 'God Killer: Deal 35 damage' } },
    ], isBoss: true, isElite: false, act: 3 },
  // ═══════════════════ EXPANDED ENEMIES ═══════════════════
  { id: 'skeleton_soldier', name: { en: 'Skeleton Soldier', zh: '骷髅士兵' }, hp: 35, maxHp: 35, block: 0,
    patterns: [
      { minTurn: 1, weight: 50, intent: { type: 'attack', value: 7, description: 'Deal 7 damage' } },
      { minTurn: 2, weight: 50, intent: { type: 'block', value: 6, description: 'Gain 6 Block' } },
    ], isBoss: false, isElite: false, act: 1 },
  { id: 'gorgon', name: { en: 'Gorgon', zh: '蛇发女妖' }, hp: 40, maxHp: 40, block: 0,
    patterns: [
      { minTurn: 1, weight: 40, intent: { type: 'debuff', value: 2, description: 'Apply 2 Weak' } },
      { minTurn: 1, weight: 40, intent: { type: 'attack', value: 9, description: 'Deal 9 damage' } },
      { minTurn: 2, weight: 20, intent: { type: 'block', value: 10, description: 'Gain 10 Block' } },
    ], isBoss: false, isElite: false, act: 1 },
  { id: 'dark_elf', name: { en: 'Dark Elf', zh: '黑暗精灵' }, hp: 48, maxHp: 48, block: 0,
    patterns: [
      { minTurn: 1, weight: 35, intent: { type: 'attack', value: 13, description: 'Deal 13 damage' } },
      { minTurn: 1, weight: 35, intent: { type: 'attack', value: 8, description: 'Deal 8 damage' } },
      { minTurn: 2, weight: 30, intent: { type: 'buff', value: 3, description: 'Gain 3 Strength' } },
    ], isBoss: false, isElite: false, act: 2 },
  { id: 'valkyrie_elite', name: { en: 'Valkyrie', zh: '女武神' }, hp: 85, maxHp: 85, block: 0,
    patterns: [
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 20, description: 'Deal 20 damage' } },
      { minTurn: 1, weight: 30, intent: { type: 'block', value: 18, description: 'Gain 18 Block' } },
      { minTurn: 2, weight: 40, intent: { type: 'buff', value: 4, description: 'Gain 4 Strength' } },
    ], isBoss: false, isElite: true, act: 2 },
  { id: 'fox_spirit', name: { en: 'Fox Spirit', zh: '狐妖' }, hp: 55, maxHp: 55, block: 0,
    patterns: [
      { minTurn: 1, weight: 40, intent: { type: 'debuff', value: 2, description: 'Apply 2 Vulnerable' } },
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 15, description: 'Deal 15 damage' } },
      { minTurn: 2, weight: 30, intent: { type: 'block', value: 8, description: 'Gain 8 Block' } },
    ], isBoss: false, isElite: false, act: 3 },
  { id: 'jade_emperor_elite', name: { en: 'Jade Emperor', zh: '玉皇大帝' }, hp: 110, maxHp: 110, block: 0,
    patterns: [
      { minTurn: 1, weight: 25, intent: { type: 'attack', value: 22, description: 'Deal 22 damage' } },
      { minTurn: 1, weight: 25, intent: { type: 'block', value: 20, description: 'Gain 20 Block' } },
      { minTurn: 2, weight: 25, intent: { type: 'buff', value: 5, description: 'Gain 5 Strength' } },
      { minTurn: 3, weight: 25, intent: { type: 'debuff', value: 3, description: 'Apply 3 Weak' } },
    ], isBoss: false, isElite: true, act: 3 },
];
