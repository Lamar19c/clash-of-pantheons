import type { AchievementDef } from '../types';

export const ALL_ACHIEVEMENTS: AchievementDef[] = [
  // ═══════════ Combat Achievements ═══════════
  { id: 'first_blood', name: { en: 'First Blood', zh: '初战告捷' }, icon: '⚔️', category: 'combat',
    description: { en: 'Win your first combat.', zh: '赢得第一场战斗。' } },
  { id: 'slayer_50', name: { en: 'Slayer', zh: '屠戮者' }, icon: '💀', category: 'combat',
    description: { en: 'Defeat 50 enemies.', zh: '击败50个敌人。' } },
  { id: 'devastator', name: { en: 'Devastator', zh: '毁灭者' }, icon: '🔥', category: 'combat',
    description: { en: 'Deal 100+ damage in a single turn.', zh: '单回合造成100点以上伤害。' } },
  { id: 'untouchable', name: { en: 'Untouchable', zh: '无伤通关' }, icon: '🛡️', category: 'combat',
    description: { en: 'Win a combat without taking any damage.', zh: '在不受到任何伤害的情况下赢得一场战斗。' } },
  { id: 'elite_hunter', name: { en: 'Elite Hunter', zh: '精英猎手' }, icon: '🏆', category: 'combat',
    description: { en: 'Defeat 10 elite enemies.', zh: '击败10个精英敌人。' } },

  // ═══════════ Collection Achievements ═══════════
  { id: 'collector_20', name: { en: 'Collector', zh: '收藏家' }, icon: '📦', category: 'collection',
    description: { en: 'Have 20+ cards in your deck.', zh: '牌组中有20张以上卡牌。' } },
  { id: 'relic_hunter', name: { en: 'Relic Hunter', zh: '遗物猎人' }, icon: '💎', category: 'collection',
    description: { en: 'Collect 8+ relics in one run.', zh: '单局收集8个以上遗物。' } },
  { id: 'divine_favor_max', name: { en: 'Divine Favor', zh: '神恩浩荡' }, icon: '✨', category: 'collection',
    description: { en: 'Max out favor with any god.', zh: '将任意神明的恩赐充满。' } },
  { id: 'ambrosia_500', name: { en: 'Ambrosia Hoarder', zh: '神露囤积者' }, icon: '💎', category: 'collection',
    description: { en: 'Accumulate 500 total ambrosia.', zh: '累计获得500神露。' } },

  // ═══════════ Hero-Specific Achievements ═══════════
  // Zeus
  { id: 'zeus_win', name: { en: 'King of Olympus', zh: '奥林匹斯之王' }, icon: '🦅', category: 'hero',
    description: { en: 'Win a run with Zeus.', zh: '使用宙斯赢得一局游戏。' } },
  { id: 'zeus_thunder', name: { en: 'Thunderstorm', zh: '雷暴降临' }, icon: '⚡', category: 'hero',
    description: { en: 'As Zeus, deal 150+ damage in a single turn.', zh: '使用宙斯，单回合造成150点以上伤害。' } },
  // Wukong
  { id: 'wukong_win', name: { en: 'Great Sage', zh: '齐天大圣' }, icon: '🐒', category: 'hero',
    description: { en: 'Win a run with Sun Wukong.', zh: '使用孙悟空赢得一局游戏。' } },
  { id: 'wukong_combo', name: { en: '72 Transformations', zh: '七十二变' }, icon: '🔄', category: 'hero',
    description: { en: 'As Wukong, trigger 10+ combos in one combat.', zh: '使用孙悟空，单场战斗触发10次以上连击。' } },
  // Cthulhu
  { id: 'cthulhu_win', name: { en: 'Great Old One', zh: '旧日支配者' }, icon: '🐙', category: 'hero',
    description: { en: 'Win a run with Cthulhu.', zh: '使用克苏鲁赢得一局游戏。' } },
  { id: 'cthulhu_madness', name: { en: 'Eldritch Madness', zh: '异界疯狂' }, icon: '🌀', category: 'hero',
    description: { en: 'As Cthulhu, have 5+ Strength in a combat.', zh: '使用克苏鲁，单场战斗中获得5点以上力量。' } },
  // Sigurd
  { id: 'sigurd_win', name: { en: 'Dragonslayer', zh: '屠龙者' }, icon: '🐉', category: 'hero',
    description: { en: 'Win a run with Sigurd.', zh: '使用齐格飞赢得一局游戏。' } },
  { id: 'sigurd_boss', name: { en: 'No Fear of Dragons', zh: '无惧龙威' }, icon: '🗡️', category: 'hero',
    description: { en: 'As Sigurd, defeat 5 bosses.', zh: '使用齐格飞，击败5个首领。' } },
  // Heracles
  { id: 'heracles_win', name: { en: 'Son of Zeus', zh: '宙斯之子' }, icon: '🦁', category: 'hero',
    description: { en: 'Win a run with Heracles.', zh: '使用赫拉克勒斯赢得一局游戏。' } },
  { id: 'heracles_tank', name: { en: 'Twelve Labors', zh: '十二试炼' }, icon: '💪', category: 'hero',
    description: { en: 'As Heracles, end a combat with full HP.', zh: '使用赫拉克勒斯，以满血结束一场战斗。' } },
  // Loki
  { id: 'loki_win', name: { en: 'God of Mischief', zh: '诡计之神' }, icon: '🦊', category: 'hero',
    description: { en: 'Win a run with Loki.', zh: '使用洛基赢得一局游戏。' } },
  { id: 'loki_trick', name: { en: 'Master of Tricks', zh: '诡计大师' }, icon: '🎭', category: 'hero',
    description: { en: 'As Loki, play 5 skills in a single turn.', zh: '使用洛基，单回合打出5张技能牌。' } },
  // Zhang Daoling
  { id: 'zhang_win', name: { en: 'Celestial Master', zh: '天师降世' }, icon: '🧙', category: 'hero',
    description: { en: 'Win a run with Zhang Daoling.', zh: '使用张道陵赢得一局游戏。' } },
  { id: 'zhang_heal', name: { en: 'Alchemical Mastery', zh: '炼丹大成' }, icon: '🧪', category: 'hero',
    description: { en: 'As Zhang Daoling, heal 50+ HP in one combat.', zh: '使用张道陵，单场战斗回复50点以上生命。' } },
  // Xuanzang
  { id: 'xuanzang_win', name: { en: 'Journey to the West', zh: '西行圆满' }, icon: '🧘', category: 'hero',
    description: { en: 'Win a run with Xuanzang.', zh: '使用玄奘赢得一局游戏。' } },
  { id: 'xuanzang_faith', name: { en: 'Unshakable Faith', zh: '信念不移' }, icon: '🪷', category: 'hero',
    description: { en: 'As Xuanzang, survive 5+ turns at <30% HP in one combat.', zh: '使用玄奘，单场战斗中在生命低于30%时存活5回合以上。' } },
  // Freyr
  { id: 'freyr_win', name: { en: 'Lord of Prosperity', zh: '丰饶之主' }, icon: '🌾', category: 'hero',
    description: { en: 'Win a run with Freyr.', zh: '使用弗雷赢得一局游戏。' } },
  { id: 'freyr_draw', name: { en: 'Bountiful Harvest', zh: '丰收之季' }, icon: '🌻', category: 'hero',
    description: { en: 'As Freyr, have a hand of 10 cards.', zh: '使用弗雷，手牌达到10张上限。' } },
  // Medea
  { id: 'medea_win', name: { en: 'Witch Queen', zh: '魔女之王' }, icon: '🧪', category: 'hero',
    description: { en: 'Win a run with Medea.', zh: '使用美狄亚赢得一局游戏。' } },
  { id: 'medea_blood', name: { en: 'Blood Pact', zh: '血之契约' }, icon: '🩸', category: 'hero',
    description: { en: 'As Medea, lose 20+ HP from your own cards in one combat and still win.', zh: '使用美狄亚，单场战斗中因自己的卡牌失去20点以上生命并仍获胜。' } },
  // Ra
  { id: 'ra_win', name: { en: 'Eye of Ra', zh: '拉之眼' }, icon: '☀️', category: 'hero',
    description: { en: 'Win a run with Ra.', zh: '使用拉赢得一局游戏。' } },
  { id: 'ra_blaze', name: { en: 'Solar Cataclysm', zh: '太阳浩劫' }, icon: '🔥', category: 'hero',
    description: { en: 'As Ra, deal 200+ damage in a single turn.', zh: '使用拉，单回合造成200点以上伤害。' } },

  // ═══════════ Progression Achievements ═══════════
  { id: 'act3_clear', name: { en: 'Divine Challenger', zh: '神域挑战者' }, icon: '🏛️', category: 'progression',
    description: { en: 'Reach Act 4.', zh: '到达第四章。' } },
  { id: 'act6_clear', name: { en: 'Mythic Hero', zh: '神话英雄' }, icon: '🌟', category: 'progression',
    description: { en: 'Reach Act 7.', zh: '到达第七章。' } },
  { id: 'act10_clear', name: { en: 'Pantheon Master', zh: '万神殿之主' }, icon: '👑', category: 'progression',
    description: { en: 'Clear Act 10 and win the game.', zh: '通关第十章，赢得游戏。' } },
  { id: 'all_heroes', name: { en: 'Pantheon Complete', zh: '众神齐聚' }, icon: '🎉', category: 'progression',
    description: { en: 'Unlock all 10 heroes.', zh: '解锁全部10位英雄。' } },

  // ═══════════ Challenge Achievements ═══════════
  { id: 'pacifist', name: { en: 'Pacifist', zh: '和平主义者' }, icon: '☮️', category: 'challenge',
    description: { en: 'Win a combat without playing any attack cards.', zh: '不打出任何攻击牌赢得一场战斗。' } },
  { id: 'minimalist', name: { en: 'Minimalist', zh: '极简主义' }, icon: '📋', category: 'challenge',
    description: { en: 'Win a run with 12 or fewer cards in your deck.', zh: '牌组不超过12张牌通关。' } },
  { id: 'speed_demon', name: { en: 'Speed Demon', zh: '速度恶魔' }, icon: '💨', category: 'challenge',
    description: { en: 'Defeat any boss in 3 turns or fewer.', zh: '在3回合以内击败任意首领。' } },
];

export function getAchievement(id: string): AchievementDef | undefined {
  return ALL_ACHIEVEMENTS.find(a => a.id === id);
}
