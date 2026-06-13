import type { EnemyInstance, EnemyDefinition, EnemyIntent, EnemyPattern, CombatState } from '../types';

let _enemyUuidCounter = 0;
export function generateEnemyUUID(): string {
  return `enemy-${Date.now()}-${_enemyUuidCounter++}`;
}

export function createEnemyInstance(def: EnemyDefinition): EnemyInstance {
  return {
    definitionId: def.id, currentHp: def.hp, maxHp: def.maxHp, block: 0,
    currentIntent: null, statuses: [], uuid: generateEnemyUUID(),
    currentPhase: 0, phaseTriggered: (def.phases ?? []).map(() => false),
  };
}

/** Check if a reactive pattern should be considered based on player state */
function patternMatchesReact(pat: EnemyPattern, state: CombatState): boolean {
  if (!pat.reactTo || pat.reactTo === 'always') return true;
  switch (pat.reactTo) {
    case 'player_has_block': return state.playerBlock > 0;
    case 'player_no_block': return state.playerBlock === 0;
    case 'player_has_strength': return state.playerStatuses.some(s => s.type === 'strength' && s.amount > 0);
    case 'enemy_low_hp': return true; // checked per-enemy below
    case 'player_played_attack': return state.cardsPlayedThisTurn.some(id => {
      const def = (window as any).__cardLookup?.(id); return def?.type === 'attack';
    });
    default: return true;
  }
}

/** Get the active patterns for an enemy (phase-specific if phase triggered) */
function getActivePatterns(def: EnemyDefinition, enemyInstance?: EnemyInstance): EnemyPattern[] {
  if (enemyInstance && def.phases && enemyInstance.currentPhase > 0) {
    const phaseIdx = enemyInstance.currentPhase - 1;
    if (def.phases[phaseIdx]) return def.phases[phaseIdx].newPatterns;
  }
  return def.patterns;
}

/** Select intent using weighted patterns, filtered by reactTo conditions */
export function selectEnemyIntent(
  def: EnemyDefinition, turnNumber: number, state?: CombatState, enemyInstance?: EnemyInstance
): EnemyIntent {
  const patterns = getActivePatterns(def, enemyInstance);
  let available = patterns.filter(p => {
    if (p.minTurn > turnNumber) return false;
    if (state && !patternMatchesReact(p, state)) return false;
    // For enemy_low_hp react: only if THIS enemy is below 50%
    if (p.reactTo === 'enemy_low_hp' && enemyInstance) {
      if (enemyInstance.currentHp > enemyInstance.maxHp * 0.5) return false;
    }
    return true;
  });

  if (available.length === 0) {
    available = patterns.filter(p => p.minTurn <= turnNumber && !p.reactTo);
  }
  if (available.length === 0) {
    return { type: 'attack', value: 8, description: 'Deal 8 damage' };
  }

  const totalWeight = available.reduce((sum, p) => sum + p.weight, 0);
  let roll = Math.random() * totalWeight;
  for (const pattern of available) {
    roll -= pattern.weight;
    if (roll <= 0) return pattern.intent;
  }
  return available[available.length - 1].intent;
}

/** Check and trigger boss phase transitions */
export function checkBossPhase(
  def: EnemyDefinition, enemy: EnemyInstance, state: CombatState
): { enemy: EnemyInstance; state: CombatState; message: string | null } {
  if (!def.phases || def.phases.length === 0) return { enemy, state, message: null };

  for (let i = 0; i < def.phases.length; i++) {
    if (enemy.phaseTriggered[i]) continue;
    const phase = def.phases[i];
    const hpFraction = enemy.currentHp / enemy.maxHp;

    if (hpFraction <= phase.hpThreshold) {
      const updatedEnemy = { ...enemy, currentPhase: i + 1, phaseTriggered: enemy.phaseTriggered.map((t, idx) => idx === i ? true : t) };
      let updatedState = { ...state };

      // On-trigger effects
      if (phase.onTrigger) {
        switch (phase.onTrigger.type) {
          case 'heal':
            updatedEnemy.currentHp = Math.min(enemy.maxHp, enemy.currentHp + (phase.onTrigger.value ?? 30));
            break;
          case 'buff':
            updatedEnemy.statuses = [...updatedEnemy.statuses, { type: 'strength', amount: phase.onTrigger.value ?? 3 }];
            break;
          case 'clear_debuffs':
            updatedEnemy.statuses = updatedEnemy.statuses.filter(s => s.type !== 'weak' && s.type !== 'vulnerable');
            break;
        }
      }

      return { enemy: updatedEnemy, state: updatedState, message: phase.triggerMessage.en };
    }
  }

  return { enemy, state, message: null };
}

/** Execute enemy intent — now supports counter, purge, multiply */
export function executeEnemyIntent(combatState: CombatState, enemy: EnemyInstance): CombatState {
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
          e.uuid === enemy.uuid ? { ...e, block: e.block + intent.value } : e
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
    case 'counter':
      // Enemy prepares a counterattack — if player plays an attack next turn, deal damage back
      state = {
        ...state,
        enemies: state.enemies.map(e =>
          e.uuid === enemy.uuid
            ? { ...e, statuses: [...e.statuses, { type: 'strength' as const, amount: intent.value }] }
            : e
        ),
      };
      break;
    case 'purge':
      // Strips player's block
      state = { ...state, playerBlock: Math.max(0, state.playerBlock - intent.value) };
      break;
    case 'multiply':
      // Deal damage equal to (value * turn number) — scaling threat
      const scaledDmg = intent.value * state.turnNumber;
      state = { ...state, playerHp: state.playerHp - Math.max(0, scaledDmg - state.playerBlock) };
      state = { ...state, playerBlock: Math.max(0, state.playerBlock - scaledDmg) };
      break;
  }
  return state;
}

/** Handle on-kill effects when an enemy dies */
export function handleOnKill(def: EnemyDefinition, enemies: EnemyInstance[]): EnemyInstance[] {
  if (!def.onKillEffect) return enemies;
  switch (def.onKillEffect.type) {
    case 'explode':
      return enemies.filter(e => e.currentHp > 0).map(e => ({
        ...e, currentHp: e.currentHp - (def.onKillEffect!.value ?? 10),
      }));
    case 'buff_allies':
      return enemies.filter(e => e.currentHp > 0).map(e => ({
        ...e,
        statuses: e.statuses.some(s => s.type === 'strength')
          ? e.statuses.map(s => s.type === 'strength' ? { ...s, amount: s.amount + (def.onKillEffect!.value ?? 2) } : s)
          : [...e.statuses, { type: 'strength' as const, amount: def.onKillEffect!.value ?? 2 }],
      }));
    case 'heal_allies':
      return enemies.filter(e => e.currentHp > 0).map(e => ({
        ...e, currentHp: Math.min(e.maxHp, e.currentHp + (def.onKillEffect!.value ?? 15)),
      }));
    default: return enemies;
  }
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
