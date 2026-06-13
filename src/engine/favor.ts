import type { CombatState, GodId } from '../types';
import { getGodDef } from '../data/registry';
import { applyStatus } from './status';
import { drawCards } from './deck';

export function gainFavor(state: CombatState, godId: GodId, amount: number = 1): CombatState {
  const meters = new Map(state.favorMeters);
  const current = meters.get(godId) ?? 0;
  meters.set(godId, current + amount);
  return { ...state, favorMeters: meters };
}

export function gainFavorForCard(state: CombatState, cardType: string): CombatState {
  if (cardType === 'curse') return state;
  let newState = { ...state };
  for (const godId of state.activeGods) {
    const godDef = getGodDef(godId);
    if (godDef && godDef.preferredType === cardType) {
      newState = gainFavor(newState, godId, 1);
    }
  }
  return newState;
}

export function getReadyUltimates(state: CombatState): GodId[] {
  const ready: GodId[] = [];
  for (const godId of state.activeGods) {
    if (state.unleashedGods.has(godId)) continue;
    const godDef = getGodDef(godId);
    if (!godDef) continue;
    const favor = state.favorMeters.get(godId) ?? 0;
    if (favor >= godDef.favorThreshold) ready.push(godId);
  }
  return ready;
}

export function unleashUltimate(state: CombatState, godId: GodId): CombatState {
  const godDef = getGodDef(godId);
  if (!godDef || state.unleashedGods.has(godId)) return state;

  const effect = godDef.ultimateEffect;
  let newState = { ...state };

  switch (effect.type) {
    case 'damage_all':
      newState.enemies = newState.enemies.map(e => {
        let dmg = effect.value ?? 20;
        if (e.statuses.some(s => s.type === 'vulnerable')) dmg = Math.floor(dmg * 1.5);
        let remaining = dmg;
        if (e.block > 0) {
          if (e.block >= remaining) return { ...e, block: e.block - remaining };
          remaining -= e.block;
        }
        return { ...e, block: 0, currentHp: e.currentHp - remaining };
      });
      break;
    case 'block_draw':
      newState.playerBlock += (effect.value ?? 25);
      const drawCount = 10 - newState.hand.length;
      if (drawCount > 0) {
        const result = drawCards(newState.drawPile, newState.hand, newState.discardPile, drawCount);
        newState.drawPile = result.drawPile;
        newState.hand = result.hand;
        newState.discardPile = result.discardPile;
      }
      break;
    case 'double_damage':
      newState.playerStatuses = applyStatus(newState.playerStatuses, 'strength', 99);
      break;
    case 'heal':
      newState.playerHp = Math.min(newState.playerMaxHp, newState.playerHp + (effect.value ?? 20));
      break;
    case 'debuff_all':
      if (effect.statusToApply && effect.statusAmount) {
        newState.enemies = newState.enemies.map(e => ({
          ...e,
          statuses: applyStatus(e.statuses, effect.statusToApply!, effect.statusAmount!),
        }));
      }
      break;
    case 'strength_buff':
      newState.playerStatuses = applyStatus(newState.playerStatuses, 'strength', effect.value ?? 3);
      newState.playerStatuses = applyStatus(newState.playerStatuses, 'dexterity', effect.value ?? 3);
      break;
  }

  // Apply secondary effects
  if (effect.blockValue) newState.playerBlock += effect.blockValue;
  if (effect.healValue) newState.playerHp = Math.min(newState.playerMaxHp, newState.playerHp + effect.healValue);

  const unleashed = new Set(newState.unleashedGods);
  unleashed.add(godId);
  newState.unleashedGods = unleashed;
  return newState;
}

export function getFavorProgress(state: CombatState, godId: GodId): number {
  const godDef = getGodDef(godId);
  if (!godDef) return 0;
  const favor = state.favorMeters.get(godId) ?? 0;
  return Math.min(1, favor / godDef.favorThreshold);
}
