import type { EnemyDefinition } from '../types';

export const ALL_ENEMIES: EnemyDefinition[] = [
  // ═══════════ Act 1: Olympus ═══════════
  { id: 'harpy', name: { en: 'Harpy', zh: '鹰身女妖' }, hp: 30, maxHp: 30, block: 0,
    patterns: [
      { minTurn: 1, weight: 40, intent: { type: 'attack', value: 8, description: '造成8点伤害' } },
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 5, description: '造成5点伤害' } },
      { minTurn: 2, weight: 30, intent: { type: 'block', value: 8, description: '获得8点格挡' } },
    ], isBoss: false, isElite: false, act: 1 },
  { id: 'satyr', name: { en: 'Satyr', zh: '萨堤尔' }, hp: 45, maxHp: 45, block: 0,
    patterns: [
      { minTurn: 1, weight: 50, intent: { type: 'attack', value: 10, description: '造成10点伤害' } },
      { minTurn: 2, weight: 30, intent: { type: 'buff', value: 2, description: '获得2点力量' } },
      { minTurn: 3, weight: 20, intent: { type: 'attack', value: 12, description: '造成12点伤害' } },
    ], isBoss: false, isElite: false, act: 1 },
  { id: 'skeleton_soldier', name: { en: 'Skeleton Soldier', zh: '骷髅士兵' }, hp: 35, maxHp: 35, block: 0,
    patterns: [
      { minTurn: 1, weight: 50, intent: { type: 'attack', value: 7, description: '造成7点伤害' } },
      { minTurn: 2, weight: 50, intent: { type: 'block', value: 6, description: '获得6点格挡' } },
    ], isBoss: false, isElite: false, act: 1 },
  { id: 'gorgon', name: { en: 'Gorgon', zh: '蛇发女妖' }, hp: 40, maxHp: 40, block: 0,
    patterns: [
      { minTurn: 1, weight: 40, intent: { type: 'debuff', value: 2, description: '施加2层虚弱' } },
      { minTurn: 1, weight: 40, intent: { type: 'attack', value: 9, description: '造成9点伤害' } },
      { minTurn: 2, weight: 20, intent: { type: 'block', value: 10, description: '获得10点格挡' } },
    ], isBoss: false, isElite: false, act: 1 },
  { id: 'minotaur_elite', name: { en: 'Minotaur', zh: '米诺陶洛斯' }, hp: 80, maxHp: 80, block: 0,
    patterns: [
      { minTurn: 1, weight: 40, intent: { type: 'attack', value: 15, description: '造成15点伤害' } },
      { minTurn: 1, weight: 30, intent: { type: 'block', value: 15, description: '获得15点格挡' } },
      { minTurn: 2, weight: 30, intent: { type: 'buff', value: 3, description: '获得3点力量' } },
    ], isBoss: false, isElite: true, act: 1,
    onKillEffect: { type: 'buff_allies', value: 2 } },

  // ═══════════ Act 1 Boss: Hydra with Phase 2 ═══════════
  { id: 'hydra_boss', name: { en: 'Hydra', zh: '九头蛇' }, hp: 120, maxHp: 120, block: 0,
    patterns: [
      { minTurn: 1, weight: 40, intent: { type: 'attack', value: 18, description: '噬咬: 18伤害' } },
      { minTurn: 2, weight: 30, intent: { type: 'buff', value: 3, description: '重生之首: +3力量' } },
      { minTurn: 3, weight: 30, intent: { type: 'attack', value: 12, description: '双重噬咬: 12x2' } },
    ], isBoss: true, isElite: false, act: 1,
    phases: [{
      hpThreshold: 0.5,
      triggerMessage: { en: 'The Hydra grows TWO new heads! Its fury intensifies!', zh: '九头蛇长出两颗新头！狂暴化！' },
      newName: { en: 'Raging Hydra', zh: '暴怒九头蛇' },
      newPatterns: [
        { minTurn: 0, weight: 30, intent: { type: 'attack', value: 25, description: '狂暴噬咬: 25' } },
        { minTurn: 0, weight: 30, intent: { type: 'attack', value: 15, description: '三重噬咬: 15x3' } },
        { minTurn: 1, weight: 40, intent: { type: 'buff', value: 5, description: '原始狂怒: +5力量' } },
      ], onTrigger: { type: 'buff', value: 3 },
    }]},

  // ═══════════ Act 2: Yggdrasil ═══════════
  { id: 'draugr', name: { en: 'Draugr', zh: '尸鬼' }, hp: 50, maxHp: 50, block: 0,
    patterns: [
      { minTurn: 1, weight: 45, intent: { type: 'attack', value: 12, description: '造成12点伤害' } },
      { minTurn: 1, weight: 25, intent: { type: 'debuff', value: 2, description: '施加2层虚弱' } },
      { minTurn: 2, weight: 30, intent: { type: 'block', value: 10, description: '获得10点格挡' } },
    ], isBoss: false, isElite: false, act: 2 },
  { id: 'frost_giant', name: { en: 'Frost Giant', zh: '冰霜巨人' }, hp: 65, maxHp: 65, block: 0,
    patterns: [
      { minTurn: 1, weight: 35, intent: { type: 'attack', value: 18, description: '造成18点伤害' } },
      { minTurn: 2, weight: 35, intent: { type: 'block', value: 12, description: '获得12点格挡' } },
      { minTurn: 3, weight: 30, intent: { type: 'attack', value: 14, description: '造成14点伤害' } },
    ], isBoss: false, isElite: false, act: 2 },
  { id: 'dark_elf', name: { en: 'Dark Elf', zh: '黑暗精灵' }, hp: 48, maxHp: 48, block: 0,
    patterns: [
      { minTurn: 1, weight: 35, intent: { type: 'attack', value: 13, description: '造成13点伤害' } },
      { minTurn: 1, weight: 35, intent: { type: 'attack', value: 8, description: '造成8点伤害' } },
      { minTurn: 2, weight: 30, intent: { type: 'buff', value: 3, description: '获得3点力量' } },
    ], isBoss: false, isElite: false, act: 2 },
  { id: 'fenrir_elite', name: { en: 'Fenrir', zh: '芬里尔' }, hp: 90, maxHp: 90, block: 0,
    patterns: [
      { minTurn: 1, weight: 35, intent: { type: 'attack', value: 22, description: '造成22点伤害' } },
      { minTurn: 2, weight: 35, intent: { type: 'debuff', value: 2, description: '施加2层易伤' } },
      { minTurn: 3, weight: 30, intent: { type: 'attack', value: 16, description: '造成16点伤害' } },
    ], isBoss: false, isElite: true, act: 2 },
  { id: 'valkyrie_elite', name: { en: 'Valkyrie', zh: '女武神' }, hp: 85, maxHp: 85, block: 0,
    patterns: [
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 20, description: '长矛: 20伤害' } },
      { minTurn: 1, weight: 25, reactTo: 'player_has_block', intent: { type: 'purge', value: 99, description: '破盾: 清除格挡' } },
      { minTurn: 2, weight: 45, intent: { type: 'buff', value: 4, description: '战吼: +4力量' } },
    ], isBoss: false, isElite: true, act: 2 },

  // ═══════════ Act 2 Boss: Jörmungandr with Phase 2 ═══════════
  { id: 'jormungandr_boss', name: { en: 'Jörmungandr', zh: '耶梦加得' }, hp: 150, maxHp: 150, block: 0,
    patterns: [
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 22, description: '缠绕: 22伤害' } },
      { minTurn: 1, weight: 30, intent: { type: 'debuff', value: 3, description: '毒液: 3层中毒' } },
      { minTurn: 3, weight: 40, intent: { type: 'attack', value: 28, description: '吞噬: 28伤害' } },
    ], isBoss: true, isElite: false, act: 2,
    phases: [{
      hpThreshold: 0.4,
      triggerMessage: { en: 'Jörmungandr unleashes the World Serpent\'s venom! The ground shakes!', zh: '耶梦加得释放世界之蛇的毒液！大地震颤！' },
      newName: { en: 'World Serpent', zh: '世界之蛇' },
      newPatterns: [
        { minTurn: 0, weight: 25, intent: { type: 'attack', value: 30, description: '诸神黄昏之咬: 30' } },
        { minTurn: 0, weight: 25, intent: { type: 'debuff', value: 5, description: '致命毒液: 5层中毒' } },
        { minTurn: 0, weight: 25, reactTo: 'player_no_block', intent: { type: 'attack', value: 35, description: '碾压: 35伤害' } },
        { minTurn: 1, weight: 25, intent: { type: 'multiply', value: 5, description: '成长威胁: 5x回合' } },
      ], onTrigger: { type: 'clear_debuffs' },
    }]},

  // ═══════════ Act 3: Celestial Court ═══════════
  { id: 'yaoguai', name: { en: 'Yaoguai', zh: '妖怪' }, hp: 60, maxHp: 60, block: 0,
    patterns: [
      { minTurn: 1, weight: 40, intent: { type: 'attack', value: 14, description: '造成14点伤害' } },
      { minTurn: 1, weight: 30, intent: { type: 'debuff', value: 1, description: '施加1层易伤' } },
      { minTurn: 2, weight: 30, intent: { type: 'buff', value: 2, description: '获得2点力量' } },
    ], isBoss: false, isElite: false, act: 3 },
  { id: 'celestial_guardian', name: { en: 'Celestial Guardian', zh: '天兵天将' }, hp: 75, maxHp: 75, block: 0,
    patterns: [
      { minTurn: 1, weight: 35, intent: { type: 'attack', value: 18, description: '造成18点伤害' } },
      { minTurn: 2, weight: 35, intent: { type: 'block', value: 15, description: '获得15点格挡' } },
      { minTurn: 3, weight: 30, intent: { type: 'buff', value: 4, description: '获得4点力量' } },
    ], isBoss: false, isElite: false, act: 3 },
  { id: 'fox_spirit', name: { en: 'Fox Spirit', zh: '狐妖' }, hp: 55, maxHp: 55, block: 0,
    patterns: [
      { minTurn: 1, weight: 40, intent: { type: 'debuff', value: 2, description: '施加2层易伤' } },
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 15, description: '造成15点伤害' } },
      { minTurn: 2, weight: 30, intent: { type: 'block', value: 8, description: '获得8点格挡' } },
    ], isBoss: false, isElite: false, act: 3 },
  { id: 'erlang_elite', name: { en: 'Erlang Shen', zh: '二郎神' }, hp: 100, maxHp: 100, block: 0,
    patterns: [
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 24, description: '天眼: 24伤害' } },
      { minTurn: 2, weight: 35, intent: { type: 'block', value: 20, description: '获得20点格挡' } },
      { minTurn: 3, weight: 35, intent: { type: 'buff', value: 5, description: '获得5点力量' } },
    ], isBoss: false, isElite: true, act: 3 },
  { id: 'jade_emperor_elite', name: { en: 'Jade Emperor', zh: '玉皇大帝' }, hp: 110, maxHp: 110, block: 0,
    patterns: [
      { minTurn: 1, weight: 25, intent: { type: 'attack', value: 22, description: '造成22点伤害' } },
      { minTurn: 1, weight: 20, reactTo: 'player_has_block', intent: { type: 'purge', value: 99, description: 'Dispel: Remove Block' } },
      { minTurn: 2, weight: 30, intent: { type: 'block', value: 20, description: '获得20点格挡' } },
      { minTurn: 3, weight: 25, intent: { type: 'buff', value: 5, description: '获得5点力量' } },
    ], isBoss: false, isElite: true, act: 3 },

  // ═══════════ Act 3 Boss: Pantheon Tyrant with Phase 2 + 3 ═══════════
  { id: 'pantheon_tyrant_boss', name: { en: 'Pantheon Tyrant', zh: '万神殿暴君' }, hp: 220, maxHp: 220, block: 0,
    patterns: [
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 25, description: '神罚: 25' } },
      { minTurn: 1, weight: 25, intent: { type: 'debuff', value: 3, description: '施加3层虚弱' } },
      { minTurn: 2, weight: 25, intent: { type: 'buff', value: 4, description: '获得4点力量' } },
      { minTurn: 3, weight: 20, intent: { type: 'attack', value: 35, description: '弑神: 35伤害' } },
    ], isBoss: true, isElite: false, act: 3,
    phases: [
      {
        hpThreshold: 0.6,
        triggerMessage: { en: '"You dare challenge me?" The Tyrant calls upon the fallen gods!', zh: '「尔等胆敢挑战我？」暴君召唤陨落诸神之力！' },
        newName: { en: 'Awakened Tyrant', zh: '觉醒暴君' },
        newPatterns: [
          { minTurn: 0, weight: 20, intent: { type: 'attack', value: 30, description: '陨神一击: 30' } },
          { minTurn: 0, weight: 20, reactTo: 'player_has_block', intent: { type: 'purge', value: 99, description: '无效化: 清除格挡' } },
          { minTurn: 0, weight: 30, intent: { type: 'buff', value: 6, description: '神性升华: +6力量' } },
          { minTurn: 1, weight: 30, intent: { type: 'debuff', value: 4, description: '威压光环: 4层虚弱' } },
        ], onTrigger: { type: 'heal', value: 40 },
      },
      {
        hpThreshold: 0.25,
        triggerMessage: { en: '"IMPOSSIBLE!" The Tyrant begins destroying reality itself!', zh: '「不可能！」暴君开始撕裂现实本身！' },
        newName: { en: 'Reality Breaker', zh: '现实破坏者' },
        newPatterns: [
          { minTurn: 0, weight: 20, intent: { type: 'attack', value: 40, description: '现实撕裂: 40' } },
          { minTurn: 0, weight: 20, intent: { type: 'attack', value: 25, description: '空间撕扯: 25x2' } },
          { minTurn: 0, weight: 30, intent: { type: 'multiply', value: 8, description: '熵增: 8x回合' } },
          { minTurn: 0, weight: 30, reactTo: 'player_no_block', intent: { type: 'counter', value: 5, description: '虚空反击: +5力量' } },
        ], onTrigger: { type: 'buff', value: 8 },
      },
    ],
    onKillEffect: { type: 'explode', value: 20 },
  },
];
