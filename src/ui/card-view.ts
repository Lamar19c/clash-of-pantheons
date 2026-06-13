import type { CardInstance } from '../types';
import { getCardDef } from '../data/registry';

const TYPE_ICONS: Record<string, string> = { attack: '⚔️', skill: '🛡️', power: '✨', curse: '💀' };

export function createCardElement(
  card: CardInstance, isPlayable: boolean, onClick?: () => void, mini = false
): HTMLElement {
  const def = getCardDef(card.definitionId);
  if (!def) { const el = document.createElement('div'); el.textContent = '???'; return el; }

  const cost = card.upgraded ? Math.max(0, def.cost - 1) : def.cost;
  const size = mini ? 'width:90px;min-height:130px;' : '';

  const el = document.createElement('div');
  el.className = `game-card ${def.type} ${isPlayable ? 'playable' : 'unplayable'} ${def.rarity === 'rare' ? 'rare' : ''}`;
  if (mini) el.style.cssText = size;
  el.dataset.uuid = card.uuid;

  const dmgHtml = def.damage ? `<span class="card-num-damage">⚔${card.upgraded ? def.upgrade.damage ?? def.damage : def.damage}</span>` : '';
  const blkHtml = def.block ? `<span class="card-num-block">🛡${card.upgraded ? def.upgrade.block ?? def.block : def.block}</span>` : '';
  const drawHtml = def.draw ? `<span class="card-num-draw">📤${card.upgraded ? (def.upgrade.draw ?? def.draw) : def.draw}</span>` : '';

  const typeLabels: Record<string, string> = { attack: '攻击', skill: '技能', power: '能力', curse: '诅咒' };
  el.innerHTML = `
    <div class="card-art-area">${TYPE_ICONS[def.type] || '❓'}</div>
    <div class="card-rarity-gem ${def.rarity}"></div>
    <div class="card-cost-badge">${cost}</div>
    <div class="card-name">${card.upgraded ? '⭐' : ''}${def.name.zh}</div>
    <div class="card-type-badge ${def.type}">${typeLabels[def.type] || def.type}</div>
    ${(dmgHtml || blkHtml || drawHtml) ? `<div class="card-numbers">${dmgHtml}${blkHtml}${drawHtml}</div>` : ''}
    <div class="card-flavor">${def.flavor.zh}</div>`;

  if (isPlayable && onClick) el.addEventListener('click', onClick);
  return el;
}

export function renderHand(
  hand: CardInstance[], container: HTMLElement,
  playableUuids: Set<string>, onCardClick: (uuid: string) => void
): void {
  container.innerHTML = '';
  for (const card of hand) {
    const el = createCardElement(card, playableUuids.has(card.uuid), () => onCardClick(card.uuid));
    container.appendChild(el);
  }
}

export function renderDeckGrid(deck: CardInstance[], container: HTMLElement): void {
  container.innerHTML = '';
  const grid = document.createElement('div');
  grid.className = 'deck-grid';
  for (const card of deck) {
    grid.appendChild(createCardElement(card, false, undefined, true));
  }
  container.appendChild(grid);
}
