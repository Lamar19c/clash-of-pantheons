export interface MetaUpgrade {
  id: string;
  name: { en: string; zh: string };
  description: { en: string; zh: string };
  icon: string;
  maxLevel: number;
  baseCost: number;
  costPerLevel: number;
}

export const META_UPGRADES: MetaUpgrade[] = [
  {
    id: 'max_hp', name: { en: 'Vitality', zh: '生命强化' }, icon: '❤️', maxLevel: 5,
    baseCost: 30, costPerLevel: 20,
    description: { en: '+5 Max HP per level', zh: '每级最大生命+5' },
  },
  {
    id: 'start_gold', name: { en: 'Treasury', zh: '起始金币' }, icon: '💰', maxLevel: 5,
    baseCost: 25, costPerLevel: 15,
    description: { en: '+20 starting gold per level', zh: '每级起始金币+20' },
  },
  {
    id: 'card_choices', name: { en: 'Fate', zh: '命运抉择' }, icon: '🔮', maxLevel: 2,
    baseCost: 60, costPerLevel: 60,
    description: { en: '+1 card reward choice per level', zh: '每级卡牌奖励多一个选项' },
  },
  {
    id: 'shop_discount', name: { en: 'Haggling', zh: '讨价还价' }, icon: '🏷️', maxLevel: 3,
    baseCost: 40, costPerLevel: 30,
    description: { en: '10% shop discount per level', zh: '每级商店价格降低10%' },
  },
  {
    id: 'start_energy', name: { en: 'Divine Spark', zh: '神性火花' }, icon: '⚡', maxLevel: 2,
    baseCost: 80, costPerLevel: 80,
    description: { en: '+1 starting energy per level', zh: '每级起始能量+1' },
  },
  {
    id: 'ambrosia_gain', name: { en: 'Offering Bowl', zh: '供奉之碗' }, icon: '💎', maxLevel: 3,
    baseCost: 35, costPerLevel: 25,
    description: { en: '+20% ambrosia gain per level', zh: '每级神露获取量+20%' },
  },
];

export function getUpgradeCost(upgrade: MetaUpgrade, currentLevel: number): number {
  return upgrade.baseCost + upgrade.costPerLevel * currentLevel;
}
