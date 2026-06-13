import type { StatusInstance, StatusType } from '../types';

export function applyStatus(
  statuses: StatusInstance[],
  type: StatusType,
  amount: number
): StatusInstance[] {
  const existing = statuses.find(s => s.type === type);
  if (existing) {
    return statuses.map(s =>
      s.type === type ? { ...s, amount: s.amount + amount } : s
    );
  }
  return [...statuses, { type, amount }];
}

export function tickStatuses(statuses: StatusInstance[]): StatusInstance[] {
  return statuses
    .map(s => {
      if (s.type === 'weak' || s.type === 'vulnerable' || s.type === 'poison') {
        return { ...s, amount: s.amount - 1 };
      }
      return s;
    })
    .filter(s => s.amount > 0);
}

export function getStatusAmount(statuses: StatusInstance[], type: StatusType): number {
  return statuses.find(s => s.type === type)?.amount ?? 0;
}

export function processPoisonDamage(statuses: StatusInstance[]): {
  damage: number;
  updatedStatuses: StatusInstance[];
} {
  const poisonAmount = getStatusAmount(statuses, 'poison');
  if (poisonAmount <= 0) return { damage: 0, updatedStatuses: statuses };

  const updated = statuses
    .map(s => s.type === 'poison' ? { ...s, amount: s.amount - 1 } : s)
    .filter(s => s.amount > 0);
  return { damage: poisonAmount, updatedStatuses: updated };
}

export function hasStatus(statuses: StatusInstance[], type: StatusType): boolean {
  return getStatusAmount(statuses, type) > 0;
}

export function getStatusDamageModifier(
  statuses: StatusInstance[],
  targetStatuses: StatusInstance[]
): { strengthBonus: number; isWeakened: boolean; isVulnerable: boolean } {
  return {
    strengthBonus: getStatusAmount(statuses, 'strength'),
    isWeakened: hasStatus(statuses, 'weak'),
    isVulnerable: hasStatus(targetStatuses, 'vulnerable'),
  };
}

export function getBlockModifier(statuses: StatusInstance[]): number {
  return getStatusAmount(statuses, 'dexterity');
}

export function applyDamage(
  hp: number,
  block: number,
  incomingDamage: number
): { hp: number; block: number } {
  let remaining = incomingDamage;
  let newBlock = block;

  if (newBlock > 0) {
    if (newBlock >= remaining) {
      newBlock -= remaining;
      remaining = 0;
    } else {
      remaining -= newBlock;
      newBlock = 0;
    }
  }

  return { hp: hp - remaining, block: newBlock };
}
