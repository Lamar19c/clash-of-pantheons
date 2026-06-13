import type { CardInstance } from '../types';
import { getCardDef } from '../data/registry';

const TYPE_ICONS: Record<string, string> = { attack: '⚔️', skill: '🛡️', power: '✨', curse: '💀' };
const TYPE_LABELS: Record<string, string> = { attack: '攻击', skill: '技能', power: '能力', curse: '诅咒' };
const RARITY_NAMES: Record<string, string> = { common: '普通', uncommon: '非凡', rare: '稀有', boss: '首领' };

let longPressTimer: ReturnType<typeof setTimeout> | null = null;
let currentPopup: HTMLElement | null = null;

function dismissPopup(): void {
  if (longPressTimer) { clearTimeout(longPressTimer); longPressTimer = null; }
  if (currentPopup) { currentPopup.remove(); currentPopup = null; }
}

function showCardDetail(card: CardInstance, x: number, y: number): void {
  dismissPopup();
  const def = getCardDef(card.definitionId);
  if (!def) return;

  const cost = card.upgraded ? (def.upgrade.cost ?? Math.max(0, def.cost - 1)) : def.cost;
  const upgradeDef = card.upgraded ? null : def.upgrade;
  const rarityColor = def.rarity === 'rare' ? 'var(--gold-bright)' : def.rarity === 'uncommon' ? 'var(--blue)' : 'var(--text-dim)';

  const popup = document.createElement('div');
  popup.className = 'card-detail-popup';
  popup.innerHTML = `
    <div class="cdp-header ${def.type}">
      <span class="cdp-type-badge ${def.type}">${TYPE_LABELS[def.type]}</span>
      <span class="cdp-cost">${cost} ⚡</span>
      <span class="cdp-rarity" style="color:${rarityColor}">${RARITY_NAMES[def.rarity]}</span>
    </div>
    <div class="cdp-name">${card.upgraded ? '⭐' : ''}${def.name.zh}${card.upgraded ? '+' : ''}</div>
    <div class="cdp-stats">
      ${def.damage ? `<span class="cdp-stat damage">⚔️ ${card.upgraded ? (def.upgrade.damage ?? def.damage) : def.damage}</span>` : ''}
      ${def.block ? `<span class="cdp-stat block">🛡️ ${card.upgraded ? (def.upgrade.block ?? def.block) : def.block}</span>` : ''}
      ${def.draw ? `<span class="cdp-stat draw">📤 ${card.upgraded ? (def.upgrade.draw ?? def.draw) : def.draw}</span>` : ''}
      ${def.heal ? `<span class="cdp-stat heal">💚 ${card.upgraded ? (def.upgrade.heal ?? def.heal) : def.heal}</span>` : ''}
    </div>
    <div class="cdp-desc">${def.description.zh}</div>
    ${def.combo ? `
      <div class="cdp-combo">
        <div class="cdp-combo-label">💥 连击条件</div>
        <div>${def.combo.conditionText.zh}</div>
        <div class="cdp-combo-bonus">
          ${def.combo.bonusDamage ? `+${def.combo.bonusDamage} ⚔️ ` : ''}
          ${def.combo.bonusBlock ? `+${def.combo.bonusBlock} 🛡️ ` : ''}
          ${def.combo.bonusDraw ? `+${def.combo.bonusDraw} 📤` : ''}
        </div>
        <div class="cdp-combo-flavor">${def.combo.extraDescription.zh}</div>
      </div>` : ''}
    ${!card.upgraded && upgradeDef && Object.keys(upgradeDef).length > 0 ? `
      <div class="cdp-upgrade">
        <div class="cdp-upgrade-label">⬆️ 升级后</div>
        <div class="cdp-upgrade-changes">
          ${upgradeDef.damage ? `⚔️ ${upgradeDef.damage} ` : ''}
          ${upgradeDef.block ? `🛡️ ${upgradeDef.block} ` : ''}
          ${upgradeDef.draw ? `📤 ${upgradeDef.draw} ` : ''}
          ${upgradeDef.heal ? `💚 ${upgradeDef.heal} ` : ''}
          ${upgradeDef.cost !== undefined ? `⚡${upgradeDef.cost}` : ''}
        </div>
      </div>` : ''}
    <div class="cdp-flavor">${def.flavor.zh}</div>
  `;

  // Position near card but keep on screen
  const pw = 310; const ph = 340;
  let px = x - pw / 2;
  let py = y - ph - 16;
  if (px < 8) px = 8;
  if (px + pw > window.innerWidth - 8) px = window.innerWidth - pw - 8;
  if (py < 40) py = y + 20;

  popup.style.cssText = `left:${px}px;top:${py}px;`;
  document.body.appendChild(popup);
  currentPopup = popup;

  // Animate in
  requestAnimationFrame(() => { popup.classList.add('visible'); });
}

export function createCardElement(
  card: CardInstance, isPlayable: boolean, onClick?: () => void, mini = false
): HTMLElement {
  const def = getCardDef(card.definitionId);
  if (!def) { const el = document.createElement('div'); el.textContent = '???'; return el; }

  const cost = card.upgraded ? (def.upgrade.cost ?? Math.max(0, def.cost - 1)) : def.cost;
  const size = mini ? 'width:90px;min-height:130px;' : '';

  const el = document.createElement('div');
  el.className = `game-card ${def.type} ${isPlayable ? 'playable' : 'unplayable'} ${def.rarity === 'rare' ? 'rare' : ''}`;
  if (mini) el.style.cssText = size;
  el.dataset.uuid = card.uuid;

  const dmgHtml = def.damage ? `<span class="card-num-damage">⚔${card.upgraded ? def.upgrade.damage ?? def.damage : def.damage}</span>` : '';
  const blkHtml = def.block ? `<span class="card-num-block">🛡${card.upgraded ? def.upgrade.block ?? def.block : def.block}</span>` : '';
  const drawHtml = def.draw ? `<span class="card-num-draw">📤${card.upgraded ? (def.upgrade.draw ?? def.draw) : def.draw}</span>` : '';
  const healHtml = def.heal ? `<span class="card-num-heal">💚${card.upgraded ? (def.upgrade.heal ?? def.heal) : def.heal}</span>` : '';

  el.innerHTML = `
    <div class="card-art-area">${TYPE_ICONS[def.type] || '❓'}</div>
    <div class="card-rarity-gem ${def.rarity}"></div>
    <div class="card-cost-badge">${cost}</div>
    <div class="card-name">${card.upgraded ? '⭐' : ''}${def.name.zh}</div>
    <div class="card-type-badge ${def.type}">${TYPE_LABELS[def.type] || def.type}</div>
    ${(dmgHtml || blkHtml || drawHtml || healHtml) ? `<div class="card-numbers">${dmgHtml}${blkHtml}${drawHtml}${healHtml}</div>` : ''}
    <div class="card-flavor">${def.flavor.zh}</div>`;

  // Click handler
  if (isPlayable && onClick) {
    el.addEventListener('click', (e) => {
      dismissPopup();
      onClick();
    });
  }

  // Long-press: mouse
  el.addEventListener('mousedown', (e) => {
    longPressTimer = setTimeout(() => {
      showCardDetail(card, e.clientX, e.clientY);
    }, 500);
  });
  el.addEventListener('mouseup', () => { if (longPressTimer) clearTimeout(longPressTimer); });
  el.addEventListener('mouseleave', () => { if (longPressTimer) clearTimeout(longPressTimer); });

  // Long-press: touch
  el.addEventListener('touchstart', (e) => {
    const touch = e.touches[0];
    longPressTimer = setTimeout(() => {
      showCardDetail(card, touch.clientX, touch.clientY);
    }, 500);
  }, { passive: true });
  el.addEventListener('touchend', () => { if (longPressTimer) clearTimeout(longPressTimer); });
  el.addEventListener('touchmove', () => { if (longPressTimer) clearTimeout(longPressTimer); });

  return el;
}

// Global dismiss
document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;
  if (!target.closest('.game-card') && !target.closest('.card-detail-popup')) {
    dismissPopup();
  }
});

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
