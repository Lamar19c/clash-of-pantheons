import type {
  CombatState, CardInstance, GodId,
  CardDefinition, EnemyDefinition, HeroDefinition,
} from '../types';
import { drawCards, discardHand, getEffectiveDamage, getEffectiveBlock } from './deck';
import { selectEnemyIntent, executeEnemyIntent, areAllEnemiesDead, createEnemyInstance } from './enemy-ai';
import {
  tickStatuses, getStatusDamageModifier, getBlockModifier, applyDamage,
  processPoisonDamage,
} from './status';

// Data lookups — set via init or import
let _cardLookup: (id: string) => CardDefinition | undefined = () => undefined;
let _enemyLookup: (id: string) => EnemyDefinition | undefined = () => undefined;

export function setDataLookups(
  cardFn: (id: string) => CardDefinition | undefined,
  enemyFn: (id: string) => EnemyDefinition | undefined
): void {
  _cardLookup = cardFn;
  _enemyLookup = enemyFn;
}

export function initCombat(
  heroDef: HeroDefinition,
  deck: CardInstance[],
  enemies: EnemyDefinition[],
  activeGods: GodId[],
  _ascensionLevel: number,
): CombatState {
  const shuffled = [...deck].sort(() => Math.random() - 0.5);
  const result = drawCards(shuffled, [], [], 5);

  const enemyInstances = enemies.map(createEnemyInstance);
  for (const enemy of enemyInstances) {
    const def = enemies.find(e => e.id === enemy.definitionId)!;
    enemy.currentIntent = selectEnemyIntent(def, 1);
  }

  const favorMeters = new Map<GodId, number>();
  for (const godId of activeGods) {
    favorMeters.set(godId, 0);
  }

  return {
    playerHp: heroDef.maxHp,
    playerMaxHp: heroDef.maxHp,
    playerBlock: 0,
    energy: 3,
    maxEnergy: 3,
    drawPile: result.drawPile,
    hand: result.hand,
    discardPile: result.discardPile,
    exhaustPile: [],
    enemies: enemyInstances,
    activeGods,
    favorMeters,
    unleashedGods: new Set(),
    playerStatuses: [],
    turnNumber: 1,
    isPlayerTurn: true,
  };
}

export function playCard(
  state: CombatState,
  cardUuid: string,
  targetEnemyUuid?: string,
): CombatState {
  const cardIdx = state.hand.findIndex(c => c.uuid === cardUuid);
  if (cardIdx === -1) return state;

  const card = state.hand[cardIdx];
  const def = _cardLookup(card.definitionId);
  if (!def) return state;

  const cost = card.upgraded ? Math.max(0, def.cost - 1) : def.cost;
  if (state.energy < cost) return state;

  let newState = { ...state, energy: state.energy - cost };
  newState.hand = [...newState.hand.slice(0, cardIdx), ...newState.hand.slice(cardIdx + 1)];

  if (def.type === 'power') {
    newState.exhaustPile = [...newState.exhaustPile, card];
  } else {
    newState.discardPile = [...newState.discardPile, card];
  }

  const { strengthBonus, isWeakened } = getStatusDamageModifier(newState.playerStatuses, []);

  if (def.damage) {
    const dmg = getEffectiveDamage(def.damage, card.upgraded, strengthBonus, isWeakened);
    if (targetEnemyUuid) {
      newState.enemies = newState.enemies.map(e => {
        if (e.uuid === targetEnemyUuid) {
          const vulnerable = e.statuses.some(s => s.type === 'vulnerable');
          const finalDmg = vulnerable ? Math.floor(dmg * 1.5) : dmg;
          const result = applyDamage(e.currentHp, e.block, finalDmg);
          return { ...e, currentHp: result.hp, block: result.block };
        }
        return e;
      });
    } else {
      const aliveIdx = newState.enemies.findIndex(e => e.currentHp > 0);
      if (aliveIdx !== -1) {
        const e = newState.enemies[aliveIdx];
        const vulnerable = e.statuses.some(s => s.type === 'vulnerable');
        const finalDmg = vulnerable ? Math.floor(dmg * 1.5) : dmg;
        const result = applyDamage(e.currentHp, e.block, finalDmg);
        newState.enemies = newState.enemies.map((en, i) =>
          i === aliveIdx ? { ...en, currentHp: result.hp, block: result.block } : en
        );
      }
    }
  }

  if (def.block) {
    const dex = getBlockModifier(newState.playerStatuses);
    const blk = getEffectiveBlock(def.block, card.upgraded, dex);
    newState.playerBlock += blk;
  }

  if (def.draw) {
    const drawAmount = card.upgraded ? def.draw + 1 : def.draw;
    const drawResult = drawCards(newState.drawPile, newState.hand, newState.discardPile, drawAmount);
    newState.drawPile = drawResult.drawPile;
    newState.hand = drawResult.hand;
    newState.discardPile = drawResult.discardPile;
  }

  return newState;
}

export function endPlayerTurn(state: CombatState): CombatState {
  let newState = { ...state, isPlayerTurn: false };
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

  newState.enemies = newState.enemies.map(e => ({
    ...e,
    block: 0,
    statuses: tickStatuses(e.statuses),
  }));

  newState.enemies = newState.enemies.map(e => {
    const result = processPoisonDamage(e.statuses);
    return {
      ...e,
      currentHp: e.currentHp - result.damage,
      statuses: result.updatedStatuses,
    };
  });

  newState.enemies = newState.enemies.filter(e => e.currentHp > 0);

  newState.turnNumber += 1;
  newState.energy = newState.maxEnergy;
  newState.playerBlock = 0;
  newState.isPlayerTurn = true;

  const drawResult = drawCards(newState.drawPile, [], newState.discardPile, 5);
  newState.drawPile = drawResult.drawPile;
  newState.hand = drawResult.hand;
  newState.discardPile = drawResult.discardPile;

  newState.enemies = newState.enemies.map(e => {
    const def = _enemyLookup(e.definitionId);
    if (!def) return e;
    return { ...e, currentIntent: selectEnemyIntent(def, newState.turnNumber) };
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
    return cost <= state.energy;
  });
}
