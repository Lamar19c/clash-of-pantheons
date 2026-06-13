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
    id: 'shadow_strike', name: { en: 'Shadow Strike', zh: '分身一击' }, type: 'attack', cost: 1, damage: 7, nextTurnEnergy: 1,
    description: { en: 'Deal 7 damage. Next turn, gain 1 Energy.', zh: '造成7点伤害。下回合获得1点能量。' },
    rarity: 'uncommon', hero: 'wukong', upgrade: { damage: 10 },
    flavor: { en: 'A strike from everywhere.', zh: '无处不在的一击。' },
  },
  {
    id: 'immortal_peach', name: { en: 'Immortal Peach', zh: '仙桃' }, type: 'skill', cost: 1, heal: 8, block: 5,
    description: { en: 'Heal 8 HP. Gain 5 Block.', zh: '回复8点生命。获得5点格挡。' },
    rarity: 'uncommon', hero: 'wukong', upgrade: { block: 7, heal: 10 },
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
    id: 'ambrosia_drop', name: { en: 'Ambrosia Drop', zh: '神露滴' }, type: 'skill', cost: 1, block: 6, heal: 3,
    description: { en: 'Gain 6 Block. Heal 3 HP.', zh: '获得6点格挡，回复3点生命。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { block: 9, heal: 5 },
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
    id: 'meditation', name: { en: 'Meditation', zh: '冥想' }, type: 'skill', cost: 1, block: 5, nextTurnEnergy: 1,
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
  // ═══════════════════ EXPANDED CARDS ═══════════════════
  // ── Zeus Expanded ──
  {
    id: 'thunderstorm', name: { en: 'Thunderstorm', zh: '雷暴' }, type: 'attack', cost: 2, damage: 7,
    description: { en: 'Deal 7 damage to ALL enemies twice.', zh: '对所有敌人造成7点伤害两次。' }, rarity: 'uncommon', hero: 'zeus',
    upgrade: { damage: 10 }, flavor: { en: 'The heavens rage.', zh: '天穹震怒。' },
  },
  {
    id: 'kings_decree', name: { en: "King's Decree", zh: '神王敕令' }, type: 'skill', cost: 1, block: 7,
    description: { en: 'Gain 7 Block. Gain 1 Energy next turn.', zh: '获得7点格挡，下回合+1能量。' }, rarity: 'uncommon', hero: 'zeus',
    upgrade: { block: 10 }, flavor: { en: 'The king commands.', zh: '神王下令。' },
  },
  {
    id: 'eagle_strike', name: { en: 'Eagle Strike', zh: '鹰击' }, type: 'attack', cost: 1, damage: 9,
    description: { en: 'Deal 9 damage. Apply 1 Vulnerable.', zh: '造成9点伤害，施加1层易伤。' }, rarity: 'common', hero: 'zeus',
    upgrade: { damage: 12 }, flavor: { en: 'His eagles never miss.', zh: '他的神鹰从不失手。' },
  },
  {
    id: 'stormcaller', name: { en: 'Stormcaller', zh: '风暴召唤' }, type: 'power', cost: 2,
    description: { en: 'Whenever you play a Skill, deal 3 damage to a random enemy.', zh: '每打出一张技能牌，对随机敌人造成3点伤害。' },
    rarity: 'uncommon', hero: 'zeus', upgrade: { cost: 1 }, flavor: { en: 'The storm answers his call.', zh: '风暴回应他的召唤。' },
  },
  {
    id: 'olympian_fury', name: { en: 'Olympian Fury', zh: '奥林匹斯之怒' }, type: 'attack', cost: 3, damage: 28,
    description: { en: 'Deal 28 damage. Exhaust.', zh: '造成28点伤害。消耗。' }, rarity: 'rare', hero: 'zeus',
    upgrade: { damage: 36 }, flavor: { en: 'The wrath of Olympus.', zh: '奥林匹斯的怒火。' },
  },
  {
    id: 'cloud_chariot', name: { en: 'Cloud Chariot', zh: '云车' }, type: 'skill', cost: 1, block: 5, draw: 1,
    description: { en: 'Gain 5 Block. Draw 1 card.', zh: '获得5点格挡，抽1张牌。' }, rarity: 'common', hero: 'zeus',
    upgrade: { block: 7, draw: 2 }, flavor: { en: 'Ride the clouds.', zh: '腾云驾雾。' },
  },
  {
    id: 'master_bolt', name: { en: 'Master Bolt', zh: '主神之雷' }, type: 'attack', cost: 2, damage: 16,
    description: { en: 'Deal 16 damage. Apply 1 Weak.', zh: '造成16点伤害，施加1层虚弱。' }, rarity: 'uncommon', hero: 'zeus',
    upgrade: { damage: 21 }, flavor: { en: 'The most powerful bolt.', zh: '最强大的雷电。' },
  },

  // ── Wukong Expanded ──
  {
    id: 'ruyi_bang', name: { en: 'Ruyi Jingu Bang', zh: '如意金箍棒' }, type: 'attack', cost: 2, damage: 18,
    description: { en: 'Deal 18 damage. Scales with Strength.', zh: '造成18点伤害，随力量成长。' }, rarity: 'uncommon', hero: 'wukong',
    upgrade: { damage: 24 }, flavor: { en: 'The pillar that holds the ocean.', zh: '定海神针。' },
  },
  {
    id: 'fire_eyes', name: { en: 'Fiery Golden Eyes', zh: '火眼金睛' }, type: 'power', cost: 1,
    description: { en: 'Whenever you draw a card, gain 1 Block.', zh: '每抽一张牌获得1点格挡。' }, rarity: 'uncommon', hero: 'wukong',
    upgrade: { cost: 0 }, flavor: { en: 'Nothing escapes his gaze.', zh: '火眼金睛，无所遁形。' },
  },
  {
    id: 'hair_clones', name: { en: 'Hair Clones', zh: '毫毛分身' }, type: 'skill', cost: 1, block: 4,
    description: { en: 'Gain 4 Block. Play the top card of your draw pile.', zh: '获得4点格挡。打出牌堆顶的一张牌。' },
    rarity: 'rare', hero: 'wukong', upgrade: { block: 6 }, flavor: { en: 'A hundred clones from a single hair.', zh: '一根毫毛，百个分身。' },
  },
  {
    id: 'somersault_kick', name: { en: 'Somersault Kick', zh: '筋斗踢' }, type: 'attack', cost: 1, damage: 7, block: 3,
    description: { en: 'Deal 7 damage. Gain 3 Block.', zh: '造成7点伤害，获得3点格挡。' }, rarity: 'common', hero: 'wukong',
    upgrade: { damage: 10, block: 5 }, flavor: { en: 'Flipping through the air.', zh: '空中翻腾。' },
  },
  {
    id: 'peach_garden', name: { en: 'Peach Garden', zh: '蟠桃园' }, type: 'skill', cost: 1, heal: 10,
    description: { en: 'Heal 10 HP. Exhaust.', zh: '回复10点生命。消耗。' }, rarity: 'uncommon', hero: 'wukong',
    upgrade: { cost: 0, heal: 14 }, flavor: { en: 'Stolen from the celestial garden.', zh: '偷自蟠桃园。' },
  },
  {
    id: 'monkey_king_rage', name: { en: 'Monkey King Rage', zh: '大圣之怒' }, type: 'attack', cost: 3, damage: 24,
    description: { en: 'Deal 24 damage. Gain 2 Strength this combat.', zh: '造成24点伤害，本场战斗获得2点力量。' },
    rarity: 'rare', hero: 'wukong', upgrade: { damage: 30 }, flavor: { en: 'Heaven trembles.', zh: '天庭颤抖。' },
  },
  {
    id: 'quick_strike', name: { en: 'Quick Strike', zh: '迅击' }, type: 'attack', cost: 0, damage: 4,
    description: { en: 'Deal 4 damage.', zh: '造成4点伤害。' }, rarity: 'uncommon', hero: 'wukong',
    upgrade: { damage: 6 }, flavor: { en: 'Too fast to see.', zh: '快如闪电。' },
  },

  // ── Neutral Expanded ──
  {
    id: 'war_cry', name: { en: 'War Cry', zh: '战吼' }, type: 'skill', cost: 0,
    description: { en: 'Gain 2 Strength this turn.', zh: '本回合获得2点力量。' }, rarity: 'uncommon', hero: 'neutral',
    upgrade: { cost: 0 }, flavor: { en: 'A cry that shakes the battlefield.', zh: '震撼战场的怒吼。' },
  },
  {
    id: 'iron_wall', name: { en: 'Iron Wall', zh: '铁壁' }, type: 'skill', cost: 2, block: 15,
    description: { en: 'Gain 15 Block.', zh: '获得15点格挡。' }, rarity: 'common', hero: 'neutral',
    upgrade: { block: 20 }, flavor: { en: 'An unbreakable defense.', zh: '坚不可摧的防御。' },
  },
  {
    id: 'divine_smite', name: { en: 'Divine Smite', zh: '神圣惩戒' }, type: 'attack', cost: 2, damage: 12,
    description: { en: 'Deal 12 damage. If enemy has Vulnerable, deal 18 instead.', zh: '造成12点伤害。若敌人有易伤则造成18点。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { damage: 16 }, flavor: { en: 'Judgment falls.', zh: '审判降临。' },
  },
  {
    id: 'adrenaline', name: { en: 'Adrenaline', zh: '肾上腺素' }, type: 'skill', cost: 0,
    description: { en: 'Gain 1 Energy. Draw 2 cards. Exhaust.', zh: '获得1点能量，抽2张牌。消耗。' },
    rarity: 'rare', hero: 'neutral', upgrade: { draw: 3 }, flavor: { en: 'A surge of divine power.', zh: '神圣力量的涌动。' },
  },
  {
    id: 'phantom_blade', name: { en: 'Phantom Blade', zh: '幻影之刃' }, type: 'attack', cost: 1, damage: 5,
    description: { en: 'Deal 5 damage. Apply 1 Weak. Apply 1 Vulnerable.', zh: '造成5点伤害，施加1层虚弱和1层易伤。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { damage: 8 }, flavor: { en: 'A blade that cuts body and soul.', zh: '斩身亦斩魂。' },
  },
  {
    id: 'guardian_angel', name: { en: 'Guardian Angel', zh: '守护天使' }, type: 'power', cost: 1,
    description: { en: 'At the start of each turn, gain 3 Block.', zh: '每回合开始时获得3点格挡。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { cost: 0 }, flavor: { en: 'Protected by the divine.', zh: '神明护佑。' },
  },
  {
    id: 'curse_of_fear', name: { en: 'Curse of Fear', zh: '恐惧诅咒' }, type: 'curse', cost: 0,
    description: { en: 'Unplayable. At end of turn, lose 1 Strength.', zh: '无法打出。回合结束时失去1点力量。' },
    rarity: 'common', hero: 'neutral', upgrade: {}, flavor: { en: 'Fear grips your heart.', zh: '恐惧攫住你的心。' },
  },
  {
    id: 'blood_sacrifice', name: { en: 'Blood Sacrifice', zh: '血祭' }, type: 'skill', cost: 0,
    description: { en: 'Lose 5 HP. Gain 2 Energy.', zh: '失去5点生命，获得2点能量。' }, rarity: 'uncommon', hero: 'neutral',
    upgrade: { cost: 0 }, flavor: { en: 'Power demands sacrifice.', zh: '力量需要牺牲。' },
  },
  {
    id: 'execution', name: { en: 'Execution', zh: '处决' }, type: 'attack', cost: 2, damage: 10,
    description: { en: 'Deal 10 damage. Deals double if enemy HP is below 50%.', zh: '造成10点伤害。敌人生命低于50%时翻倍。' },
    rarity: 'rare', hero: 'neutral', upgrade: { damage: 14 }, flavor: { en: 'Finish them.', zh: '终结他们。' },
  },
  {
    id: 'mana_crystal', name: { en: 'Mana Crystal', zh: '法力水晶' }, type: 'power', cost: 1,
    description: { en: 'Gain 1 Energy at the start of each turn.', zh: '每回合开始时获得1点能量。' },
    rarity: 'rare', hero: 'neutral', upgrade: { cost: 0 }, flavor: { en: 'A crystal of pure power.', zh: '纯净力量的水晶。' },
  },
  {
    id: 'parry', name: { en: 'Parry', zh: '格挡反击' }, type: 'skill', cost: 1, block: 5,
    description: { en: 'Gain 5 Block. Deal 3 damage to a random enemy.', zh: '获得5点格挡，对随机敌人造成3点伤害。' },
    rarity: 'common', hero: 'neutral', upgrade: { block: 7, damage: 5 }, flavor: { en: 'Block and counter.', zh: '格挡并反击。' },
  },
  // ═══════════════════ COMBO CARDS ═══════════════════
  {
    id: 'chain_lightning', name: { en: 'Chain Lightning', zh: '连锁闪电' }, type: 'attack', cost: 1, damage: 5,
    description: { en: 'Deal 5 damage. COMBO: If you played a Skill this turn, deal 10 instead.', zh: '造成5点伤害。连击：本回合打出过技能牌则改为10点。' },
    rarity: 'uncommon', hero: 'zeus', upgrade: { damage: 7 },
    flavor: { en: 'Lightning arcs between foes.', zh: '闪电在敌人之间跳跃。' },
    combo: { condition: 'played_skill_this_turn', conditionText: { en: 'Played a Skill this turn', zh: '本回合打出过技能牌' },
      bonusDamage: 5, extraDescription: { en: 'COMBO: Lightning arcs! +5 damage!', zh: '连击：闪电连锁！+5伤害！' } },
  },
  {
    id: 'finishing_blow', name: { en: 'Finishing Blow', zh: '终结一击' }, type: 'attack', cost: 2, damage: 14,
    description: { en: 'Deal 14 damage. COMBO: If enemy HP < 30%, double damage.', zh: '造成14点伤害。连击：敌人生命低于30%时伤害翻倍。' },
    rarity: 'rare', hero: 'neutral', upgrade: { damage: 18 },
    flavor: { en: 'End it decisively.', zh: '果断终结。' },
    combo: { condition: 'enemy_hp_below_30', conditionText: { en: 'Enemy HP below 30%', zh: '敌人生命低于30%' },
      bonusDamage: 14, extraDescription: { en: 'COMBO: FINISH HIM! Double damage!', zh: '连击：终结！伤害翻倍！' } },
  },
  {
    id: 'desperate_guard', name: { en: 'Desperate Guard', zh: '绝境防御' }, type: 'skill', cost: 1, block: 6,
    description: { en: 'Gain 6 Block. COMBO: If HP < 50%, gain 15 Block instead.', zh: '获得6点格挡。连击：生命低于50%时获得15点。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { block: 8 },
    flavor: { en: 'When hope seems lost.', zh: '希望渺茫之时。' },
    combo: { condition: 'hp_below_50', conditionText: { en: 'HP below 50%', zh: '生命低于50%' },
      bonusBlock: 9, extraDescription: { en: 'COMBO: Desperate times! +9 Block!', zh: '连击：绝境求生！+9格挡！' } },
  },
  {
    id: 'combo_strike', name: { en: 'Combo Strike', zh: '连击' }, type: 'attack', cost: 1, damage: 4,
    description: { en: 'Deal 4 damage. COMBO: If last card was an Attack, deal 12 damage.', zh: '造成4点伤害。连击：上一张为攻击牌时造成12点。' },
    rarity: 'common', hero: 'wukong', upgrade: { damage: 6 },
    flavor: { en: 'One blow follows another.', zh: '一击接一击。' },
    combo: { condition: 'last_card_was_attack', conditionText: { en: 'Last card was an Attack', zh: '上一张为攻击牌' },
      bonusDamage: 8, extraDescription: { en: 'COMBO: Rapid strikes! +8 damage!', zh: '连击：疾风骤雨！+8伤害！' } },
  },
  {
    id: 'punish', name: { en: 'Punish', zh: '惩戒' }, type: 'attack', cost: 2, damage: 10,
    description: { en: 'Deal 10 damage. COMBO: If enemy has Vulnerable, deal 20 damage.', zh: '造成10点伤害。连击：敌人有易伤时造成20点。' },
    rarity: 'uncommon', hero: 'zeus', upgrade: { damage: 14 },
    flavor: { en: 'Exploit their weakness.', zh: '趁虚而入。' },
    combo: { condition: 'enemy_has_vulnerable', conditionText: { en: 'Enemy has Vulnerable', zh: '敌人有易伤' },
      bonusDamage: 10, extraDescription: { en: 'COMBO: Punished! +10 damage!', zh: '连击：惩戒！+10伤害！' } },
  },
  {
    id: 'momentum', name: { en: 'Momentum', zh: '势如破竹' }, type: 'skill', cost: 1, block: 5, draw: 1,
    description: { en: 'Gain 5 Block, Draw 1. COMBO: 3+ attacks this turn → +8 Block and +2 Draw.', zh: '获得5格挡，抽1张。连击：本回合3+攻击→+8格挡+2抽牌。' },
    rarity: 'rare', hero: 'wukong', upgrade: { block: 7 },
    flavor: { en: 'The rhythm of battle.', zh: '战斗的节奏。' },
    combo: { condition: 'played_3_attacks', conditionText: { en: 'Played 3+ Attacks this turn', zh: '本回合打出3+攻击牌' },
      bonusBlock: 8, bonusDraw: 2, extraDescription: { en: 'COMBO: Unstoppable momentum!', zh: '连击：势不可挡！' } },
  },
  {
    id: 'shield_bash', name: { en: 'Shield Bash', zh: '盾击' }, type: 'attack', cost: 1, damage: 3, block: 5,
    description: { en: 'Deal 3 damage, gain 5 Block. COMBO: If you have Block, +8 damage.', zh: '造成3点伤害，获得5格挡。连击：有格挡时+8伤害。' },
    rarity: 'common', hero: 'neutral', upgrade: { damage: 5, block: 7 },
    flavor: { en: 'The best defense is offense.', zh: '最好的防御是进攻。' },
    combo: { condition: 'has_block', conditionText: { en: 'You have Block', zh: '你有格挡' },
      bonusDamage: 8, extraDescription: { en: 'COMBO: Shield charge! +8 damage!', zh: '连击：盾牌冲锋！+8伤害！' } },
  },
  // ═══════════════════ ENERGY CARDS ═══════════════════
  {
    id: 'energy_surge', name: { en: 'Energy Surge', zh: '能量涌动' }, type: 'skill', energyGain: 1, draw: 1, cost: 0,
    description: { en: 'Gain 1 Energy. Draw 1 card. Exhaust.', zh: '获得1点能量。抽1张牌。消耗。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { draw: 2 },
    flavor: { en: 'A sudden rush of power.', zh: '力量的突然涌动。' },
  },
  {
    id: 'divine_vigor', name: { en: 'Divine Vigor', zh: '神赐活力' }, type: 'skill', energyGain: 2, hpLoss: 3, cost: 0,
    description: { en: 'Gain 2 Energy. Lose 3 HP.', zh: '获得2点能量。失去3点生命。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { energyGain: 3 },
    flavor: { en: 'Power at a price.', zh: '力量是有代价的。' },
  },
  {
    id: 'blood_offering', name: { en: 'Blood Offering', zh: '血祭供奉' }, type: 'skill', energyGain: 2, hpLoss: 5, draw: 2, cost: 0,
    description: { en: 'Lose 5 HP. Gain 2 Energy. Draw 2 cards. Exhaust.', zh: '失去5点生命。获得2点能量。抽2张牌。消耗。' },
    rarity: 'rare', hero: 'neutral', upgrade: { draw: 3, energyGain: 3 },
    flavor: { en: 'The gods demand sacrifice.', zh: '神明要求献祭。' },
  },
  {
    id: 'inner_focus', name: { en: 'Inner Focus', zh: '凝神' }, type: 'skill', nextTurnEnergy: 1, draw: 1, cost: 0,
    description: { en: 'Next turn, gain 1 Energy. Draw 1 card.', zh: '下回合获得1点能量。抽1张牌。' },
    rarity: 'common', hero: 'neutral', upgrade: { draw: 2 },
    flavor: { en: 'Focus the mind.', zh: '集中精神。' },
  },
  {
    id: 'second_wind', name: { en: 'Second Wind', zh: '重振旗鼓' }, type: 'skill', energyGain: 1, block: 4, cost: 0,
    description: { en: 'Gain 1 Energy. Gain 4 Block.', zh: '获得1点能量。获得4点格挡。' },
    rarity: 'common', hero: 'zeus', upgrade: { block: 6 },
    flavor: { en: 'The battle is not over.', zh: '战斗尚未结束。' },
  },
  {
    id: 'tricksters_cunning', name: { en: "Trickster's Cunning", zh: '猴王诡计' }, type: 'skill', energyGain: 1, cost: 0,
    description: { en: 'Gain 1 Energy. Apply 1 Vulnerable to an enemy.', zh: '获得1点能量。对敌人施加1层易伤。' },
    rarity: 'common', hero: 'wukong', upgrade: { cost: 0 },
    flavor: { en: 'Outsmart your foes.', zh: '智取敌人。' },
  },
  // ═══════════ New Cards for Expanded Heroes ═══════════
  {
    id: 'soul_drain', name: { en: 'Soul Drain', zh: '灵魂吸取' }, type: 'attack', damage: 8, heal: 4, cost: 1,
    description: { en: 'Deal 8 damage. Heal 4 HP.', zh: '造成8点伤害，回复4点生命。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { damage: 11, heal: 6 },
    flavor: { en: 'The void feeds on life.', zh: '虚空以生命为食。' },
  },
  {
    id: 'void_gaze', name: { en: 'Void Gaze', zh: '虚空凝视' }, type: 'skill', block: 8, draw: 2, cost: 1,
    description: { en: 'Gain 8 Block. Draw 2 cards.', zh: '获得8点格挡，抽2张牌。' },
    rarity: 'common', hero: 'neutral', upgrade: { block: 11, draw: 3 },
    flavor: { en: 'Peer into the abyss.', zh: '凝视深渊。' },
  },
  {
    id: 'eldritch_sigil', name: { en: 'Eldritch Sigil', zh: '异界符文' }, type: 'power', cost: 2,
    description: { en: 'At the start of each turn, gain 2 Strength.', zh: '每回合开始时，获得2点力量。' },
    rarity: 'rare', hero: 'neutral', upgrade: { cost: 1 },
    flavor: { en: 'An ancient symbol of power.', zh: '古老的权力之符。' },
  },
  {
    id: 'heroic_resolve', name: { en: 'Heroic Resolve', zh: '英雄气概' }, type: 'skill', block: 12, cost: 2,
    description: { en: 'Gain 12 Block. If HP < 50%, gain 20 Block instead.', zh: '获得12点格挡。若生命低于50%，改为获得20点格挡。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { block: 16 },
    flavor: { en: 'True heroes never falter.', zh: '真正的英雄从不退缩。' },
  },
  {
    id: 'olympian_fury', name: { en: 'Olympian Fury', zh: '奥林匹斯之怒' }, type: 'attack', damage: 18, cost: 2,
    description: { en: 'Deal 18 damage. Gain 1 Strength.', zh: '造成18点伤害，获得1点力量。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { damage: 24 },
    flavor: { en: 'The fury of the gods.', zh: '众神的愤怒。' },
  },
  {
    id: 'shadow_step', name: { en: 'Shadow Step', zh: '暗影步' }, type: 'skill', block: 6, draw: 1, cost: 1,
    description: { en: 'Gain 6 Block. Draw 1 card. Next card costs 0.', zh: '获得6点格挡，抽1张牌。下一张牌费用为0。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { block: 9, draw: 2 },
    flavor: { en: 'Vanish into the shadows.', zh: '消失在暗影中。' },
  },
  {
    id: 'chaos_rift', name: { en: 'Chaos Rift', zh: '混沌裂隙' }, type: 'power', cost: 1,
    description: { en: 'Each turn, random enemy loses 3 HP.', zh: '每回合，随机敌人失去3点生命。' },
    rarity: 'rare', hero: 'neutral', upgrade: { cost: 0 },
    flavor: { en: 'Reality unravels.', zh: '现实在崩塌。' },
  },
  {
    id: 'heavenly_ward', name: { en: 'Heavenly Ward', zh: '天师护符' }, type: 'skill', block: 10, cost: 1,
    description: { en: 'Gain 10 Block. Remove 1 debuff.', zh: '获得10点格挡，移除1个负面效果。' },
    rarity: 'common', hero: 'neutral', upgrade: { block: 14 },
    flavor: { en: 'Wards off evil spirits.', zh: '驱邪避凶。' },
  },
  {
    id: 'talisman_burn', name: { en: 'Talisman Burn', zh: '符箓焚烧' }, type: 'attack', damage: 14, cost: 2,
    description: { en: 'Deal 14 damage. Apply 2 Vulnerable.', zh: '造成14点伤害，施加2层易伤。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { damage: 18 },
    flavor: { en: 'Burn the talisman, release the power.', zh: '焚符请神，灵力释放。' },
  },
  {
    id: 'dao_harmony', name: { en: 'Dao Harmony', zh: '道法自然' }, type: 'power', cost: 1,
    description: { en: 'At the start of each turn, gain 1 Energy if you have no debuffs.', zh: '每回合开始时，若没有负面效果，获得1点能量。' },
    rarity: 'rare', hero: 'neutral', upgrade: { cost: 0 },
    flavor: { en: 'Flow with the Dao.', zh: '道法自然，无为而治。' },
  },
  {
    id: 'healing_light', name: { en: 'Healing Light', zh: '佛光普照' }, type: 'skill', heal: 8, block: 4, cost: 1,
    description: { en: 'Heal 8 HP. Gain 4 Block.', zh: '回复8点生命，获得4点格挡。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { heal: 12, block: 6 },
    flavor: { en: 'The Buddha\'s light heals all.', zh: '佛光普照，疗愈一切。' },
  },
  {
    id: 'sutra_chant', name: { en: 'Sutra Chant', zh: '诵经' }, type: 'skill', draw: 2, cost: 1,
    description: { en: 'Draw 2 cards. Reduce their cost by 1.', zh: '抽2张牌，其费用减少1点。' },
    rarity: 'common', hero: 'neutral', upgrade: { draw: 3 },
    flavor: { en: 'The scriptures bring clarity.', zh: '经文带来清明。' },
  },
  {
    id: 'fertility_aura', name: { en: 'Fertility Aura', zh: '丰饶光环' }, type: 'power', cost: 2,
    description: { en: 'At the start of each turn, heal 3 HP.', zh: '每回合开始时，回复3点生命。' },
    rarity: 'rare', hero: 'neutral', upgrade: { heal: 5 },
    flavor: { en: 'Life flourishes around you.', zh: '生命在你周围繁茂。' },
  },
  {
    id: 'summer_blade', name: { en: 'Summer Blade', zh: '盛夏之刃' }, type: 'attack', damage: 12, cost: 1,
    description: { en: 'Deal 12 damage. If enemy has debuff, deal 18 instead.', zh: '造成12点伤害。若敌人有负面效果，改为18点伤害。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { damage: 16 },
    flavor: { en: 'The sun\'s warmth becomes a weapon.', zh: '太阳的温暖化身为剑。' },
  },
  {
    id: 'curse_of_pain', name: { en: 'Curse of Pain', zh: '痛苦诅咒' }, type: 'attack', damage: 6, cost: 1,
    description: { en: 'Deal 6 damage. Apply 3 Poison.', zh: '造成6点伤害，施加3层中毒。' },
    rarity: 'common', hero: 'neutral', upgrade: { damage: 9 },
    flavor: { en: 'A gift wrapped in agony.', zh: '以痛苦包裹的礼物。' },
  },
  {
    id: 'dark_sacrifice', name: { en: 'Dark Sacrifice', zh: '暗黑献祭' }, type: 'skill', hpLoss: 5, energyGain: 3, cost: 0,
    description: { en: 'Lose 5 HP. Gain 3 Energy. Exhaust.', zh: '失去5点生命，获得3点能量。消耗。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { energyGain: 4 },
    flavor: { en: 'Blood for power.', zh: '以血换力。' },
  },
  {
    id: 'solar_blessing', name: { en: 'Solar Blessing', zh: '日轮祝福' }, type: 'skill', damage: 10, heal: 4, cost: 1,
    description: { en: 'Deal 10 damage. Heal 4 HP.', zh: '造成10点伤害，回复4点生命。' },
    rarity: 'uncommon', hero: 'neutral', upgrade: { damage: 14, heal: 6 },
    flavor: { en: 'The sun grants its power to the worthy.', zh: '太阳将力量赐予值得的人。' },
  },
  {
    id: 'witchs_brew', name: { en: "Witch's Brew", zh: '魔女之药' }, type: 'skill', heal: 6, block: 6, cost: 1,
    description: { en: 'Heal 6 HP. Gain 6 Block.', zh: '回复6点生命，获得6点格挡。' },
    rarity: 'common', hero: 'neutral', upgrade: { heal: 9, block: 9 },
    flavor: { en: 'A bubbling cauldron of restoration.', zh: '一锅咕噜冒泡的恢复药剂。' },
  },
  {
    id: 'divine_shield', name: { en: 'Divine Shield', zh: '神圣护盾' }, type: 'skill', block: 10, cost: 1,
    description: { en: 'Gain 10 Block. Draw 1 card.', zh: '获得10点格挡，抽1张牌。' },
    rarity: 'common', hero: 'neutral', upgrade: { block: 14, draw: 2 },
    flavor: { en: 'A shield forged by the gods.', zh: '众神锻造的盾牌。' },
  },
  {
    id: 'thunder_strike', name: { en: 'Thunder Strike', zh: '雷霆一击' }, type: 'attack', damage: 14, cost: 2,
    description: { en: 'Deal 14 damage. Apply 1 Vulnerable.', zh: '造成14点伤害，施加1层易伤。' },
    rarity: 'common', hero: 'neutral', upgrade: { damage: 19 },
    flavor: { en: 'The thunder answers your call.', zh: '雷霆回应你的召唤。' },
  },
];
