import type { MetaState } from '../types';
import { ALL_HEROES } from '../data/heroes';
import { renderDeckGrid } from './card-view';
import type { CardInstance } from '../types';

export function renderTitleScreen(
  container: HTMLElement, metaState: MetaState, hasSavedRun: boolean,
  onNewRun: (heroId: string) => void, onContinue: () => void
): void {
  const unlockedHeroes = ALL_HEROES.filter(h => metaState.unlockedHeroes.includes(h.id) || h.unlockedByDefault);
  const lockedHeroes = ALL_HEROES.filter(h => !metaState.unlockedHeroes.includes(h.id) && !h.unlockedByDefault);

  container.innerHTML = `<div class="title-screen">
    <h1>众神之争</h1>
    <p class="subtitle">Clash of Pantheons</p>
    <div class="ambrosia-display">💎 Ambrosia / 神露: ${metaState.ambrosia}</div>
    ${hasSavedRun ? '<button class="btn" id="btn-continue">Continue Run / 继续冒险</button>' : ''}
    <div class="hero-select" id="hero-select">
      ${unlockedHeroes.map(h => `
        <div class="hero-card" data-hero="${h.id}">
          <div class="hero-portrait">${h.id==='zeus'?'🦅':'🐒'}</div>
          <h3>${h.name.en}</h3>
          <p class="hero-desc">${h.description.en}</p>
          <p class="hero-stats">❤️ ${h.maxHp} HP</p>
        </div>`).join('')}
      ${lockedHeroes.map(h => `
        <div class="hero-card" style="opacity:0.35;cursor:default;pointer-events:none;">
          <div class="hero-portrait">🔒</div><h3>???</h3>
          <p class="hero-desc">Unlock at ${h.unlockCost} 💎</p>
        </div>`).join('')}
    </div>
  </div>`;

  container.querySelectorAll('.hero-card[data-hero]').forEach(card => {
    card.addEventListener('click', () => onNewRun((card as HTMLElement).dataset.hero!));
  });
  const contBtn = container.querySelector('#btn-continue');
  if (contBtn) contBtn.addEventListener('click', onContinue);
}

export function renderDeckViewer(
  container: HTMLElement,
  deck: CardInstance[],
  onClose: () => void
): void {
  container.innerHTML = `<div class="overlay-screen"><h2>Deck / 牌组 (${deck.length} cards)</h2><div class="deck-viewer" id="deck-grid-container"></div><button class="btn" id="btn-close-deck">Close / 关闭</button></div>`;
  const gridContainer = container.querySelector('#deck-grid-container')! as HTMLElement;
  renderDeckGrid(deck, gridContainer);
  container.querySelector('#btn-close-deck')!.addEventListener('click', onClose);
}
