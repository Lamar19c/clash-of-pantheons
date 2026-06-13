import type { EnemyInstance, EnemyDefinition, EnemyIntent, CombatState } from '../types';

let _enemyUuidCounter = 0;
export function generateEnemyUUID(): string {
  return `enemy-${Date.now()}-${_enemyUuidCounter++}`;
}

export function createEnemyInstance(def: EnemyDefinition): EnemyInstance {
  return {
    definitionId: def.id,
    currentHp: def.hp,
    maxHp: def.maxHp,
    block: 0,
    currentIntent: null,
    statuses: [],
    uuid: generateEnemyUUID(),
  };
}

export function selectEnemyIntent(
  def: EnemyDefinition,
  turnNumber: number
): EnemyIntent {
  const availablePatterns = def.patterns.filter(p => p.minTurn <= turnNumber);
  if (availablePatterns.length === 0) {
    return { type: 'attack', value: 8, description: 'Deal 8 damage' };
  }

  const totalWeight = availablePatterns.reduce((sum, p) => sum + p.weight, 0);
  let roll = Math.random() * totalWeight;

  for (const pattern of availablePatterns) {
    roll -= pattern.weight;
    if (roll <= 0) return pattern.intent;
  }

  return availablePatterns[availablePatterns.length - 1].intent;
}

export function executeEnemyIntent(
  combatState: CombatState,
  enemy: EnemyInstance
): CombatState {
  const intent = enemy.currentIntent;
  if (!intent) return combatState;

  let state = { ...combatState };

  switch (intent.type) {
    case 'attack': {
      const vulnerable = enemy.statuses.some(s => s.type === 'vulnerable');
      const damage = vulnerable ? Math.floor(intent.value * 1.5) : intent.value;
      let remaining = damage;
      if (state.playerBlock > 0) {
        if (state.playerBlock >= remaining) {
          state = { ...state, playerBlock: state.playerBlock - remaining };
          remaining = 0;
        } else {
          remaining -= state.playerBlock;
          state = { ...state, playerBlock: 0 };
        }
      }
      state = { ...state, playerHp: state.playerHp - remaining };
      break;
    }
    case 'block':
      state = {
        ...state,
        enemies: state.enemies.map(e =>
          e.uuid === enemy.uuid
            ? { ...e, block: e.block + intent.value }
            : e
        ),
      };
      break;
    case 'buff':
      state = {
        ...state,
        enemies: state.enemies.map(e => ({
          ...e,
          statuses: e.statuses.some(s => s.type === 'strength')
            ? e.statuses.map(s => s.type === 'strength' ? { ...s, amount: s.amount + intent.value } : s)
            : [...e.statuses, { type: 'strength' as const, amount: intent.value }],
        })),
      };
      break;
    case 'debuff':
      state = {
        ...state,
        playerStatuses: state.playerStatuses.some(s => s.type === 'weak')
          ? state.playerStatuses.map(s => s.type === 'weak' ? { ...s, amount: s.amount + intent.value } : s)
          : [...state.playerStatuses, { type: 'weak' as const, amount: intent.value }],
      };
      break;
  }

  return state;
}

export function areAllEnemiesDead(enemies: EnemyInstance[]): boolean {
  return enemies.every(e => e.currentHp <= 0);
}

export function hasAliveEnemies(enemies: EnemyInstance[]): boolean {
  return enemies.some(e => e.currentHp > 0);
}

export function getAliveEnemies(enemies: EnemyInstance[]): EnemyInstance[] {
  return enemies.filter(e => e.currentHp > 0);
}
