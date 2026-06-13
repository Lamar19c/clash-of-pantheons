import type { CombatState, GodId } from '../types';
import { getGodDef } from '../data/registry';
import { getFavorProgress, getReadyUltimates } from '../engine/favor';
import { getPlayableCards } from '../engine/combat';
import { renderHand } from './card-view';

export function renderCombat(
  state: CombatState, container: HTMLElement,
  onCardClick: (uuid: string) => void, onEndTurn: () => void, onUnleash: (godId: GodId) => void
): void {
  container.innerHTML = `
    <div id="combat-hud">
      <div class="hud-stat">❤️ <div class="hp-bar"><div class="hp-fill" style="width:${(state.playerHp/state.playerMaxHp)*100}%"></div></div> ${state.playerHp}/${state.playerMaxHp}</div>
      <div class="hud-stat"><span class="block-display">🛡️ ${state.playerBlock}</span></div>
      <div class="hud-stat"><span class="energy-display">⚡ ${state.energy}/${state.maxEnergy}</span></div>
      <div class="hud-stat">📦 ${state.drawPile.length} | 🔥 ${state.discardPile.length}</div>
    </div>
    <div id="enemy-area"></div>
    <div id="favor-area"></div>
    <div id="hand-area"></div>`;

  // Enemies
  const enemyArea = container.querySelector('#enemy-area')!;
  for (const enemy of state.enemies) {
    const el = document.createElement('div');
    el.className = `enemy ${enemy.currentHp <= 0 ? 'dead' : ''}`;
    el.innerHTML = `
      <div style="font-size:28px;">${enemy.currentHp > 0 ? '👾' : '💀'}</div>
      <div style="font-size:11px;font-weight:bold;">${enemy.currentHp}/${enemy.maxHp}</div>
      ${enemy.block > 0 ? `<div style="color:#4af;font-size:10px;">🛡️ ${enemy.block}</div>` : ''}
      ${enemy.currentIntent ? `<div class="enemy-intent ${enemy.currentIntent.type}">${enemy.currentIntent.description}</div>` : ''}`;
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
    const isUnleashed = state.unleashedGods.has(godId);

    const el = document.createElement('div');
    el.className = 'favor-meter';
    el.innerHTML = `
      <div class="favor-god-name"><span>${godDef.name.en}</span><span style="font-size:9px;color:#888;">${state.favorMeters.get(godId)??0}/${godDef.favorThreshold}</span></div>
      <div class="favor-bar"><div class="favor-fill" style="width:${progress*100}%"></div></div>
      ${isUnleashed ? '<div style="font-size:8px;color:#555;">Used</div>' : ''}`;

    if (isReady && !isUnleashed) {
      const btn = document.createElement('div');
      btn.className = 'ultimate-ready';
      btn.textContent = `⚡ ${godDef.ultimateName.en}`;
      btn.style.cssText = 'margin-top:2px;';
      btn.onclick = () => onUnleash(godId);
      el.appendChild(btn);
    }
    favorArea.appendChild(el);
  }

  // End Turn
  const endBtn = document.createElement('button');
  endBtn.id = 'end-turn-btn';
  endBtn.textContent = 'End Turn';
  endBtn.onclick = onEndTurn;
  container.appendChild(endBtn);

  // Hand
  const handArea = container.querySelector('#hand-area')! as HTMLElement;
  const playable = getPlayableCards(state);
  const playableUuids = new Set(playable.map(c => c.uuid));
  renderHand(state.hand, handArea, playableUuids, onCardClick);
}
