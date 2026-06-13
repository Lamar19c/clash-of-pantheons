import type { CardInstance } from '../types';
import { getCardDef } from '../data/registry';

export function createCardElement(card: CardInstance, isPlayable: boolean, onClick?: () => void): HTMLElement {
  const def = getCardDef(card.definitionId);
  if (!def) { const el = document.createElement('div'); el.textContent = '???'; return el; }

  const cost = card.upgraded ? Math.max(0, def.cost - 1) : def.cost;
  const el = document.createElement('div');
  el.className = `card ${def.type} ${isPlayable ? 'playable' : 'unplayable'}`;
  el.dataset.uuid = card.uuid;
  el.innerHTML = `<div class="card-cost">${cost}</div>
    <div class="card-type-label">${card.upgraded ? '⭐ ' : ''}${def.type}</div>
    <div class="card-name">${card.upgraded ? def.name.en + '+' : def.name.en}</div>
    <div class="card-desc">${def.description.en}</div>`;
  if (isPlayable && onClick) el.addEventListener('click', onClick);
  return el;
}

export function renderHand(
  hand: CardInstance[], container: HTMLElement,
  playableUuids: Set<string>, onCardClick: (uuid: string) => void
): void {
  container.innerHTML = '';
  for (const card of hand) {
    const isPlayable = playableUuids.has(card.uuid);
    const el = createCardElement(card, isPlayable, () => onCardClick(card.uuid));
    container.appendChild(el);
  }
}
