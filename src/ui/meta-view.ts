import type { MetaState } from '../types';
import { ALL_HEROES } from '../data/heroes';
import { ALL_ACHIEVEMENTS } from '../data/achievements';
import { META_UPGRADES, getUpgradeCost } from '../data/upgrades';
import { renderDeckGrid } from './card-view';
import type { CardInstance, AchievementDef } from '../types';

function getHeroPortrait(id: string): string {
  switch (id) {
    case 'zeus': return '🦅'; case 'wukong': return '🐒'; case 'cthulhu': return '🐙';
    case 'sigurd': return '🐉'; case 'heracles': return '🦁'; case 'loki': return '🦊';
    case 'zhang_daoling': return '🧙'; case 'xuanzang': return '🧘'; case 'freyr': return '🌾';
    case 'medea': return '🧪'; case 'ra': return '☀️'; default: return '❓';
  }
}

export function renderTitleScreen(
  container: HTMLElement, metaState: MetaState, hasSavedRun: boolean,
  onNewRun: (heroId: string) => void, onContinue: () => void
): void {
  const unlockedHeroes = ALL_HEROES.filter(h => metaState.unlockedHeroes.includes(h.id) || h.unlockedByDefault);
  const lockedHeroes = ALL_HEROES.filter(h => !metaState.unlockedHeroes.includes(h.id) && !h.unlockedByDefault);

  container.innerHTML = `<div class="title-screen">
    <h1>众神之争</h1>
    <p class="subtitle">Clash of Pantheons</p>
    <div class="ambrosia-display">💎 神露: ${metaState.ambrosia}</div>
    ${hasSavedRun ? '<button class="btn" id="btn-continue">继续冒险</button>' : ''}
    <div style="display:flex;gap:12px;margin-top:8px;">
      <button class="btn secondary" id="btn-upgrades">💎 神露商店</button>
      <button class="btn secondary" id="btn-achievements">🏆 成就 ${(metaState.achievementsNew?.length ?? 0) > 0 ? `(${metaState.achievementsNew!.length})` : ''}</button>
    </div>
    <div class="hero-select" id="hero-select">
      ${unlockedHeroes.map(h => `
        <div class="hero-card" data-hero="${h.id}">
          <div class="hero-portrait">${getHeroPortrait(h.id)}</div>
          <h3>${h.name.zh}</h3>
          <p class="hero-desc">${h.description.zh}</p>
          <p class="hero-passive" title="${h.passive.description.zh}">✨ ${h.passive.description.zh}</p>
          <p class="hero-stats">❤️ ${h.maxHp} 生命</p>
        </div>`).join('')}
      ${lockedHeroes.map(h => `
        <div class="hero-card" style="opacity:0.35;cursor:default;pointer-events:none;">
          <div class="hero-portrait">🔒</div><h3>???</h3>
          <p class="hero-desc">花费 ${h.unlockCost} 💎 解锁</p>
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
  container: HTMLElement, deck: CardInstance[], onClose: () => void
): void {
  container.innerHTML = `<div class="overlay-screen"><h2>牌组 (${deck.length}张)</h2><div class="deck-viewer" id="deck-grid-container"></div><button class="btn" id="btn-close-deck">关闭</button></div>`;
  const gridContainer = container.querySelector('#deck-grid-container')! as HTMLElement;
  renderDeckGrid(deck, gridContainer);
  container.querySelector('#btn-close-deck')!.addEventListener('click', onClose);
}

export function renderAchievements(
  container: HTMLElement, metaState: MetaState, onClose: () => void, onClearNew: () => void
): void {
  // Clear "new" notifications
  onClearNew();

  const earned = new Set(metaState.achievements ?? []);
  const categories = [
    { key: 'all' as const, name: '全部' },
    { key: 'combat' as const, name: '战斗' },
    { key: 'hero' as const, name: '英雄' },
    { key: 'progression' as const, name: '进度' },
    { key: 'collection' as const, name: '收集' },
    { key: 'challenge' as const, name: '挑战' },
  ];

  let activeCat = 'all';
  const earnedCount = (metaState.achievements ?? []).length;
  const totalCount = ALL_ACHIEVEMENTS.length;

  const renderGrid = () => {
    const grid = container.querySelector('#achieve-grid')!;
    grid.innerHTML = '';
    const filtered = activeCat === 'all' ? ALL_ACHIEVEMENTS : ALL_ACHIEVEMENTS.filter(a => a.category === activeCat);
    for (const a of filtered) {
      const isEarned = earned.has(a.id);
      const card = document.createElement('div');
      card.className = `achieve-card ${isEarned ? 'earned' : 'locked'}`;
      card.innerHTML = `<div class="achieve-icon">${isEarned ? a.icon : '🔒'}</div>
        <div class="achieve-info">
          <div class="achieve-name">${a.name.zh}</div>
          <div class="achieve-desc">${a.description.zh}</div>
        </div>`;
      grid.appendChild(card);
    }
    // Update active button
    container.querySelectorAll('.achieve-cat-btn').forEach(b => {
      b.classList.toggle('active', (b as HTMLElement).dataset.cat === activeCat);
    });
  };

  container.innerHTML = `<div class="achieve-screen">
    <h2>🏆 成就</h2>
    <p style="color:var(--text-dim);font-size:13px;">已解锁 ${earnedCount} / ${totalCount}</p>
    <div class="achieve-categories" id="achieve-cats"></div>
    <div class="achieve-grid" id="achieve-grid"></div>
    <button class="btn secondary" id="btn-close-achieve">返回</button>
  </div>`;

  // Category buttons
  const catContainer = container.querySelector('#achieve-cats')!;
  for (const cat of categories) {
    const btn = document.createElement('button');
    btn.className = 'achieve-cat-btn';
    btn.dataset.cat = cat.key;
    btn.textContent = cat.name;
    btn.addEventListener('click', () => { activeCat = cat.key; renderGrid(); });
    catContainer.appendChild(btn);
  }

  renderGrid();
  container.querySelector('#btn-close-achieve')!.addEventListener('click', onClose);
}

export function renderUpgradeShop(
  container: HTMLElement, metaState: MetaState,
  onBuy: (upgradeId: string) => void, onClose: () => void
): void {
  container.innerHTML = `<div class="upgrade-shop-screen">
    <h2>💎 神露商店</h2>
    <p class="upgrade-shop-balance">可用神露: <strong>${metaState.ambrosia}</strong></p>
    <div class="upgrade-grid" id="upgrade-grid"></div>
    <button class="btn secondary" id="btn-close-upgrades">返回</button>
  </div>`;

  const grid = container.querySelector('#upgrade-grid')!;
  for (const u of META_UPGRADES) {
    const lvl = metaState.upgrades[u.id] ?? 0;
    const maxed = lvl >= u.maxLevel;
    const cost = maxed ? 0 : getUpgradeCost(u, lvl);
    const canAfford = metaState.ambrosia >= cost;
    const pct = (lvl / u.maxLevel) * 100;

    const card = document.createElement('div');
    card.className = `upgrade-card ${maxed ? 'maxed' : canAfford ? '' : 'locked'}`;
    card.innerHTML = `
      <div class="upgrade-card-icon">${u.icon}</div>
      <div class="upgrade-card-body">
        <div class="upgrade-card-name">${u.name.zh}</div>
        <div class="upgrade-card-desc">${u.description.zh}</div>
        <div class="upgrade-card-level">
          <span>Lv ${lvl}/${u.maxLevel}</span>
          <div class="upgrade-level-bar"><div class="upgrade-level-fill" style="width:${pct}%"></div></div>
        </div>
      </div>
      <div class="upgrade-card-action">
        ${maxed
          ? '<span class="upgrade-maxed">✓ 满级</span>'
          : `<button class="btn upgrade-buy-btn ${canAfford ? '' : 'disabled'}" ${canAfford ? '' : 'disabled'}>💎 ${cost}</button>`
        }
      </div>`;

    if (!maxed && canAfford) {
      card.querySelector('button')!.addEventListener('click', () => onBuy(u.id));
    }
    grid.appendChild(card);
  }
  container.querySelector('#btn-close-upgrades')!.addEventListener('click', onClose);
}
