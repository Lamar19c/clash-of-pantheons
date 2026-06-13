import type { RunState, HeroId, CardInstance, GodId, MapNode } from '../types';
import { getHeroDef } from '../data/registry';
import { createCardInstance } from './deck';
import { createBondState, type BondState } from './bond';

export function createRun(heroId: HeroId, ascensionLevel: number = 0, seed?: number): RunState {
  const heroDef = getHeroDef(heroId);
  if (!heroDef) throw new Error(`Unknown hero: ${heroId}`);

  const deck: CardInstance[] = heroDef.startingDeck.map(id => createCardInstance(id));
  const favorHistory = new Map<GodId, number>();

  return {
    heroId, currentHp: heroDef.maxHp, maxHp: heroDef.maxHp, gold: 99,
    deck, relics: [], favorHistory, currentAct: 1, currentNodeId: 'start',
    mapNodes: [], ascensionLevel, seed: seed ?? Math.floor(Math.random() * 999999),
  };
}

export function addRelic(run: RunState, relicId: string): RunState {
  return { ...run, relics: [...run.relics, relicId] };
}

export function addCardToRun(run: RunState, cardId: string): RunState {
  return { ...run, deck: [...run.deck, createCardInstance(cardId)] };
}

export function removeCardFromRun(run: RunState, cardUuid: string): RunState {
  return { ...run, deck: run.deck.filter(c => c.uuid !== cardUuid) };
}

export function healPlayer(run: RunState, amount: number): RunState {
  return { ...run, currentHp: Math.min(run.maxHp, run.currentHp + amount) };
}

export function spendGold(run: RunState, amount: number): RunState | null {
  if (run.gold < amount) return null;
  return { ...run, gold: run.gold - amount };
}

export function addGold(run: RunState, amount: number): RunState {
  return { ...run, gold: run.gold + amount };
}

export function upgradeCard(run: RunState, cardUuid: string): RunState {
  return { ...run, deck: run.deck.map(c => c.uuid === cardUuid ? { ...c, upgraded: true } : c) };
}
