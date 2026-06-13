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

  // ═══════════ Act 4: R'lyeh (Cthulhu) ═══════════
  { id: 'deep_one', name: { en: 'Deep One', zh: '深潜者' }, hp: 65, maxHp: 65, block: 0,
    patterns: [
      { minTurn: 1, weight: 40, intent: { type: 'attack', value: 16, description: '造成16点伤害' } },
      { minTurn: 1, weight: 30, intent: { type: 'debuff', value: 2, description: '施加2层虚弱' } },
      { minTurn: 2, weight: 30, intent: { type: 'block', value: 10, description: '获得10点格挡' } },
    ], isBoss: false, isElite: false, act: 4 },
  { id: 'shoggoth', name: { en: 'Shoggoth', zh: '修格斯' }, hp: 80, maxHp: 80, block: 0,
    patterns: [
      { minTurn: 1, weight: 35, intent: { type: 'attack', value: 20, description: '造成20点伤害' } },
      { minTurn: 2, weight: 35, intent: { type: 'buff', value: 3, description: '获得3点力量' } },
      { minTurn: 3, weight: 30, intent: { type: 'attack', value: 24, description: '造成24点伤害' } },
    ], isBoss: false, isElite: false, act: 4 },
  { id: 'star_spawn', name: { en: 'Star Spawn', zh: '星之眷属' }, hp: 70, maxHp: 70, block: 0,
    patterns: [
      { minTurn: 1, weight: 40, intent: { type: 'debuff', value: 3, description: '施加3层易伤' } },
      { minTurn: 2, weight: 30, intent: { type: 'attack', value: 18, description: '造成18点伤害' } },
      { minTurn: 3, weight: 30, intent: { type: 'buff', value: 2, description: '获得2点力量' } },
    ], isBoss: false, isElite: false, act: 4 },
  { id: 'elder_thing_elite', name: { en: 'Elder Thing', zh: '古老者' }, hp: 110, maxHp: 110, block: 0,
    patterns: [
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 26, description: '触须: 26伤害' } },
      { minTurn: 1, weight: 30, intent: { type: 'debuff', value: 3, description: '疯狂: 3层虚弱' } },
      { minTurn: 2, weight: 40, intent: { type: 'buff', value: 4, description: '异界知识: +4力量' } },
    ], isBoss: false, isElite: true, act: 4 },
  { id: 'cthulhu_boss', name: { en: 'Cthulhu Avatar', zh: '克苏鲁化身' }, hp: 200, maxHp: 200, block: 0,
    patterns: [
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 28, description: '深渊触须: 28' } },
      { minTurn: 1, weight: 25, intent: { type: 'debuff', value: 4, description: '疯狂低语: 4层虚弱' } },
      { minTurn: 2, weight: 25, intent: { type: 'buff', value: 5, description: '星之召唤: +5力量' } },
      { minTurn: 3, weight: 20, intent: { type: 'attack', value: 35, description: '拉莱耶之梦: 35' } },
    ], isBoss: true, isElite: false, act: 4, phases: [{
      hpThreshold: 0.4,
      triggerMessage: { en: 'Ph\'nglui mglw\'nafh Cthulhu R\'lyeh wgah\'nagl fhtagn!', zh: 'Ph\'nglui mglw\'nafh Cthulhu R\'lyeh wgah\'nagl fhtagn!' },
      newName: { en: 'Awakened Cthulhu', zh: '觉醒克苏鲁' },
      newPatterns: [
        { minTurn: 0, weight: 30, intent: { type: 'attack', value: 40, description: '宇宙真理: 40' } },
        { minTurn: 0, weight: 30, intent: { type: 'debuff', value: 5, description: '终极疯狂: 5层虚弱' } },
        { minTurn: 0, weight: 40, intent: { type: 'buff', value: 8, description: '旧日支配者: +8力量' } },
      ], onTrigger: { type: 'buff', value: 5 },
    }]},

  // ═══════════ Act 5: Valhalla (Norse) ═══════════
  { id: 'einherjar', name: { en: 'Einherjar', zh: '英灵战士' }, hp: 75, maxHp: 75, block: 0,
    patterns: [
      { minTurn: 1, weight: 45, intent: { type: 'attack', value: 18, description: '造成18点伤害' } },
      { minTurn: 1, weight: 30, intent: { type: 'block', value: 14, description: '获得14点格挡' } },
      { minTurn: 2, weight: 25, intent: { type: 'buff', value: 3, description: '获得3点力量' } },
    ], isBoss: false, isElite: false, act: 5 },
  { id: 'valkyrie_enemy', name: { en: 'Battle Valkyrie', zh: '战斗女武神' }, hp: 70, maxHp: 70, block: 0,
    patterns: [
      { minTurn: 1, weight: 35, intent: { type: 'attack', value: 20, description: '长矛突击: 20伤害' } },
      { minTurn: 1, weight: 35, intent: { type: 'block', value: 12, description: '获得12点格挡' } },
      { minTurn: 2, weight: 30, intent: { type: 'buff', value: 4, description: '获得4点力量' } },
    ], isBoss: false, isElite: false, act: 5 },
  { id: 'berserker_elite', name: { en: 'Berserker', zh: '狂战士' }, hp: 100, maxHp: 100, block: 0,
    patterns: [
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 30, description: '狂怒斩: 30伤害' } },
      { minTurn: 2, weight: 35, intent: { type: 'buff', value: 6, description: '狂暴化: +6力量' } },
      { minTurn: 3, weight: 35, intent: { type: 'attack', value: 22, description: '连续劈砍: 22伤害' } },
    ], isBoss: false, isElite: true, act: 5 },
  { id: 'ragnarok_boss', name: { en: 'Surtr', zh: '苏尔特' }, hp: 240, maxHp: 240, block: 0,
    patterns: [
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 30, description: '炎之魔剑: 30' } },
      { minTurn: 1, weight: 25, intent: { type: 'buff', value: 5, description: '诸神黄昏: +5力量' } },
      { minTurn: 2, weight: 25, intent: { type: 'attack', value: 25, description: '烈火焚天: 25' } },
      { minTurn: 3, weight: 20, intent: { type: 'buff', value: 3, description: '穆斯贝尔海姆: +3力量' } },
    ], isBoss: true, isElite: false, act: 5, phases: [{
      hpThreshold: 0.35,
      triggerMessage: { en: 'Surtr raises his flaming sword! The sky burns red!', zh: '苏尔特高举烈焰之剑！天空化为火海！' },
      newName: { en: 'Ragnarok Surtr', zh: '灭世苏尔特' },
      newPatterns: [
        { minTurn: 0, weight: 40, intent: { type: 'attack', value: 45, description: '世界焚灭: 45' } },
        { minTurn: 0, weight: 30, intent: { type: 'buff', value: 8, description: '终末之炎: +8力量' } },
        { minTurn: 0, weight: 30, intent: { type: 'attack', value: 35, description: '神界崩坏: 35' } },
      ], onTrigger: { type: 'buff', value: 5 },
    }]},

  // ═══════════ Act 6: Kunlun (Daoist) ═══════════
  { id: 'fox_demon', name: { en: 'Fox Demon', zh: '狐妖' }, hp: 70, maxHp: 70, block: 0,
    patterns: [
      { minTurn: 1, weight: 35, intent: { type: 'attack', value: 18, description: '造成18点伤害' } },
      { minTurn: 1, weight: 35, intent: { type: 'debuff', value: 3, description: '施加3层易伤' } },
      { minTurn: 2, weight: 30, intent: { type: 'block', value: 12, description: '获得12点格挡' } },
    ], isBoss: false, isElite: false, act: 6 },
  { id: 'jiangshi', name: { en: 'Jiangshi', zh: '僵尸' }, hp: 85, maxHp: 85, block: 0,
    patterns: [
      { minTurn: 1, weight: 40, intent: { type: 'attack', value: 16, description: '造成16点伤害' } },
      { minTurn: 2, weight: 30, intent: { type: 'block', value: 14, description: '获得14点格挡' } },
      { minTurn: 3, weight: 30, intent: { type: 'attack', value: 22, description: '造成22点伤害' } },
    ], isBoss: false, isElite: false, act: 6 },
  { id: 'yao_master_elite', name: { en: 'Yao Master', zh: '妖道' }, hp: 105, maxHp: 105, block: 0,
    patterns: [
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 24, description: '妖术: 24伤害' } },
      { minTurn: 1, weight: 35, intent: { type: 'debuff', value: 4, description: '诅咒: 4层虚弱' } },
      { minTurn: 2, weight: 35, intent: { type: 'buff', value: 5, description: '化魔: +5力量' } },
    ], isBoss: false, isElite: true, act: 6 },
  { id: 'qiongqi_boss', name: { en: 'Qiongqi', zh: '穷奇' }, hp: 220, maxHp: 220, block: 0,
    patterns: [
      { minTurn: 1, weight: 35, intent: { type: 'attack', value: 28, description: '凶兽噬咬: 28' } },
      { minTurn: 1, weight: 25, intent: { type: 'buff', value: 4, description: '混沌之力: +4力量' } },
      { minTurn: 2, weight: 20, intent: { type: 'debuff', value: 3, description: '瘟疫吐息: 3层虚弱' } },
      { minTurn: 3, weight: 20, intent: { type: 'attack', value: 35, description: '穷奇之怒: 35' } },
    ], isBoss: true, isElite: false, act: 6 },

  // ═══════════ Act 7: Pure Land (Buddhist) ═══════════
  { id: 'hungry_ghost', name: { en: 'Hungry Ghost', zh: '饿鬼' }, hp: 65, maxHp: 65, block: 0,
    patterns: [
      { minTurn: 1, weight: 45, intent: { type: 'attack', value: 18, description: '造成18点伤害' } },
      { minTurn: 2, weight: 30, intent: { type: 'block', value: 10, description: '获得10点格挡' } },
      { minTurn: 3, weight: 25, intent: { type: 'debuff', value: 2, description: '施加2层虚弱' } },
    ], isBoss: false, isElite: false, act: 7 },
  { id: 'asura', name: { en: 'Asura', zh: '阿修罗' }, hp: 90, maxHp: 90, block: 0,
    patterns: [
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 22, description: '修罗之怒: 22伤害' } },
      { minTurn: 1, weight: 35, intent: { type: 'buff', value: 4, description: '战斗狂热: +4力量' } },
      { minTurn: 2, weight: 35, intent: { type: 'block', value: 15, description: '获得15点格挡' } },
    ], isBoss: false, isElite: false, act: 7 },
  { id: 'mara_elite', name: { en: 'Mara', zh: '天魔波旬' }, hp: 110, maxHp: 110, block: 0,
    patterns: [
      { minTurn: 1, weight: 25, intent: { type: 'attack', value: 26, description: '魔障: 26伤害' } },
      { minTurn: 1, weight: 35, intent: { type: 'debuff', value: 4, description: '欲望诱惑: 4层虚弱' } },
      { minTurn: 2, weight: 40, intent: { type: 'buff', value: 5, description: '魔军集结: +5力量' } },
    ], isBoss: false, isElite: true, act: 7 },
  { id: 'naraka_boss', name: { en: 'Yama', zh: '阎魔' }, hp: 250, maxHp: 250, block: 0,
    patterns: [
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 30, description: '业火审判: 30' } },
      { minTurn: 1, weight: 25, intent: { type: 'debuff', value: 4, description: '因果报应: 4层易伤' } },
      { minTurn: 2, weight: 25, intent: { type: 'buff', value: 5, description: '地狱之力: +5力量' } },
      { minTurn: 3, weight: 20, intent: { type: 'attack', value: 38, description: '无间地狱: 38' } },
    ], isBoss: true, isElite: false, act: 7 },

  // ═══════════ Act 8: Tartarus ═══════════
  { id: 'shade', name: { en: 'Shade', zh: '亡魂' }, hp: 60, maxHp: 60, block: 0,
    patterns: [
      { minTurn: 1, weight: 40, intent: { type: 'attack', value: 17, description: '造成17点伤害' } },
      { minTurn: 2, weight: 30, intent: { type: 'debuff', value: 2, description: '施加2层虚弱' } },
      { minTurn: 3, weight: 30, intent: { type: 'attack', value: 20, description: '造成20点伤害' } },
    ], isBoss: false, isElite: false, act: 8 },
  { id: 'cerberus_elite', name: { en: 'Cerberus', zh: '刻耳柏洛斯' }, hp: 120, maxHp: 120, block: 0,
    patterns: [
      { minTurn: 1, weight: 25, intent: { type: 'attack', value: 28, description: '三重噬咬: 28伤害' } },
      { minTurn: 1, weight: 30, intent: { type: 'block', value: 18, description: '获得18点格挡' } },
      { minTurn: 2, weight: 45, intent: { type: 'buff', value: 6, description: '地狱守门: +6力量' } },
    ], isBoss: false, isElite: true, act: 8 },
  { id: 'hades_boss', name: { en: 'Hades', zh: '哈迪斯' }, hp: 260, maxHp: 260, block: 0,
    patterns: [
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 32, description: '冥王之怒: 32' } },
      { minTurn: 1, weight: 25, intent: { type: 'debuff', value: 4, description: '死亡凝视: 4层虚弱' } },
      { minTurn: 2, weight: 25, intent: { type: 'block', value: 20, description: '获得20点格挡' } },
      { minTurn: 3, weight: 20, intent: { type: 'attack', value: 40, description: '冥界审判: 40' } },
    ], isBoss: true, isElite: false, act: 8 },

  // ═══════════ Act 9: Asgard ═══════════
  { id: 'light_elf', name: { en: 'Light Elf', zh: '光之精灵' }, hp: 75, maxHp: 75, block: 0,
    patterns: [
      { minTurn: 1, weight: 35, intent: { type: 'attack', value: 20, description: '造成20点伤害' } },
      { minTurn: 1, weight: 30, intent: { type: 'block', value: 16, description: '获得16点格挡' } },
      { minTurn: 2, weight: 35, intent: { type: 'buff', value: 4, description: '获得4点力量' } },
    ], isBoss: false, isElite: false, act: 9 },
  { id: 'nidhogg_elite', name: { en: 'Nidhogg', zh: '尼德霍格' }, hp: 130, maxHp: 130, block: 0,
    patterns: [
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 30, description: '世界树根噬: 30伤害' } },
      { minTurn: 2, weight: 35, intent: { type: 'debuff', value: 4, description: '腐朽吐息: 4层易伤' } },
      { minTurn: 3, weight: 35, intent: { type: 'buff', value: 6, description: '绝望深渊: +6力量' } },
    ], isBoss: false, isElite: true, act: 9 },
  { id: 'heimdallr_boss', name: { en: 'Corrupted Heimdallr', zh: '堕落海姆达尔' }, hp: 260, maxHp: 260, block: 0,
    patterns: [
      { minTurn: 1, weight: 30, intent: { type: 'attack', value: 32, description: '加拉尔号角: 32伤害' } },
      { minTurn: 1, weight: 25, intent: { type: 'buff', value: 6, description: '阿斯加德之墙: +6力量' } },
      { minTurn: 2, weight: 25, intent: { type: 'block', value: 20, description: '获得20点格挡' } },
      { minTurn: 3, weight: 20, intent: { type: 'debuff', value: 4, description: '神之凝视: 4层易伤' } },
    ], isBoss: true, isElite: false, act: 9,
    phases: [{
      hpThreshold: 0.4,
      triggerMessage: { en: 'Heimdallr raises Gjallarhorn! The Bifrost shatters!', zh: '海姆达尔高举加拉尔号角！彩虹桥碎裂！' },
      newName: { en: 'Bifrost Guardian', zh: '彩虹桥守护者' },
      newPatterns: [
        { minTurn: 0, weight: 35, intent: { type: 'attack', value: 42, description: '彩虹桥崩塌: 42' } },
        { minTurn: 0, weight: 35, intent: { type: 'buff', value: 8, description: '终末守望: +8力量' } },
        { minTurn: 0, weight: 30, intent: { type: 'block', value: 30, description: '获得30点格挡' } },
      ], onTrigger: { type: 'buff', value: 5 },
    }]},

  // ═══════════ Act 10: Pantheon Summit ═══════════
  { id: 'pantheon_judge', name: { en: 'Pantheon Judge', zh: '万神殿审判者' }, hp: 300, maxHp: 300, block: 0,
    patterns: [
      { minTurn: 1, weight: 25, intent: { type: 'attack', value: 35, description: '神威: 35' } },
      { minTurn: 1, weight: 20, intent: { type: 'debuff', value: 5, description: '神之裁决: 5层虚弱' } },
      { minTurn: 2, weight: 25, intent: { type: 'buff', value: 8, description: '万神之力: +8力量' } },
      { minTurn: 2, weight: 15, intent: { type: 'block', value: 25, description: '获得25点格挡' } },
      { minTurn: 3, weight: 15, intent: { type: 'attack', value: 50, description: '终末审判: 50' } },
    ], isBoss: true, isElite: false, act: 10,
    phases: [{
      hpThreshold: 0.5,
      triggerMessage: { en: '"ALL PANTHEONS BOW TO ME!" The Judge unleashes divine annihilation!', zh: '「万神殿在此！跪下！」审判者释放终焉神罚！' },
      newName: { en: 'Divine Annihilator', zh: '神灭者' },
      newPatterns: [
        { minTurn: 0, weight: 25, intent: { type: 'attack', value: 50, description: '神灭一击: 50' } },
        { minTurn: 0, weight: 25, intent: { type: 'debuff', value: 6, description: '混沌审判: 6层虚弱' } },
        { minTurn: 0, weight: 25, intent: { type: 'buff', value: 10, description: '诸神合一: +10力量' } },
        { minTurn: 0, weight: 25, intent: { type: 'block', value: 30, description: '获得30点格挡' } },
      ], onTrigger: { type: 'buff', value: 6 },
    }]},
];
