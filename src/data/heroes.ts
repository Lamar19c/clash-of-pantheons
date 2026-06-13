import type { HeroDefinition } from '../types';

export const ALL_HEROES: HeroDefinition[] = [
  // 1. Zeus — Greek (unlocked by default)
  {
    id: 'zeus', name: { en: 'Zeus', zh: '宙斯' }, maxHp: 80,
    startingDeck: ['strike_zeus','strike_zeus','strike_zeus','strike_zeus','defend_zeus','defend_zeus','defend_zeus','defend_zeus','lightning_bolt','divine_presence'],
    favorGods: ['ares','athena','apollo'], unlockedByDefault: true, unlockCost: 0,
    description: { en: 'Aggressive burst-damage deity.', zh: '奥林匹斯之王，激进爆发型。取悦阿瑞斯、雅典娜和阿波罗。' },
    passive: { type: 'bonus_damage', value: 2, description: { en: 'Thunderlord: All attacks deal +2 bonus damage.', zh: '雷神之威：所有攻击造成+2额外伤害。' } },
  },
  // 2. Sun Wukong — Chinese/Buddhist
  {
    id: 'wukong', name: { en: 'Sun Wukong', zh: '孙悟空' }, maxHp: 70,
    startingDeck: ['strike_wukong','strike_wukong','strike_wukong','defend_wukong','defend_wukong','defend_wukong','defend_wukong','staff_spin','cloud_somersault','trickster_stance'],
    favorGods: ['nezha','guanyin','longwang'], unlockedByDefault: true, unlockCost: 0,
    description: { en: 'Flexible combo trickster.', zh: '齐天大圣，灵活连击型。取悦哪吒、观音和龙王。' },
    passive: { type: 'free_skill_every_3', value: 3, description: { en: '72 Transformations: Every 3rd skill played each combat costs 0.', zh: '七十二变：每场战斗中每打出第3张技能牌，其费用为0。' } },
  },
  // 3. Cthulhu — Cthulhu Mythos
  {
    id: 'cthulhu', name: { en: 'Cthulhu', zh: '克苏鲁' }, maxHp: 60,
    startingDeck: ['strike_zeus','strike_zeus','strike_zeus','defend_zeus','defend_zeus','defend_zeus','defend_zeus','soul_drain','void_gaze','eldritch_sigil'],
    favorGods: ['cthulhu_god','azathoth','nyarlathotep'], unlockedByDefault: false, unlockCost: 80,
    description: { en: 'High-risk cosmic horror.', zh: '沉睡之神，高风险混沌型。取悦克苏鲁、阿撒托斯和奈亚拉托提普。' },
    passive: { type: 'start_strength_hp_cost', value: 1, description: { en: 'Eldritch Knowledge: Start combat with +1 Strength, but lose 3 HP.', zh: '禁断知识：战斗开始时获得+1力量，但失去3点生命。' } },
  },
  // 4. Sigurd — Norse
  {
    id: 'sigurd', name: { en: 'Sigurd', zh: '齐格飞' }, maxHp: 85,
    startingDeck: ['strike_zeus','strike_zeus','strike_zeus','strike_zeus','defend_zeus','defend_zeus','defend_zeus','defend_zeus','lightning_bolt','divine_shield'],
    favorGods: ['thor','odin','freyja'], unlockedByDefault: false, unlockCost: 60,
    description: { en: 'Dragonslayer warrior.', zh: '屠龙勇士，稳扎稳打型。取悦索尔、奥丁和芙蕾雅。' },
    passive: { type: 'elite_boss_damage', value: 3, description: { en: "Dragonslayer: Deal +3 damage to Elite and Boss enemies.", zh: '屠龙者：对精英和首领敌人造成+3额外伤害。' } },
  },
  // 5. Heracles — Greek
  {
    id: 'heracles', name: { en: 'Heracles', zh: '赫拉克勒斯' }, maxHp: 95,
    startingDeck: ['strike_zeus','strike_zeus','strike_zeus','strike_zeus','defend_zeus','defend_zeus','defend_zeus','thunder_strike','heroic_resolve','olympian_fury'],
    favorGods: ['nike','hephaestus','hermes'], unlockedByDefault: false, unlockCost: 70,
    description: { en: 'Mighty demigod tank.', zh: '大力神，高生命坦克型。取悦尼刻、赫菲斯托斯和赫尔墨斯。' },
    passive: { type: 'regen_per_turn', value: 3, description: { en: 'Divine Endurance: Heal 3 HP at the start of each turn.', zh: '神体再生：每回合开始时回复3点生命。' } },
  },
  // 6. Loki — Norse
  {
    id: 'loki', name: { en: 'Loki', zh: '洛基' }, maxHp: 60,
    startingDeck: ['strike_wukong','strike_wukong','strike_wukong','defend_wukong','defend_wukong','defend_wukong','defend_wukong','trickster_stance','shadow_step','chaos_rift'],
    favorGods: ['hel','fenrir_god','jormungandr_god'], unlockedByDefault: false, unlockCost: 80,
    description: { en: 'Trickster chaos mage.', zh: '诡计之神，混乱法术型。取悦赫尔、芬里尔和耶梦加得。' },
    passive: { type: 'skill_discount', value: 50, description: { en: "Trickster's Gambit: 50% chance for skills to cost 1 less.", zh: '诡计赌局：技能牌有50%几率费用减少1点。' } },
  },
  // 7. Zhang Daoling — Daoist
  {
    id: 'zhang_daoling', name: { en: 'Zhang Daoling', zh: '张道陵' }, maxHp: 65,
    startingDeck: ['strike_zeus','strike_zeus','defend_zeus','defend_zeus','defend_zeus','defend_zeus','divine_presence','heavenly_ward','talisman_burn','dao_harmony'],
    favorGods: ['yuanshi','taishang','xiwangmu'], unlockedByDefault: false, unlockCost: 70,
    description: { en: 'Celestial alchemist.', zh: '天师，炼丹防御型。取悦元始天尊、太上老君和西王母。' },
    passive: { type: 'block_heal', value: 1, description: { en: 'Celestial Alchemy: When you gain Block, also heal 1 HP.', zh: '炼丹术：获得格挡时，同时回复1点生命。' } },
  },
  // 8. Xuanzang — Buddhist
  {
    id: 'xuanzang', name: { en: 'Xuanzang', zh: '玄奘' }, maxHp: 60,
    startingDeck: ['strike_wukong','strike_wukong','defend_wukong','defend_wukong','defend_wukong','defend_wukong','defend_wukong','divine_shield','healing_light','sutra_chant'],
    favorGods: ['dizang','mile','weituo'], unlockedByDefault: false, unlockCost: 70,
    description: { en: 'Pilgrim healer.', zh: '取经人，治疗续航型。取悦地藏菩萨、弥勒菩萨和韦陀菩萨。' },
    passive: { type: 'low_hp_dex', value: 2, description: { en: "Pilgrim's Faith: When HP < 50%, gain +2 Dexterity.", zh: '朝圣者之信：生命低于50%时，获得+2敏捷。' } },
  },
  // 9. Freyr — Norse
  {
    id: 'freyr', name: { en: 'Freyr', zh: '弗雷' }, maxHp: 75,
    startingDeck: ['strike_zeus','strike_zeus','strike_zeus','defend_zeus','defend_zeus','defend_zeus','lightning_bolt','divine_shield','fertility_aura','summer_blade'],
    favorGods: ['baldr','tyr','heimdallr'], unlockedByDefault: false, unlockCost: 60,
    description: { en: 'Prosperity warrior.', zh: '丰饶之神，均衡战斗型。取悦巴德尔、提尔和海姆达尔。' },
    passive: { type: 'extra_draw', value: 1, description: { en: 'Fertility Blessing: Draw 1 extra card at the start of each turn.', zh: '丰饶祝福：每回合开始时多抽1张牌。' } },
  },
  // 10. Medea — Greek
  {
    id: 'medea', name: { en: 'Medea', zh: '美狄亚' }, maxHp: 55,
    startingDeck: ['strike_zeus','strike_zeus','defend_zeus','defend_zeus','defend_zeus','shadow_step','soul_drain','curse_of_pain','dark_sacrifice','witchs_brew'],
    favorGods: ['hecate','nyx','circe'], unlockedByDefault: false, unlockCost: 80,
    description: { en: 'Blood witch.', zh: '魔女，诅咒献祭型。取悦赫卡忒、倪克斯和喀耳刻。' },
    passive: { type: 'half_hp_loss', value: 1, description: { en: 'Blood Magic: HP loss effects are halved. Attacks heal 1 HP.', zh: '血魔法：失去生命的效果减半。攻击时回复1点生命。' } },
  },
  // 11. Ra — Egyptian
  {
    id: 'ra', name: { en: 'Ra', zh: '拉' }, maxHp: 72,
    startingDeck: ['strike_zeus','strike_zeus','strike_zeus','defend_zeus','defend_zeus','defend_zeus','defend_zeus','lightning_bolt','divine_shield','solar_blessing'],
    favorGods: ['ra_god','anubis','isis'], unlockedByDefault: false, unlockCost: 90,
    description: { en: 'Sun god of Egypt. Radiant power.', zh: '埃及太阳神，光辉灼烧型。取悦拉、阿努比斯和伊西斯。' },
    passive: { type: 'bonus_damage', value: 2, description: { en: 'Solar Radiance: All attacks deal +2 bonus damage. Heal 2 HP at the start of each combat.', zh: '日轮光辉：所有攻击造成+2额外伤害。每场战斗开始时回复2点生命。' } },
  },
];
