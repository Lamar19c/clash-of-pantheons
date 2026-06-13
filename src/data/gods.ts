import type { GodDefinition } from '../types';

export const ALL_GODS: GodDefinition[] = [
  // ═══════════ Neutral Gods (Greek) ═══════════
  {
    id: 'ares', name: { en: 'Ares', zh: '阿瑞斯' }, preferredType: 'attack', favorThreshold: 6,
    ultimateName: { en: "War God's Frenzy", zh: '战神之怒' },
    ultimateDescription: { en: 'Deal 30 damage to all enemies.', zh: '对所有敌人造成30点伤害（受易伤加成）。' },
    ultimateEffect: { type: 'damage_all', value: 30 }, hero: 'neutral',
  },
  {
    id: 'athena', name: { en: 'Athena', zh: '雅典娜' }, preferredType: 'skill', favorThreshold: 5,
    ultimateName: { en: 'Divine Strategy', zh: '神圣策略' },
    ultimateDescription: { en: 'Gain 25 Block. Draw until hand is full.', zh: '获得25点格挡。抽牌至手牌上限（10张）。' },
    ultimateEffect: { type: 'block_draw', value: 25 }, hero: 'neutral',
  },
  {
    id: 'apollo', name: { en: 'Apollo', zh: '阿波罗' }, preferredType: 'power', favorThreshold: 7,
    ultimateName: { en: 'Solar Flare', zh: '太阳耀斑' },
    ultimateDescription: { en: 'Gain 99 Strength this turn (all attacks deal massive damage).', zh: '本回合获得99点力量（所有攻击造成巨额伤害，近似双倍）。' },
    ultimateEffect: { type: 'double_damage' }, hero: 'neutral',
  },
  // ═══════════ Neutral Gods (Norse) ═══════════
  {
    id: 'thor', name: { en: 'Thor', zh: '索尔' }, preferredType: 'attack', favorThreshold: 6,
    ultimateName: { en: "Mjolnir's Wrath", zh: '雷神之锤' },
    ultimateDescription: { en: 'Deal 25 damage to all enemies.', zh: '对所有敌人造成25点伤害（受易伤加成，受格挡减免）。' },
    ultimateEffect: { type: 'damage_all', value: 25 }, hero: 'neutral',
  },
  {
    id: 'odin', name: { en: 'Odin', zh: '奥丁' }, preferredType: 'skill', favorThreshold: 5,
    ultimateName: { en: "Allfather's Wisdom", zh: '众神之父的智慧' },
    ultimateDescription: { en: 'Gain 3 Strength and 3 Dexterity this combat.', zh: '本场战斗永久获得3点力量与3点敏捷。' },
    ultimateEffect: { type: 'strength_buff', value: 3 }, hero: 'neutral',
  },
  {
    id: 'freyja', name: { en: 'Freyja', zh: '芙蕾雅' }, preferredType: 'power', favorThreshold: 7,
    ultimateName: { en: "Freyja's Blessing", zh: '芙蕾雅的祝福' },
    ultimateDescription: { en: 'Heal 20 HP. Gain 10 Block.', zh: '回复20点生命，获得10点格挡。' },
    ultimateEffect: { type: 'heal', value: 20, blockValue: 10 }, hero: 'neutral',
  },
  // ═══════════ Neutral Gods (Norse - additional) ═══════════
  {
    id: 'baldr', name: { en: 'Baldr', zh: '巴德尔' }, preferredType: 'skill', favorThreshold: 5,
    ultimateName: { en: 'Invincible Light', zh: '不灭之光' },
    ultimateDescription: { en: 'Gain 30 Block. Draw until hand is full.', zh: '获得30点格挡。抽牌至手牌上限（10张）。' },
    ultimateEffect: { type: 'block_draw', value: 30 }, hero: 'neutral',
  },
  {
    id: 'tyr', name: { en: 'Tyr', zh: '提尔' }, preferredType: 'attack', favorThreshold: 6,
    ultimateName: { en: 'Sacred Duel', zh: '神圣决斗' },
    ultimateDescription: { en: 'Deal 35 damage to all enemies.', zh: '对所有敌人造成35点伤害（受易伤加成，受格挡减免）。' },
    ultimateEffect: { type: 'damage_all', value: 35 }, hero: 'neutral',
  },
  {
    id: 'heimdallr', name: { en: 'Heimdallr', zh: '海姆达尔' }, preferredType: 'power', favorThreshold: 7,
    ultimateName: { en: "Gjallarhorn's Call", zh: '加拉尔号角' },
    ultimateDescription: { en: 'Gain 4 Strength and 4 Dexterity this combat.', zh: '本场战斗永久获得4点力量与4点敏捷。' },
    ultimateEffect: { type: 'strength_buff', value: 4 }, hero: 'neutral',
  },
  // ═══════════ Neutral Gods (Cthulhu Mythos) ═══════════
  {
    id: 'cthulhu_god', name: { en: 'Cthulhu', zh: '克苏鲁' }, preferredType: 'power', favorThreshold: 8,
    ultimateName: { en: 'Call of the Deep', zh: '深渊呼唤' },
    ultimateDescription: { en: 'Deal 40 damage to all enemies.', zh: '对所有敌人造成40点伤害（受易伤加成，受格挡减免）。' },
    ultimateEffect: { type: 'damage_all', value: 40 }, hero: 'neutral',
  },
  {
    id: 'azathoth', name: { en: 'Azathoth', zh: '阿撒托斯' }, preferredType: 'attack', favorThreshold: 7,
    ultimateName: { en: 'Nuclear Chaos', zh: '核融混沌' },
    ultimateDescription: { en: 'Deal 50 damage to all enemies.', zh: '对所有敌人造成50点伤害（受易伤加成，受格挡减免）。' },
    ultimateEffect: { type: 'damage_all', value: 50 }, hero: 'neutral',
  },
  {
    id: 'nyarlathotep', name: { en: 'Nyarlathotep', zh: '奈亚拉托提普' }, preferredType: 'skill', favorThreshold: 6,
    ultimateName: { en: 'Thousand Masks', zh: '千面之神' },
    ultimateDescription: { en: 'Gain 20 Block. Draw until hand is full.', zh: '获得20点格挡。抽牌至手牌上限（10张）。' },
    ultimateEffect: { type: 'block_draw', value: 20 }, hero: 'neutral',
  },
  // ═══════════ Neutral Gods (Greek - additional) ═══════════
  {
    id: 'nike', name: { en: 'Nike', zh: '尼刻' }, preferredType: 'attack', favorThreshold: 6,
    ultimateName: { en: 'Winged Victory', zh: '胜利之翼' },
    ultimateDescription: { en: 'Deal 20 damage to all enemies.', zh: '对所有敌人造成20点伤害（受易伤加成，受格挡减免）。' },
    ultimateEffect: { type: 'damage_all', value: 20 }, hero: 'neutral',
  },
  {
    id: 'hephaestus', name: { en: 'Hephaestus', zh: '赫菲斯托斯' }, preferredType: 'power', favorThreshold: 7,
    ultimateName: { en: 'Godforged Arsenal', zh: '神铸武库' },
    ultimateDescription: { en: 'Gain 5 Strength and 5 Dexterity this combat.', zh: '本场战斗永久获得5点力量与5点敏捷。' },
    ultimateEffect: { type: 'strength_buff', value: 5 }, hero: 'neutral',
  },
  {
    id: 'hermes', name: { en: 'Hermes', zh: '赫尔墨斯' }, preferredType: 'skill', favorThreshold: 4,
    ultimateName: { en: 'Winged Sandals', zh: '飞鞋之速' },
    ultimateDescription: { en: 'Gain 15 Block. Draw until hand is full.', zh: '获得15点格挡。抽牌至手牌上限（10张）。' },
    ultimateEffect: { type: 'block_draw', value: 15 }, hero: 'neutral',
  },
  // ═══════════ Neutral Gods (Greek Underworld) ═══════════
  {
    id: 'hecate', name: { en: 'Hecate', zh: '赫卡忒' }, preferredType: 'power', favorThreshold: 7,
    ultimateName: { en: 'Triple Crossroads', zh: '三叉路口' },
    ultimateDescription: { en: 'Deal 30 damage to all enemies.', zh: '对所有敌人造成30点伤害（受易伤加成，受格挡减免）。' },
    ultimateEffect: { type: 'damage_all', value: 30 }, hero: 'neutral',
  },
  {
    id: 'nyx', name: { en: 'Nyx', zh: '倪克斯' }, preferredType: 'skill', favorThreshold: 6,
    ultimateName: { en: 'Primordial Night', zh: '原初之夜' },
    ultimateDescription: { en: 'Apply 4 Weak to all enemies.', zh: '对所有敌人施加4层虚弱（减少敌人造成的伤害）。' },
    ultimateEffect: { type: 'debuff_all', statusToApply: 'weak', statusAmount: 4 }, hero: 'neutral',
  },
  {
    id: 'circe', name: { en: 'Circe', zh: '喀耳刻' }, preferredType: 'power', favorThreshold: 6,
    ultimateName: { en: 'Transform Essence', zh: '本质转化' },
    ultimateDescription: { en: 'Gain 3 Strength and 3 Dexterity this combat.', zh: '本场战斗永久获得3点力量与3点敏捷。' },
    ultimateEffect: { type: 'strength_buff', value: 3 }, hero: 'neutral',
  },
  // ═══════════ Neutral Gods (Norse Underworld) ═══════════
  {
    id: 'hel', name: { en: 'Hel', zh: '赫尔' }, preferredType: 'attack', favorThreshold: 6,
    ultimateName: { en: 'Goddess of Death', zh: '死亡女神' },
    ultimateDescription: { en: 'Deal 25 damage to all enemies.', zh: '对所有敌人造成25点伤害（受易伤加成，受格挡减免）。' },
    ultimateEffect: { type: 'damage_all', value: 25 }, hero: 'neutral',
  },
  {
    id: 'fenrir_god', name: { en: 'Fenrir', zh: '芬里尔' }, preferredType: 'attack', favorThreshold: 7,
    ultimateName: { en: 'Ragnarok Fang', zh: '诸神黄昏之牙' },
    ultimateDescription: { en: 'Deal 45 damage to all enemies.', zh: '对所有敌人造成45点伤害（受易伤加成，受格挡减免）。' },
    ultimateEffect: { type: 'damage_all', value: 45 }, hero: 'neutral',
  },
  {
    id: 'jormungandr_god', name: { en: 'Jörmungandr', zh: '耶梦加得' }, preferredType: 'skill', favorThreshold: 6,
    ultimateName: { en: 'World Serpent Coil', zh: '世界蛇缠' },
    ultimateDescription: { en: 'Apply 3 Weak to all enemies.', zh: '对所有敌人施加3层虚弱（减少敌人造成的伤害）。' },
    ultimateEffect: { type: 'debuff_all', statusToApply: 'weak', statusAmount: 3 }, hero: 'neutral',
  },
  // ═══════════ Neutral Gods (Daoist) ═══════════
  {
    id: 'yuanshi', name: { en: 'Yuanshi Tianzun', zh: '元始天尊' }, preferredType: 'power', favorThreshold: 8,
    ultimateName: { en: 'Primordial Origin', zh: '元始无极' },
    ultimateDescription: { en: 'Gain 6 Strength and 6 Dexterity this combat.', zh: '本场战斗永久获得6点力量与6点敏捷。' },
    ultimateEffect: { type: 'strength_buff', value: 6 }, hero: 'neutral',
  },
  {
    id: 'taishang', name: { en: 'Taishang Laojun', zh: '太上老君' }, preferredType: 'skill', favorThreshold: 5,
    ultimateName: { en: 'Golden Elixir', zh: '金丹妙药' },
    ultimateDescription: { en: 'Heal 50 HP. Gain 10 Block.', zh: '回复50点生命，获得10点格挡。' },
    ultimateEffect: { type: 'heal', value: 50, blockValue: 10 }, hero: 'neutral',
  },
  {
    id: 'xiwangmu', name: { en: 'Xiwangmu', zh: '西王母' }, preferredType: 'power', favorThreshold: 7,
    ultimateName: { en: 'Peach of Immortality', zh: '蟠桃仙果' },
    ultimateDescription: { en: 'Heal 30 HP. Gain 2 Strength and 2 Dexterity.', zh: '回复30点生命。获得2点力量与2点敏捷。' },
    ultimateEffect: { type: 'strength_buff', value: 2, healValue: 30 }, hero: 'neutral',
  },
  // ═══════════ Neutral Gods (Buddhist) ═══════════
  {
    id: 'dizang', name: { en: 'Kshitigarbha', zh: '地藏菩萨' }, preferredType: 'power', favorThreshold: 8,
    ultimateName: { en: 'Hell-Vow', zh: '地狱不空誓不成佛' },
    ultimateDescription: { en: 'Heal 40 HP.', zh: '回复40点生命。' },
    ultimateEffect: { type: 'heal', value: 40 }, hero: 'neutral',
  },
  {
    id: 'mile', name: { en: 'Maitreya', zh: '弥勒菩萨' }, preferredType: 'skill', favorThreshold: 5,
    ultimateName: { en: 'Future Buddha Smile', zh: '未来佛之笑' },
    ultimateDescription: { en: 'Heal 15 HP. Gain 20 Block.', zh: '回复15点生命，获得20点格挡。' },
    ultimateEffect: { type: 'heal', value: 15, blockValue: 20 }, hero: 'neutral',
  },
  {
    id: 'weituo', name: { en: 'Skanda', zh: '韦陀菩萨' }, preferredType: 'attack', favorThreshold: 6,
    ultimateName: { en: 'Vajra Strike', zh: '金刚降魔杵' },
    ultimateDescription: { en: 'Deal 35 damage to all enemies.', zh: '对所有敌人造成35点伤害（受易伤加成，受格挡减免）。' },
    ultimateEffect: { type: 'damage_all', value: 35 }, hero: 'neutral',
  },
  // ═══════════ Zeus-specific Gods ═══════════
  {
    id: 'nezha', name: { en: 'Nezha', zh: '哪吒' }, preferredType: 'attack', favorThreshold: 6,
    ultimateName: { en: 'Fire-Tipped Spear', zh: '火尖枪' },
    ultimateDescription: { en: 'Deal 20 damage to all enemies.', zh: '对所有敌人造成20点伤害（受易伤加成，受格挡减免）。' },
    ultimateEffect: { type: 'damage_all', value: 20 }, hero: 'zeus',
  },
  {
    id: 'guanyin', name: { en: 'Guanyin', zh: '观音' }, preferredType: 'skill', favorThreshold: 5,
    ultimateName: { en: 'Compassionate Mercy', zh: '慈悲为怀' },
    ultimateDescription: { en: 'Heal 30 HP. Gain 15 Block.', zh: '回复30点生命，获得15点格挡。' },
    ultimateEffect: { type: 'heal', value: 30, blockValue: 15 }, hero: 'zeus',
  },
  // ═══════════ Wukong-specific Gods ═══════════
  {
    id: 'longwang', name: { en: 'Dragon King', zh: '龙王' }, preferredType: 'power', favorThreshold: 5,
    ultimateName: { en: "Dragon King's Flood", zh: '龙王之洪' },
    ultimateDescription: { en: 'Apply 3 Weak to all enemies.', zh: '对所有敌人施加3层虚弱（减少敌人造成的伤害）。' },
    ultimateEffect: { type: 'debuff_all', statusToApply: 'weak', statusAmount: 3 }, hero: 'wukong',
  },
  // ═══════════ Ra-specific Gods (Egyptian) ═══════════
  {
    id: 'ra_god', name: { en: 'Ra', zh: '拉' }, preferredType: 'attack', favorThreshold: 6,
    ultimateName: { en: 'Solar Barque', zh: '太阳船' },
    ultimateDescription: { en: 'Deal 35 damage to all enemies.', zh: '对所有敌人造成35点伤害（受易伤加成，受格挡减免）。太阳神拉以日光之舟焚烧一切黑暗。' },
    ultimateEffect: { type: 'damage_all', value: 35 }, hero: 'ra',
  },
  {
    id: 'anubis', name: { en: 'Anubis', zh: '阿努比斯' }, preferredType: 'skill', favorThreshold: 5,
    ultimateName: { en: 'Judgment of the Dead', zh: '亡灵审判' },
    ultimateDescription: { en: 'Heal 25 HP. Gain 15 Block.', zh: '回复25点生命，获得15点格挡。亡灵守护神阿努比斯以真理之羽称量你的灵魂。' },
    ultimateEffect: { type: 'heal', value: 25, blockValue: 15 }, hero: 'ra',
  },
  {
    id: 'isis', name: { en: 'Isis', zh: '伊西斯' }, preferredType: 'power', favorThreshold: 7,
    ultimateName: { en: 'Wings of Isis', zh: '伊西斯之翼' },
    ultimateDescription: { en: 'Gain 4 Strength and 4 Dexterity this combat.', zh: '本场战斗永久获得4点力量与4点敏捷。魔法女神伊西斯张开双翼庇护信徒。' },
    ultimateEffect: { type: 'strength_buff', value: 4 }, hero: 'ra',
  },
];
