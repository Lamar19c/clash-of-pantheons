import type { GodId } from '../types';

export type BondLevel = 0 | 1 | 2 | 3;

export interface BondState {
  unleashCounts: Map<GodId, number>;
}

export function createBondState(): BondState {
  return { unleashCounts: new Map() };
}

export function recordUnleash(bondState: BondState, godId: GodId): BondState {
  const counts = new Map(bondState.unleashCounts);
  counts.set(godId, (counts.get(godId) ?? 0) + 1);
  return { unleashCounts: counts };
}

export function getBondLevel(bondState: BondState, godId: GodId): BondLevel {
  const count = bondState.unleashCounts.get(godId) ?? 0;
  if (count >= 6) return 3;
  if (count >= 3) return 2;
  if (count >= 1) return 1;
  return 0;
}

export function getBondName(level: BondLevel): { en: string; zh: string } {
  switch (level) {
    case 1: return { en: 'Acquaintance', zh: '相识' };
    case 2: return { en: 'Trust', zh: '信任' };
    case 3: return { en: 'Chosen', zh: '神选' };
    default: return { en: 'None', zh: '无' };
  }
}

export function applyBondBonuses(godIds: GodId[], bondState: BondState): {
  extraFavor: Map<GodId, number>;
  preChargedGods: GodId[];
  multiplierGods: Set<GodId>;
} {
  const extraFavor = new Map<GodId, number>();
  const preChargedGods: GodId[] = [];
  const multiplierGods = new Set<GodId>();

  for (const godId of godIds) {
    const level = getBondLevel(bondState, godId);
    if (level >= 1) extraFavor.set(godId, 1);
    if (level >= 2) multiplierGods.add(godId);
    if (level >= 3) preChargedGods.push(godId);
  }
  return { extraFavor, preChargedGods, multiplierGods };
}
