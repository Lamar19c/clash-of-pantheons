import type { CombatState, GodId, RunState } from '../types';
import { getGodDef, getHeroDef, getEnemyDef } from '../data/registry';
import { getFavorProgress, getReadyUltimates } from '../engine/favor';
import { getPlayableCards } from '../engine/combat';
import { renderHand } from './card-view';

// Enemy type icons
const ENEMY_ICONS: Record<string, string> = {
  // Act 1
  harpy: '🦅', satyr: '🐐', skeleton_soldier: '💀', gorgon: '🐍', minotaur_elite: '🐂',
  // Act 2
  draugr: '🧟', frost_giant: '🧊', dark_elf: '🧝', fenrir_elite: '🐺', valkyrie_elite: '👼',
  // Act 3
  yaoguai: '👹', celestial_guardian: '🗡️', fox_spirit: '🦊', erlang_elite: '👁️', jade_emperor_elite: '👑',
  // Act 4
  deep_one: '🐟', shoggoth: '🫧', star_spawn: '⭐', elder_thing_elite: '🦑',
  // Act 5
  einherjar: '⚔️', valkyrie_enemy: '🛡️', berserker_elite: '🪓',
  // Act 6
  fox_demon: '🦊', jiangshi: '🧟', yao_master_elite: '👹',
  // Act 7
  hungry_ghost: '👻', asura: '👿', mara_elite: '😈',
  // Act 8
  shade: '👻', cerberus_elite: '🐕',
  // Act 9
  light_elf: '🧝', nidhogg_elite: '🐉',
};
const BOSS_ICONS: Record<string, string> = {
  hydra_boss: '🐍', jormungandr_boss: '🐉', pantheon_tyrant_boss: '👑',
  cthulhu_boss: '🐙', ragnarok_boss: '🔥', qiongqi_boss: '👹',
  naraka_boss: '👿', hades_boss: '💀', heimdallr_boss: '📯', pantheon_judge: '⚡',
};

function getEnemyIcon(defId: string, isBoss: boolean, isElite: boolean): string {
  if (isBoss) return BOSS_ICONS[defId] || '👑';
  if (isElite) return ENEMY_ICONS[defId] || '💀';
  return ENEMY_ICONS[defId] || '👾';
}

const HERO_PORTRAITS: Record<string, string> = {
  zeus: '🦅', wukong: '🐒', cthulhu: '🐙', sigurd: '🐉', heracles: '🦁',
  loki: '🦊', zhang_daoling: '🧙', xuanzang: '🧘', freyr: '🌾', medea: '🧪', ra: '☀️',
};

export function renderHeroStatusBar(run: RunState, statuses?: { type: string; amount: number }[]): string {
  const heroDef = getHeroDef(run.heroId);
  const portrait = HERO_PORTRAITS[run.heroId] || '❓';
  const name = heroDef?.name.zh ?? '???';

  const statusIcons: Record<string, string> = { strength: '💪', dexterity: '🦶', weak: '🔻', vulnerable: '🎯', poison: '☠️' };
  const statusNames: Record<string, string> = { strength: '力量', dexterity: '敏捷', weak: '虚弱', vulnerable: '易伤', poison: '中毒' };
  const statusColors: Record<string, string> = { strength: '#f55', dexterity: '#48f', weak: '#888', vulnerable: '#f0d060', poison: '#4c8' };

  const statusHtml = statuses && statuses.length > 0
    ? `<div class="hero-status-effects">${statuses.map(s =>
        `<span class="hero-status-badge" style="color:${statusColors[s.type]||'#ddd'};" title="${statusNames[s.type]||s.type}: ${s.amount}层">${statusIcons[s.type]||'•'} ${s.amount}</span>`
      ).join('')}</div>`
    : '';

  return `<div class="hero-status-bar">
    <div class="hero-status-left">
      <span class="hero-status-portrait">${portrait}</span>
      <span class="hero-status-name">${name}</span>
      ${statusHtml}
    </div>
    <div class="hero-status-right">
      <span class="hero-stat">❤️ <strong>${run.currentHp}</strong>/${run.maxHp}</span>
      <span class="hero-stat">💰 ${run.gold}</span>
      <span class="hero-stat">📦 ${run.deck.length}张</span>
      <span class="hero-stat">💎 ${run.relics.length}个</span>
    </div>
  </div>`;
}

const GOD_ICONS: Record<string, string> = {
  ares: '⚔️', athena: '🦉', apollo: '☀️', thor: '🔨', odin: '👁️', freyja: '🌸', nezha: '🔥', guanyin: '🌊', longwang: '🐉',
  cthulhu_god: '🐙', azathoth: '💥', nyarlathotep: '🎭', hel: '💀', fenrir_god: '🐺', jormungandr_god: '🐍',
  nike: '🪽', hephaestus: '🔧', hermes: '🪽', yuanshi: '☯️', taishang: '🧪', xiwangmu: '🍑',
  dizang: '🪷', mile: '😊', weituo: '⚡', baldr: '✨', tyr: '🗡️', heimdallr: '📯',
  hecate: '🔮', nyx: '🌑', circe: '🧪', ra_god: '☀️', anubis: '⚖️', isis: '🪽',
};

const TYPE_NAMES: Record<string, string> = { attack: '攻击', skill: '技能', power: '能力' };

let godPopupTimer: ReturnType<typeof setTimeout> | null = null;
let godPopupEl: HTMLElement | null = null;

function dismissGodPopup(): void {
  if (godPopupTimer) { clearTimeout(godPopupTimer); godPopupTimer = null; }
  if (godPopupEl) { godPopupEl.remove(); godPopupEl = null; }
}

function showGodDetail(godId: GodId, x: number, y: number): void {
  dismissGodPopup();
  const def = getGodDef(godId);
  if (!def) return;

  const popup = document.createElement('div');
  popup.className = 'card-detail-popup god-detail-popup';
  popup.innerHTML = `
    <div class="cdp-header power" style="justify-content:center;">
      <span style="font-size:24px;">${GOD_ICONS[godId] || '✨'}</span>
      <span style="font-weight:700;font-size:14px;color:var(--gold-bright);">${def.name.zh}</span>
    </div>
    <div class="cdp-name" style="text-align:center;">${def.ultimateName.zh}</div>
    <div class="cdp-stats" style="justify-content:center;">
      <span style="color:var(--text-dim);font-size:11px;">偏好: ${TYPE_NAMES[def.preferredType] || def.preferredType} 牌</span>
      <span style="color:var(--gold-bright);font-size:11px;">恩赐阈值: ${def.favorThreshold}</span>
    </div>
    <div class="cdp-desc" style="font-size:13px;text-align:center;">${def.ultimateDescription.zh}</div>
  `;

  const pw = 300; const ph = 200;
  let px = x - pw / 2;
  let py = y - ph - 16;
  if (px < 8) px = 8;
  if (px + pw > window.innerWidth - 8) px = window.innerWidth - pw - 8;
  if (py < 40) py = y + 20;

  popup.style.cssText = `left:${px}px;top:${py}px;`;
  document.body.appendChild(popup);
  godPopupEl = popup;
  requestAnimationFrame(() => { popup.classList.add('visible'); });
}

// Global dismiss for god popups
document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  if (!t.closest('.favor-god') && !t.closest('.god-detail-popup')) dismissGodPopup();
});

export function renderCombat(
  state: CombatState, container: HTMLElement,
  onCardClick: (uuid: string) => void, onEndTurn: () => void, onUnleash: (godId: GodId) => void,
  heroBarHtml: string = '',
): void {
  container.innerHTML = `
    <div class="combat-screen">
      ${heroBarHtml}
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
    const enemyDef = getEnemyDef(enemy.definitionId);
    const isElite = enemyDef?.isElite ?? false;
    const isBoss = enemyDef?.isBoss ?? false;
    const icon = getEnemyIcon(enemy.definitionId, isBoss, isElite);
    const typeClass = isBoss ? 'boss' : isElite ? 'elite' : 'normal';
    const enemyName = enemyDef?.name?.zh ?? '???';

    const el = document.createElement('div');
    el.className = `enemy-slot ${typeClass} ${enemy.currentHp <= 0 ? 'dead' : ''}`;
    el.id = `enemy-${enemy.uuid}`;
    el.innerHTML = `
      <div class="enemy-sprite">
        ${enemy.currentHp > 0 ? icon : '💀'}
        <div class="enemy-type-badge ${typeClass}">${isBoss ? '首领' : isElite ? '精英' : ''}</div>
      </div>
      ${isBoss ? `<div class="enemy-boss-name">${enemyName}</div>` : ''}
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
        <div class="favor-god-name">${godDef.name.zh} <span style="font-size:11px;color:var(--text-faint);">${godDef.ultimateName.zh}</span></div>
        <div class="favor-god-bar"><div class="favor-god-fill" style="width:${progress*100}%"></div></div>
        <div class="favor-god-count">${state.favorMeters.get(godId)??0}/${godDef.favorThreshold} · 长按查看详情</div>
      </div>`;

    // Long-press for god detail popup
    el.addEventListener('mousedown', (e) => {
      godPopupTimer = setTimeout(() => showGodDetail(godId, e.clientX, e.clientY), 500);
    });
    el.addEventListener('mouseup', () => { if (godPopupTimer) clearTimeout(godPopupTimer); });
    el.addEventListener('mouseleave', () => { if (godPopupTimer) clearTimeout(godPopupTimer); });
    el.addEventListener('touchstart', (e) => {
      const t = e.touches[0];
      godPopupTimer = setTimeout(() => showGodDetail(godId, t.clientX, t.clientY), 500);
    }, { passive: true });
    el.addEventListener('touchend', () => { if (godPopupTimer) clearTimeout(godPopupTimer); });
    el.addEventListener('touchmove', () => { if (godPopupTimer) clearTimeout(godPopupTimer); });

    if (isReady && !isUsed) {
      const btn = document.createElement('button');
      btn.className = 'favor-unleash-btn';
      btn.textContent = '⚡ 释放';
      btn.addEventListener('click', (e) => { e.stopPropagation(); onUnleash(godId); });
      el.appendChild(btn);
    }
    favorArea.appendChild(el);
  }

  // End Turn button
  const endBtn = document.createElement('button');
  endBtn.className = 'end-turn-btn';
  endBtn.textContent = '结束回合 ▶';
  endBtn.addEventListener('click', onEndTurn);
  container.appendChild(endBtn);

  // Hand
  const handArea = container.querySelector('#hand-area')! as HTMLElement;
  const playable = getPlayableCards(state);
  const playableUuids = new Set(playable.map(c => c.uuid));
  renderHand(state.hand, handArea, playableUuids, onCardClick);
}
