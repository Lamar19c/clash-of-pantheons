import type { CardInstance } from '../types';

let _uuidCounter = 0;
export function generateCardUUID(): string {
  return `card-${Date.now()}-${_uuidCounter++}`;
}

export function createCardInstance(definitionId: string, upgraded = false): CardInstance {
  return { definitionId, upgraded, uuid: generateCardUUID() };
}

export function shuffleDeck(deck: CardInstance[]): CardInstance[] {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function drawCards(
  drawPile: CardInstance[],
  hand: CardInstance[],
  discardPile: CardInstance[],
  count: number
): { drawPile: CardInstance[]; hand: CardInstance[]; discardPile: CardInstance[] } {
  let dp = [...drawPile];
  let h = [...hand];
  let dcp = [...discardPile];

  for (let i = 0; i < count; i++) {
    if (dp.length === 0) {
      if (dcp.length === 0) break;
      dp = shuffleDeck(dcp);
      dcp = [];
    }
    const card = dp.pop()!;
    if (h.length < 10) {
      h.push(card);
    } else {
      dcp.push(card);
    }
  }

  return { drawPile: dp, hand: h, discardPile: dcp };
}

export function discardCard(
  hand: CardInstance[],
  discardPile: CardInstance[],
  cardUuid: string
): { hand: CardInstance[]; discardPile: CardInstance[] } {
  const idx = hand.findIndex(c => c.uuid === cardUuid);
  if (idx === -1) return { hand, discardPile };
  const card = hand[idx];
  return {
    hand: [...hand.slice(0, idx), ...hand.slice(idx + 1)],
    discardPile: [...discardPile, card],
  };
}

export function discardHand(
  hand: CardInstance[],
  discardPile: CardInstance[]
): { discardPile: CardInstance[] } {
  return { discardPile: [...discardPile, ...hand] };
}

export function exhaustCard(
  hand: CardInstance[],
  exhaustPile: CardInstance[],
  cardUuid: string
): { hand: CardInstance[]; exhaustPile: CardInstance[] } {
  const idx = hand.findIndex(c => c.uuid === cardUuid);
  if (idx === -1) return { hand, exhaustPile };
  const card = hand[idx];
  return {
    hand: [...hand.slice(0, idx), ...hand.slice(idx + 1)],
    exhaustPile: [...exhaustPile, card],
  };
}

export function addCardToDeck(
  discardPile: CardInstance[],
  definitionId: string
): { discardPile: CardInstance[] } {
  return { discardPile: [...discardPile, createCardInstance(definitionId)] };
}

export function removeCardFromDeck(
  deck: CardInstance[],
  cardUuid: string
): CardInstance[] {
  return deck.filter(c => c.uuid !== cardUuid);
}

export function getEffectiveDamage(baseDamage: number, upgraded: boolean, strengthAmount: number, isWeakened: boolean): number {
  let dmg = upgraded ? Math.floor(baseDamage * 1.5) : baseDamage;
  dmg += strengthAmount;
  if (isWeakened) dmg = Math.floor(dmg * 0.75);
  return Math.max(0, dmg);
}

export function getEffectiveBlock(baseBlock: number, upgraded: boolean, dexterityAmount: number): number {
  let blk = upgraded ? Math.floor(baseBlock * 1.5) : baseBlock;
  blk += dexterityAmount;
  return Math.max(0, blk);
}
