import type { CombatState, GodId } from '../types';
import { getGodDef } from '../data/registry';
import { getFavorProgress, getReadyUltimates } from '../engine/favor';
import { getPlayableCards } from '../engine/combat';
import { renderHand } from './card-view';

const GOD_ICONS: Record<string, string> = {
  ares: '⚔️', athena: '🦉', apollo: '☀️', thor: '🔨', odin: '👁️', freyja: '🌸', nezha: '🔥', guanyin: '🌊', longwang: '🐉',
};

export function renderCombat(
  state: CombatState, container: HTMLElement,
  onCardClick: (uuid: string) => void, onEndTurn: () => void, onUnleash: (godId: GodId) => void
): void {
  container.innerHTML = `
    <div class="combat-screen">
      <div class="combat-hud">
        <div class="hud-group">
          <div class="hud-hp"><span>❤️</span><div class="hp-bar"><div class="hp-fill" style="width:${Math.max(0,(state.playerHp/state.playerMaxHp)*100)}%"></div></div><span>${state.playerHp}/${state.playerMaxHp}</span></div>
          ${state.playerBlock > 0 ? `<span class="hud-block">🛡️ ${state.playerBlock}</span>` : ''}
        </div>
        <div class="hud-group">
          <span class="hud-energy">⚡ ${state.energy}/${state.maxEnergy}</span>
          <span class="hud-deck">📦${state.drawPile.length} 🔥${state.discardPile.length}</span>
        </div>
      </div>
      <div class="enemy-area" id="enemy-area"></div>
      <div class="favor-area" id="favor-area"></div>
      <div class="hand-area" id="hand-area"></div>
    </div>`;

  // Enemies
  const enemyArea = container.querySelector('#enemy-area')!;
  for (const enemy of state.enemies) {
    const el = document.createElement('div');
    el.className = `enemy-slot ${enemy.currentHp <= 0 ? 'dead' : ''}`;
    el.id = `enemy-${enemy.uuid}`;
    el.innerHTML = `
      <div class="enemy-sprite">${enemy.currentHp > 0 ? '👾' : '💀'}</div>
      <div class="enemy-name">${enemy.currentHp}/${enemy.maxHp}</div>
      <div class="enemy-hp-mini"><div class="enemy-hp-fill" style="width:${Math.max(0,(enemy.currentHp/enemy.maxHp)*100)}%"></div></div>
      ${enemy.block > 0 ? `<div style="font-size:10px;color:var(--blue);">🛡${enemy.block}</div>` : ''}
      ${enemy.currentIntent ? `<div class="enemy-intent-badge ${enemy.currentIntent.type}">${enemy.currentIntent.description}</div>` : ''}`;
    enemyArea.appendChild(el);
  }

  // Favor
  const favorArea = container.querySelector('#favor-area')!;
  const readyUltimates = getReadyUltimates(state);
  for (const godId of state.activeGods) {
    const godDef = getGodDef(godId);
    if (!godDef) continue;
    const progress = getFavorProgress(state, godId);
    const isReady = readyUltimates.includes(godId);
    const isUsed = state.unleashedGods.has(godId);

    const el = document.createElement('div');
    el.className = `favor-god ${isReady ? 'ready' : ''} ${isUsed ? 'used' : ''}`;
    el.innerHTML = `
      <div class="favor-god-icon">${GOD_ICONS[godId] || '✨'}</div>
      <div class="favor-god-info">
        <div class="favor-god-name">${godDef.name.en}</div>
        <div class="favor-god-bar"><div class="favor-god-fill" style="width:${progress*100}%"></div></div>
        <div class="favor-god-count">${state.favorMeters.get(godId)??0}/${godDef.favorThreshold}</div>
      </div>`;

    if (isReady && !isUsed) {
      const btn = document.createElement('button');
      btn.className = 'favor-unleash-btn';
      btn.textContent = `⚡ ${godDef.ultimateName.en}`;
      btn.addEventListener('click', (e) => { e.stopPropagation(); onUnleash(godId); });
      el.appendChild(btn);
    }
    favorArea.appendChild(el);
  }

  // End Turn button
  const endBtn = document.createElement('button');
  endBtn.className = 'end-turn-btn';
  endBtn.textContent = 'End Turn ▶';
  endBtn.addEventListener('click', onEndTurn);
  container.appendChild(endBtn);

  // Hand
  const handArea = container.querySelector('#hand-area')! as HTMLElement;
  const playable = getPlayableCards(state);
  const playableUuids = new Set(playable.map(c => c.uuid));
  renderHand(state.hand, handArea, playableUuids, onCardClick);
}
