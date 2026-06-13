import type { MetaState } from '../types';
import { ALL_HEROES } from '../data/heroes';

export function renderTitleScreen(
  container: HTMLElement, metaState: MetaState, hasSavedRun: boolean,
  onNewRun: (heroId: string) => void, onContinue: () => void
): void {
  const unlockedHeroes = ALL_HEROES.filter(h => metaState.unlockedHeroes.includes(h.id) || h.unlockedByDefault);

  container.innerHTML = `<div class="title-screen">
    <h1>众神之争</h1>
    <p style="font-size:18px;color:var(--text-dim);">Clash of Pantheons</p>
    <p style="color:var(--text-dim);">Roguelike Card Battler · 肉鸽卡牌构筑</p>
    <p style="color:var(--gold);font-size:14px;">💎 Ambrosia / 神露: ${metaState.ambrosia}</p>
    ${hasSavedRun ? '<button class="btn" id="btn-continue">Continue Run / 继续冒险</button>' : ''}
    <div style="display:flex;gap:20px;margin-top:12px;flex-wrap:wrap;justify-content:center;" id="hero-select">
      ${unlockedHeroes.map(h => `<div class="hero-card" data-hero="${h.id}"><div style="font-size:36px;">${h.id==='zeus'?'🦅':'🐒'}</div><h3>${h.name.en}</h3><p style="color:var(--text-dim);font-size:10px;">${h.description.en}</p><p style="color:var(--green);font-size:10px;">❤️ ${h.maxHp} HP</p></div>`).join('')}
      ${ALL_HEROES.filter(h => !metaState.unlockedHeroes.includes(h.id) && !h.unlockedByDefault).map(h => `<div class="hero-card" style="opacity:0.4;cursor:default;"><div style="font-size:36px;">🔒</div><h3>???</h3><p style="color:var(--text-dim);font-size:10px;">Unlock: ${h.unlockCost} 💎</p></div>`).join('')}
    </div>
  </div>`;

  container.querySelectorAll('.hero-card[data-hero]').forEach(card => {
    card.addEventListener('click', () => onNewRun((card as HTMLElement).dataset.hero!));
    card.addEventListener('mouseenter', () => { (card as HTMLElement).style.borderColor = 'var(--gold)'; });
    card.addEventListener('mouseleave', () => { (card as HTMLElement).style.borderColor = '#333'; });
  });

  const contBtn = container.querySelector('#btn-continue');
  if (contBtn) contBtn.addEventListener('click', onContinue);
}
