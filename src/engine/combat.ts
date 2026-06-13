import type {
  CombatState, CardInstance, GodId, CardDefinition, EnemyDefinition, HeroDefinition,
  ComboCondition, ActModifier,
} from '../types';
import { drawCards, discardHand, getEffectiveDamage, getEffectiveBlock } from './deck';
import { selectEnemyIntent, executeEnemyIntent, areAllEnemiesDead, createEnemyInstance, checkBossPhase, handleOnKill } from './enemy-ai';
import { tickStatuses, getStatusDamageModifier, getBlockModifier, applyDamage, processPoisonDamage } from './status';

let _cardLookup: (id: string) => CardDefinition | undefined = () => undefined;
let _enemyLookup: (id: string) => EnemyDefinition | undefined = () => undefined;

// Expose for enemy-ai reactive patterns
if (typeof window !== 'undefined') (window as any).__cardLookup = (id: string) => _cardLookup(id);

export function setDataLookups(
  cardFn: (id: string) => CardDefinition | undefined,
  enemyFn: (id: string) => EnemyDefinition | undefined
): void {
  _cardLookup = cardFn;
  _enemyLookup = enemyFn;
  if (typeof window !== 'undefined') (window as any).__cardLookup = cardFn;
}

/** Get the act modifier for current act */
function getActModifier(act: 1 | 2 | 3): ActModifier | null {
  switch (act) { case 1: return 'olympus_presence'; case 2: return 'ragnarok_approaches'; case 3: return 'celestial_judgment'; }
}

export function initCombat(
  heroDef: HeroDefinition, deck: CardInstance[], enemies: EnemyDefinition[],
  activeGods: GodId[], _ascensionLevel: number, act: 1 | 2 | 3 = 1,
): CombatState {
  const shuffled = [...deck].sort(() => Math.random() - 0.5);
  const result = drawCards(shuffled, [], [], 5);
  const enemyInstances = enemies.map(createEnemyInstance);
  for (const enemy of enemyInstances) {
    const def = enemies.find(e => e.id === enemy.definitionId)!;
    enemy.currentIntent = selectEnemyIntent(def, 1);
  }
  const favorMeters = new Map<GodId, number>();
  for (const godId of activeGods) favorMeters.set(godId, 0);

  // Act modifier: Olympus Presence — first card each combat costs 0
  const modifier = getActModifier(act);

  return {
    playerHp: heroDef.maxHp, playerMaxHp: heroDef.maxHp, playerBlock: 0,
    energy: 4, maxEnergy: 4,
    drawPile: result.drawPile, hand: result.hand, discardPile: result.discardPile, exhaustPile: [],
    enemies: enemyInstances, activeGods, favorMeters, unleashedGods: new Set(),
    playerStatuses: [], turnNumber: 1, isPlayerTurn: true,
    cardsPlayedThisTurn: [], turnHistory: [], damageDealtThisTurn: 0,
    actModifier: modifier, lastInterventionTurn: 0, interventionThisCombat: false,
    bossPhasesTriggered: 0, pendingEnergy: 0,
  };
}

/** Check if a combo condition is met */
export function checkComboCondition(
  condition: ComboCondition, state: CombatState, cardDef: CardDefinition
): boolean {
  const history = state.cardsPlayedThisTurn;
  switch (condition) {
    case 'played_3_attacks': {
      let count = 0;
      for (const id of history) { const d = _cardLookup(id); if (d?.type === 'attack') count++; }
      return count >= 2; // card being played is the 3rd
    }
    case 'played_skill_this_turn':
      return history.some(id => _cardLookup(id)?.type === 'skill');
    case 'enemy_has_vulnerable':
      return state.enemies.some(e => e.statuses.some(s => s.type === 'vulnerable'));
    case 'enemy_has_weak':
      return state.enemies.some(e => e.statuses.some(s => s.type === 'weak'));
    case 'hp_below_50':
      return state.playerHp <= state.playerMaxHp * 0.5;
    case 'last_card_was_attack': {
      const last = history[history.length - 1];
      return last ? _cardLookup(last)?.type === 'attack' : false;
    }
    case 'last_card_was_skill': {
      const last = history[history.length - 1];
      return last ? _cardLookup(last)?.type === 'skill' : false;
    }
    case 'no_block': return state.playerBlock === 0;
    case 'has_block': return state.playerBlock > 0;
    case 'enemy_hp_below_30':
      return state.enemies.some(e => e.currentHp <= e.maxHp * 0.3);
    default: return false;
  }
}

export function playCard(
  state: CombatState, cardUuid: string, targetEnemyUuid?: string,
): { state: CombatState; comboTriggered: boolean; comboMessage: string | null } {
  const cardIdx = state.hand.findIndex(c => c.uuid === cardUuid);
  if (cardIdx === -1) return { state, comboTriggered: false, comboMessage: null };

  const card = state.hand[cardIdx];
  const def = _cardLookup(card.definitionId);
  if (!def) return { state, comboTriggered: false, comboMessage: null };

  let cost = card.upgraded ? Math.max(0, def.cost - 1) : def.cost;
  // Act modifier: first card each combat costs 0 (Olympus)
  if (state.actModifier === 'olympus_presence' && state.cardsPlayedThisTurn.length === 0 && state.turnHistory.flat().length === 0) {
    cost = 0;
  }
  if (state.energy < cost) return { state, comboTriggered: false, comboMessage: null };

  let newState: CombatState = {
    ...state, energy: state.energy - cost,
    cardsPlayedThisTurn: [...state.cardsPlayedThisTurn, card.definitionId],
    damageDealtThisTurn: state.damageDealtThisTurn,
  };
  newState.hand = [...newState.hand.slice(0, cardIdx), ...newState.hand.slice(cardIdx + 1)];

  if (def.type === 'power') {
    newState.exhaustPile = [...newState.exhaustPile, card];
  } else {
    newState.discardPile = [...newState.discardPile, card];
  }

  const { strengthBonus, isWeakened } = getStatusDamageModifier(newState.playerStatuses, []);
  let comboTriggered = false;
  let comboMessage: string | null = null;

  // Check combo
  if (def.combo && checkComboCondition(def.combo.condition, state, def)) {
    comboTriggered = true;
    comboMessage = def.combo.extraDescription.zh;
  }

  if (def.damage) {
    let dmg = getEffectiveDamage(def.damage, card.upgraded, strengthBonus, isWeakened);
    // Combo bonus damage
    if (comboTriggered && def.combo?.bonusDamage) dmg += def.combo.bonusDamage;
    // Act modifier: Ragnarok — all damage +25%
    if (state.actModifier === 'ragnarok_approaches') dmg = Math.floor(dmg * 1.25);

    newState.damageDealtThisTurn += dmg;

    const applyDmg = (e: typeof newState.enemies[0], bonusDmg: number) => {
      const vuln = e.statuses.some(s => s.type === 'vulnerable');
      const finalDmg = vuln ? Math.floor((dmg + bonusDmg) * 1.5) : dmg + bonusDmg;
      const result = applyDamage(e.currentHp, e.block, finalDmg);
      return { ...e, currentHp: result.hp, block: result.block };
    };

    if (targetEnemyUuid) {
      newState.enemies = newState.enemies.map(e => e.uuid === targetEnemyUuid ? applyDmg(e, 0) : e);
    } else {
      const aliveIdx = newState.enemies.findIndex(e => e.currentHp > 0);
      if (aliveIdx !== -1) {
        newState.enemies = newState.enemies.map((en, i) => i === aliveIdx ? applyDmg(en, 0) : en);
      }
    }
  }

  if (def.block) {
    const dex = getBlockModifier(newState.playerStatuses);
    let blk = getEffectiveBlock(def.block, card.upgraded, dex);
    if (comboTriggered && def.combo?.bonusBlock) blk += def.combo.bonusBlock;
    newState.playerBlock += blk;
  }

  if (def.draw) {
    const bonusDraw = (comboTriggered && def.combo?.bonusDraw) ? def.combo.bonusDraw : 0;
    const drawAmount = (card.upgraded ? def.draw + 1 : def.draw) + bonusDraw;
    const drawResult = drawCards(newState.drawPile, newState.hand, newState.discardPile, drawAmount);
    newState.drawPile = drawResult.drawPile; newState.hand = drawResult.hand; newState.discardPile = drawResult.discardPile;
  }

  // Energy gain (immediate)
  if (def.energyGain) {
    newState.energy += (card.upgraded && def.upgrade.energyGain ? def.upgrade.energyGain : def.energyGain);
  }

  // Energy for next turn
  if (def.nextTurnEnergy) {
    newState.pendingEnergy += (card.upgraded && def.upgrade.nextTurnEnergy ? def.upgrade.nextTurnEnergy : def.nextTurnEnergy);
  }

  // HP loss (cost)
  if (def.hpLoss) {
    newState.playerHp -= (card.upgraded && def.upgrade.hpLoss ? def.upgrade.hpLoss : def.hpLoss);
  }

  // Check boss phase transitions after damage
  for (let i = 0; i < newState.enemies.length; i++) {
    const enemy = newState.enemies[i];
    if (enemy.currentHp <= 0) {
      // On-kill effect
      const enemyDef = _enemyLookup(enemy.definitionId);
      if (enemyDef?.onKillEffect) {
        newState.enemies = handleOnKill(enemyDef, newState.enemies);
      }
    }
    const enemyDef = _enemyLookup(enemy.definitionId);
    if (enemyDef?.phases) {
      const result = checkBossPhase(enemyDef, enemy, newState);
      if (result.message) {
        newState.enemies[i] = result.enemy;
        newState = result.state;
        if (!comboMessage) comboMessage = result.message;
        newState.bossPhasesTriggered++;
      }
    }
  }

  return { state: newState, comboTriggered, comboMessage };
}

export function endPlayerTurn(state: CombatState): CombatState {
  let newState: CombatState = {
    ...state, isPlayerTurn: false,
    pendingEnergy: state.pendingEnergy, // carry over
  };
  const discardResult = discardHand(newState.hand, newState.discardPile);
  newState.discardPile = discardResult.discardPile;
  newState.hand = [];
  newState.playerStatuses = tickStatuses(newState.playerStatuses);
  const poisonResult = processPoisonDamage(newState.playerStatuses);
  newState.playerHp -= poisonResult.damage;
  newState.playerStatuses = poisonResult.updatedStatuses;
  return newState;
}

export function executeEnemyTurn(state: CombatState): CombatState {
  let newState = { ...state };

  for (const enemy of newState.enemies) {
    if (enemy.currentHp <= 0) continue;
    newState = executeEnemyIntent(newState, enemy);
  }

  newState.enemies = newState.enemies.map(e => ({ ...e, block: 0, statuses: tickStatuses(e.statuses) }));
  newState.enemies = newState.enemies.map(e => {
    const result = processPoisonDamage(e.statuses);
    return { ...e, currentHp: e.currentHp - result.damage, statuses: result.updatedStatuses };
  });
  newState.enemies = newState.enemies.filter(e => e.currentHp > 0);

  newState.turnNumber += 1;
  // Accumulate: refill maxEnergy but keep leftover, cap at 10
  newState.energy = Math.min(10, newState.energy + newState.maxEnergy + newState.pendingEnergy);
  newState.pendingEnergy = 0;
  newState.playerBlock = 0;
  newState.isPlayerTurn = true;
  newState.turnHistory = [...newState.turnHistory, [...newState.cardsPlayedThisTurn]];
  newState.cardsPlayedThisTurn = [];
  newState.damageDealtThisTurn = 0;

  const drawResult = drawCards(newState.drawPile, [], newState.discardPile, 5);
  newState.drawPile = drawResult.drawPile; newState.hand = drawResult.hand; newState.discardPile = drawResult.discardPile;

  // Roll new intents with reactive patterns
  newState.enemies = newState.enemies.map(e => {
    const def = _enemyLookup(e.definitionId);
    if (!def) return e;
    return { ...e, currentIntent: selectEnemyIntent(def, newState.turnNumber, newState, e) };
  });

  return newState;
}

export function checkCombatEnd(state: CombatState): 'player_turn' | 'enemy_turn' | 'victory' | 'defeat' {
  if (state.playerHp <= 0) return 'defeat';
  if (areAllEnemiesDead(state.enemies)) return 'victory';
  return state.isPlayerTurn ? 'player_turn' : 'enemy_turn';
}

export function getPlayableCards(state: CombatState): CardInstance[] {
  return state.hand.filter(c => {
    const def = _cardLookup(c.definitionId);
    if (!def) return false;
    const cost = c.upgraded ? Math.max(0, def.cost - 1) : def.cost;
    // Olympus Presence: first card is free
    if (state.actModifier === 'olympus_presence' && state.cardsPlayedThisTurn.length === 0 && state.turnHistory.flat().length === 0) return true;
    return cost <= state.energy;
  });
}

/** Check for Divine Intervention (5% chance per turn, once per combat) */
export function checkDivineIntervention(state: CombatState): GodId | null {
  if (state.interventionThisCombat) return null;
  if (state.turnNumber - state.lastInterventionTurn < 3) return null;
  if (Math.random() > 0.08) return null; // 8% per turn
  const shuffled = [...state.activeGods].sort(() => Math.random() - 0.5);
  return shuffled[0];
}

/** Apply divine intervention effect */
export function applyIntervention(state: CombatState, godId: GodId): CombatState {
  const idx = Math.floor(Math.random() * 7);
  let newState = { ...state, lastInterventionTurn: state.turnNumber, interventionThisCombat: true };

  switch (idx) {
    case 0: // Draw 3
      const dr = drawCards(newState.drawPile, newState.hand, newState.discardPile, 3);
      newState.drawPile = dr.drawPile; newState.hand = dr.hand; newState.discardPile = dr.discardPile;
      break;
    case 1: // Free energy
      newState.energy = newState.maxEnergy + 1;
      break;
    case 2: // Heal 15
      newState.playerHp = Math.min(newState.playerMaxHp, newState.playerHp + 15);
      break;
    case 3: // Damage boost: +3 strength
      newState.playerStatuses = newState.playerStatuses.some(s => s.type === 'strength')
        ? newState.playerStatuses.map(s => s.type === 'strength' ? { ...s, amount: s.amount + 3 } : s)
        : [...newState.playerStatuses, { type: 'strength' as const, amount: 3 }];
      break;
    case 4: // Block all: gain 20 block
      newState.playerBlock += 20;
      break;
    case 5: // Weaken enemies
      newState.enemies = newState.enemies.map(e => ({
        ...e, statuses: e.statuses.some(s => s.type === 'weak')
          ? e.statuses.map(s => s.type === 'weak' ? { ...s, amount: s.amount + 3 } : s)
          : [...e.statuses, { type: 'weak' as const, amount: 3 }],
      }));
      break;
    case 6: // Random ultimate pre-charged
      newState.favorMeters = new Map(newState.favorMeters);
      const gd = newState.activeGods.find(g => g !== godId) ?? newState.activeGods[0];
      if (gd) { const d = _cardLookup('') ?? {} as any; newState.favorMeters.set(gd, (newState.favorMeters.get(gd) ?? 0) + 3); }
      break;
  }
  return newState;
}
