import type { CombatState } from '../types';
import { getRelicDef } from '../data/registry';

export function applyRelicEffects(
  state: CombatState,
  trigger: string,
  relicIds: string[],
): CombatState {
  let newState = { ...state };
  for (const relicId of relicIds) {
    const def = getRelicDef(relicId);
    if (!def || def.trigger !== trigger) continue;
    switch (def.effect.type) {
      case 'extra_energy':
        if (trigger === 'on_combat_start') {
          newState = { ...newState, maxEnergy: newState.maxEnergy + (def.effect.value ?? 1), energy: newState.maxEnergy };
        }
        break;
      case 'start_block':
        if (trigger === 'on_combat_start') {
          newState = { ...newState, playerBlock: newState.playerBlock + (def.effect.value ?? 10) };
        }
        break;
      case 'block_on_unleash':
        if (trigger === 'on_unleash') {
          newState = { ...newState, playerBlock: newState.playerBlock + (def.effect.value ?? 15) };
        }
        break;
    }
  }
  return newState;
}

export function hasRelic(relicIds: string[], relicId: string): boolean {
  return relicIds.includes(relicId);
}
