import type { HeroDefinition } from '../types';

export const ALL_HEROES: HeroDefinition[] = [
  {
    id: 'zeus', name: { en: 'Zeus', zh: '宙斯' }, maxHp: 80,
    startingDeck: ['strike_zeus','strike_zeus','strike_zeus','strike_zeus','defend_zeus','defend_zeus','defend_zeus','defend_zeus','lightning_bolt','divine_presence'],
    favorGods: ['ares','athena','apollo'], unlockedByDefault: true, unlockCost: 0,
    description: { en: 'Aggressive burst-damage deity.', zh: '激进爆发型神明。取悦阿瑞斯、雅典娜和阿波罗。' },
  },
  {
    id: 'wukong', name: { en: 'Sun Wukong', zh: '孙悟空' }, maxHp: 70,
    startingDeck: ['strike_wukong','strike_wukong','strike_wukong','defend_wukong','defend_wukong','defend_wukong','defend_wukong','staff_spin','cloud_somersault','trickster_stance'],
    favorGods: ['nezha','guanyin','longwang'], unlockedByDefault: false, unlockCost: 50,
    description: { en: 'Flexible combo trickster.', zh: '灵活连击型。取悦哪吒、观音和龙王。' },
  },
];
