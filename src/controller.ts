import type { CombatState, RunState, GodId, MetaState, CardDefinition, CardInstance } from './types';
import { initCombat, playCard, endPlayerTurn, executeEnemyTurn, checkCombatEnd, setDataLookups, checkDivineIntervention, applyIntervention } from './engine/combat';
import { createRun, addCardToRun, addRelic, healPlayer, addGold, spendGold, removeCardFromRun } from './engine/run';
import { gainFavorForCard, unleashUltimate } from './engine/favor';
import { recordUnleash, createBondState, applyBondBonuses, type BondState } from './engine/bond';
import { generateActMap } from './engine/map-generator';
import { getHeroDef, getEnemyDef, getEnemiesByAct, getCardDef, getGodsForHero, getRelicDef } from './data/registry';
import { saveRun, loadRun, deleteRun, hasSavedRun, saveMeta, loadMeta } from './save';
import { renderCombat } from './ui/combat-view';
import { renderMap } from './ui/map-view';
import { renderTitleScreen, renderDeckViewer } from './ui/meta-view';
import { createCardElement } from './ui/card-view';
import { spawnFloatNumber, spawnParticles, screenShake } from './ui/effects';
import { playCardSound, playAttackSound, playBlockSound, playUnleashSound, playVictorySound, playDefeatSound, playClickSound } from './audio';
import { ALL_GODS } from './data/gods';
import { ALL_CARDS } from './data/cards';
import { ALL_RELICS } from './data/relics';

export class GameController {
  private container: HTMLElement;
  private metaState: MetaState;
  private runState: RunState | null = null;
  private combatState: CombatState | null = null;
  private bondState: BondState = createBondState();

  constructor(containerId: string) {
    this.container = document.getElementById(containerId)!;
    this.metaState = loadMeta();
    setDataLookups(getCardDef, getEnemyDef);
  }

  start(): void { this.showTitleScreen(); }

  // ═══════════════════════ UNLOCKS ═══════════════════════
  private checkUnlocks(): void {
    // Unlock Wukong at 50 Ambrosia
    if (this.metaState.ambrosia >= 50 && !this.metaState.unlockedHeroes.includes('wukong')) {
      this.metaState.unlockedHeroes.push('wukong');
      saveMeta(this.metaState);
    }
    // Unlock cards at thresholds
    const cardUnlocks = [
      { cost: 20, ids: ['chain_lightning', 'punish'] },
      { cost: 40, ids: ['finishing_blow', 'momentum'] },
      { cost: 60, ids: ['adrenaline', 'execution'] },
    ];
    for (const tier of cardUnlocks) {
      if (this.metaState.ambrosia >= tier.cost) {
        for (const id of tier.ids) {
          if (!this.metaState.unlockedCards.includes(id)) {
            this.metaState.unlockedCards.push(id);
          }
        }
      }
    }
    saveMeta(this.metaState);
  }

  // ═══════════════════════ TITLE ═══════════════════════
  private showTitleScreen(): void {
    this.checkUnlocks();
    renderTitleScreen(this.container, this.metaState, hasSavedRun(),
      (heroId) => this.startNewRun(heroId as any),
      () => this.continueRun());
  }

  startNewRun(heroId: 'zeus' | 'wukong'): void {
    const heroDef = getHeroDef(heroId);
    if (!heroDef || (!heroDef.unlockedByDefault && !this.metaState.unlockedHeroes.includes(heroId))) return;
    playClickSound();
    this.runState = createRun(heroId, this.metaState.highestAscension[heroId] || 0);
    this.bondState = createBondState();
    this.generateMapForAct();
    this.showMap();
  }

  private continueRun(): void {
    const saved = loadRun();
    if (!saved) { this.showTitleScreen(); return; }
    playClickSound();
    this.runState = saved;
    this.showMap();
  }

  // ═══════════════════════ MAP ═══════════════════════
  private generateMapForAct(): void {
    if (!this.runState) return;
    this.runState.mapNodes = generateActMap(this.runState.currentAct, this.runState.seed);
    this.runState.currentNodeId = this.runState.mapNodes[0]?.id ?? 'start';
  }

  private showMap(): void {
    if (!this.runState) return;
    saveRun(this.runState);
    renderMap(this.runState, this.container, (nodeId) => this.onNodeSelect(nodeId));
    // Add deck viewer button
    const mapScreen = this.container.querySelector('.map-screen');
    if (mapScreen) {
      const btn = document.createElement('button');
      btn.className = 'btn secondary';
      btn.textContent = '📦 查看牌组';
      btn.style.cssText = 'margin-top:8px;';
      btn.addEventListener('click', () => this.showDeckViewer());
      mapScreen.appendChild(btn);
    }
  }

  private onNodeSelect(nodeId: string): void {
    if (!this.runState) return;
    playClickSound();
    this.runState.currentNodeId = nodeId;
    const node = this.runState.mapNodes.find(n => n.id === nodeId);
    if (!node) return;
    switch (node.type) {
      case 'combat': case 'elite': case 'boss': this.startCombat(node.type); break;
      case 'shop': this.showShop(); break;
      case 'rest': this.showRest(); break;
      case 'mystery': this.handleMystery(); break;
    }
  }

  // ═══════════════════════ DECK VIEWER ═══════════════════════
  private showDeckViewer(): void {
    if (!this.runState) return;
    renderDeckViewer(this.container, this.runState.deck, () => this.showMap());
  }

  // ═══════════════════════ COMBAT ═══════════════════════
  private startCombat(type: string): void {
    if (!this.runState) return;
    const heroDef = getHeroDef(this.runState.heroId);
    if (!heroDef) return;

    const heroGods = getGodsForHero(this.runState.heroId);
    const shuffled = [...heroGods].sort(() => Math.random() - 0.5);
    const activeGods = shuffled.slice(0, 3).map(g => g.id) as GodId[];

    const pool = getEnemiesByAct(this.runState.currentAct);
    let candidates = pool.filter(e => type === 'elite' ? e.isElite : type === 'boss' ? e.isBoss : !e.isElite && !e.isBoss);
    if (candidates.length === 0) candidates = pool.slice(0, 1);
    const count = type === 'boss' ? 1 : Math.random() > 0.5 ? 2 : 1;
    const enemies = [...candidates].sort(() => Math.random() - 0.5).slice(0, count);

    this.combatState = initCombat(heroDef, structuredClone(this.runState.deck), enemies, activeGods, this.runState.ascensionLevel, this.runState.currentAct);

    const bonuses = applyBondBonuses(activeGods, this.bondState);
    for (const [godId, amt] of bonuses.extraFavor) {
      this.combatState.favorMeters.set(godId, (this.combatState.favorMeters.get(godId) ?? 0) + amt);
    }
    for (const godId of bonuses.preChargedGods) {
      const gd = ALL_GODS.find(g => g.id === godId);
      if (gd) this.combatState.favorMeters.set(godId, gd.favorThreshold);
    }
    this.renderCombatView();
  }

  private renderCombatView(): void {
    if (!this.combatState) return;
    // Divine Intervention check
    const interventionGod = checkDivineIntervention(this.combatState);
    if (interventionGod) {
      this.combatState = applyIntervention(this.combatState, interventionGod);
      const godDef = ALL_GODS.find(g => g.id === interventionGod);
      if (godDef) {
        spawnFloatNumber(window.innerWidth/2, window.innerHeight/3, `✨ ${godDef.name.zh} intervenes!`, 'gold');
        spawnParticles(window.innerWidth/2, window.innerHeight/3, 15, '#f0d060');
      }
    }
    renderCombat(this.combatState, this.container,
      (uuid) => this.onCardPlay(uuid),
      () => this.onEndTurn(),
      (godId) => this.onUnleash(godId));
  }

  private onCardPlay(uuid: string): void {
    if (!this.combatState || !this.runState) return;
    const card = this.combatState.hand.find(c => c.uuid === uuid);
    if (!card) return;

    const def = getCardDef(card.definitionId);
    if (!def) return;

    const cardEl = this.container.querySelector(`[data-uuid="${uuid}"]`);
    const rect = cardEl?.getBoundingClientRect();
    const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const cy = rect ? rect.top : window.innerHeight / 2;

    const targetEnemy = this.combatState.enemies.find(e => e.currentHp > 0);
    const enemyEl = targetEnemy ? document.getElementById(`enemy-${targetEnemy.uuid}`) : null;
    const ex = enemyEl?.getBoundingClientRect();

    const result = playCard(this.combatState, uuid);
    let state = result.state;

    // Combo feedback
    if (result.comboTriggered) {
      spawnFloatNumber(cx, cy - 60, '💥 COMBO!', 'gold');
      spawnParticles(cx, cy, 12, '#f0d060');
      if (result.comboMessage) {
        const msgEl = document.createElement('div');
        msgEl.style.cssText = `position:fixed;top:30%;left:50%;transform:translateX(-50%);font-size:20px;color:var(--gold-bright);font-family:var(--font-display);z-index:70;pointer-events:none;animation:floatUp 2s ease-out forwards;`;
        msgEl.textContent = result.comboMessage;
        document.body.appendChild(msgEl);
        setTimeout(() => msgEl.remove(), 2000);
      }
    }

    // Boss phase message
    if (state.bossPhasesTriggered > (this.combatState.bossPhasesTriggered ?? 0)) {
      screenShake();
      spawnParticles(window.innerWidth/2, window.innerHeight/2, 25, '#f44');
      spawnFloatNumber(window.innerWidth/2, window.innerHeight/3, '⚠️ PHASE CHANGE!', 'damage');
    }

    // Effects
    if (def.damage) {
      playAttackSound();
      if (ex) spawnFloatNumber(ex.left + ex.width/2, ex.top + 20, `-${card.upgraded ? (def.upgrade.damage??def.damage) : def.damage}`, 'damage');
    }
    if (def.block) {
      playBlockSound();
      spawnFloatNumber(cx, cy - 30, `+${card.upgraded ? (def.upgrade.block??def.block) : def.block} 🛡`, 'block-gain');
    }
    if (def.damage || def.block) {
      spawnParticles(cx, cy, 6, def.damage ? '#e55' : '#48f');
    }

    state = gainFavorForCard(state, def.type);
    this.combatState = state;

    const status = checkCombatEnd(this.combatState);
    if (status === 'victory') setTimeout(() => this.onCombatVictory(), 400);
    else if (status === 'defeat') setTimeout(() => this.onCombatDefeat(), 400);
    else this.renderCombatView();
  }

  private onEndTurn(): void {
    if (!this.combatState) return;
    let state = endPlayerTurn(this.combatState);
    if (state.playerHp <= 0) { this.combatState = state; this.onCombatDefeat(); return; }
    state = executeEnemyTurn(state);
    this.combatState = state;

    // Show damage taken
    if (state.playerHp < (this.runState?.maxHp ?? 80)) {
      const hud = this.container.querySelector('.combat-hud');
      if (hud) { const r = hud.getBoundingClientRect(); spawnFloatNumber(r.left + 100, r.top + 30, 'Hurt!', 'damage'); }
    }

    const status = checkCombatEnd(this.combatState);
    if (status === 'victory') this.onCombatVictory();
    else if (status === 'defeat') this.onCombatDefeat();
    else this.renderCombatView();
  }

  private onUnleash(godId: GodId): void {
    if (!this.combatState) return;
    playUnleashSound();
    screenShake();
    spawnParticles(window.innerWidth/2, window.innerHeight/2, 20, '#f0d060');
    spawnFloatNumber(window.innerWidth/2, window.innerHeight/2 - 40, '⚡ ULTIMATE!', 'gold');

    const state = unleashUltimate(this.combatState, godId);
    this.combatState = state;
    this.bondState = recordUnleash(this.bondState, godId);

    const status = checkCombatEnd(this.combatState);
    if (status === 'victory') setTimeout(() => this.onCombatVictory(), 500);
    else this.renderCombatView();
  }

  // ═══════════════════════ POST-COMBAT ═══════════════════════
  private onCombatVictory(): void {
    if (!this.runState) return;
    playVictorySound();
    const rs = addGold(this.runState, 15 + Math.floor(Math.random() * 20));
    this.runState = rs;
    const node = rs.mapNodes.find(n => n.id === rs.currentNodeId);
    this.combatState = null;

    if (node?.type === 'boss') {
      if (rs.currentAct >= 3) { this.onRunVictory(); return; }
      this.runState = { ...this.runState, currentAct: (this.runState.currentAct + 1) as 1|2|3 };
      this.runState = healPlayer(this.runState, Math.floor(this.runState.maxHp * 0.75));
      this.generateMapForAct();
    }

    saveRun(this.runState);
    this.showCardReward();
  }

  private showCardReward(): void {
    if (!this.runState) return;
    const heroId = this.runState.heroId;
    const pool = ALL_CARDS.filter(c => (c.hero === heroId || c.hero === 'neutral') && c.rarity !== 'common' && Math.random() > 0.5);
    const choices = [...pool].sort(() => Math.random() - 0.5).slice(0, 3);
    // Pad with commons
    while (choices.length < 3) {
      const commons = ALL_CARDS.filter(c => (c.hero === heroId || c.hero === 'neutral') && c.rarity === 'common' && !choices.includes(c));
      if (commons.length === 0) break;
      choices.push(commons[Math.floor(Math.random() * commons.length)]);
    }

    this.container.innerHTML = `<div class="overlay-screen">
      <h2>胜利！选择一张卡牌</h2>
      <p style="color:var(--text-dim);">💰 金币: ${this.runState.gold}</p>
      <div class="reward-cards" id="reward-cards"></div>
      <button class="btn secondary" id="btn-skip-reward">跳过</button>
    </div>`;

    const rewardDiv = this.container.querySelector('#reward-cards')!;
    choices.forEach(cardDef => {
      const cardInst: CardInstance = { definitionId: cardDef.id, upgraded: false, uuid: 'reward-' + cardDef.id };
      const el = createCardElement(cardInst, true, () => {
        this.runState = addCardToRun(this.runState!, cardDef.id);
        playClickSound();
        this.showMap();
      });
      rewardDiv.appendChild(el);
    });

    this.container.querySelector('#btn-skip-reward')!.addEventListener('click', () => this.showMap());
  }

  private onCombatDefeat(): void {
    playDefeatSound();
    const ambrosiaEarned = this.runState ? Math.floor(this.runState.currentAct * 10) + 5 : 5;
    this.metaState.ambrosia += ambrosiaEarned;
    this.checkUnlocks();
    saveMeta(this.metaState);
    deleteRun();
    this.combatState = null;
    this.runState = null;

    const unlockMsg = this.metaState.unlockedHeroes.includes('wukong') && !this.metaState.unlockedHeroes.includes('wukong')
      ? '' : '';
    this.container.innerHTML = `<div class="overlay-screen">
      <h1 style="color:var(--red);font-family:var(--font-display);">败北</h1>
      <p>获得 ${ambrosiaEarned} 💎 神露（总计: ${this.metaState.ambrosia}）</p>
      ${this.metaState.unlockedHeroes.includes('wukong') ? '<p style="color:var(--gold);">🐒 孙悟空已解锁！</p>' : ''}
      <button class="btn" id="btn-return">返回主菜单</button></div>`;
    this.container.querySelector('#btn-return')!.addEventListener('click', () => this.showTitleScreen());
  }

  private onRunVictory(): void {
    if (!this.runState) return;
    playVictorySound();
    const ambrosiaEarned = 50 + (this.runState.ascensionLevel || 0) * 10;
    this.metaState.ambrosia += ambrosiaEarned;
    const heroId = this.runState.heroId;
    this.metaState.highestAscension[heroId] = Math.max(this.metaState.highestAscension[heroId] || 0, (this.runState.ascensionLevel || 0) + 1);
    this.checkUnlocks();
    saveMeta(this.metaState);
    deleteRun();
    this.combatState = null;
    this.runState = null;

    this.container.innerHTML = `<div class="overlay-screen">
      <h1 style="color:var(--gold-bright);font-family:var(--font-display);font-size:40px;">胜利！</h1>
      <p>获得 ${ambrosiaEarned} 💎 神露</p>
      ${this.metaState.unlockedHeroes.includes('wukong') ? '<p style="color:var(--gold);">🐒 孙悟空已解锁！</p>' : ''}
      <p>进阶 ${this.metaState.highestAscension[heroId]} 已解锁</p>
      <button class="btn" id="btn-return">返回主菜单</button></div>`;
    this.container.querySelector('#btn-return')!.addEventListener('click', () => this.showTitleScreen());
  }

  // ═══════════════════════ SHOP ═══════════════════════
  private showShop(): void {
    if (!this.runState) return;
    const heroId = this.runState.heroId;
    // 3 random cards + 1 relic for sale
    const cardChoices = ALL_CARDS.filter(c => c.hero === heroId || c.hero === 'neutral')
      .sort(() => Math.random() - 0.5).slice(0, 3);
    const relicChoice = ALL_RELICS.sort(() => Math.random() - 0.5)[0];

    this.container.innerHTML = `<div class="overlay-screen">
      <h2>🏪 商店</h2><p style="color:var(--gold);">💰 金币: ${this.runState.gold}</p>
      <div class="shop-grid" id="shop-grid"></div>
      ${this.runState.deck.length > 10 ? '<button class="btn danger btn-sm" id="btn-remove-card">删除卡牌 (75💰)</button>' : ''}
      <button class="btn secondary" id="btn-leave-shop">离开商店</button>
    </div>`;

    const grid = this.container.querySelector('#shop-grid')!;
    cardChoices.forEach(def => {
      const price = def.rarity === 'rare' ? 120 : def.rarity === 'uncommon' ? 70 : 40;
      const canAfford = this.runState!.gold >= price;
      const cardInst: CardInstance = { definitionId: def.id, upgraded: false, uuid: 'shop-' + def.id };
      const el = createCardElement(cardInst, canAfford, () => {
        if (!canAfford) return;
        const result = spendGold(this.runState!, price);
        if (!result) return;
        this.runState = addCardToRun(result, def.id);
        playClickSound(); saveRun(this.runState!); this.showShop();
      });
      const wrapper = document.createElement('div');
      wrapper.className = 'shop-item';
      wrapper.innerHTML = `<div class="price ${canAfford ? '' : 'cant-afford'}">${price} 💰</div>`;
      wrapper.appendChild(el);
      grid.appendChild(wrapper);
    });

    // Relic
    if (relicChoice) {
      const price = 150;
      const canAfford = this.runState!.gold >= price;
      const relicDiv = document.createElement('div');
      relicDiv.className = 'shop-item';
      relicDiv.innerHTML = `
        <div style="font-size:28px;">💎</div>
        <div style="font-size:11px;font-weight:700;">${relicChoice.name.zh}</div>
        <div style="font-size:9px;color:var(--text-dim);">${relicChoice.description.zh}</div>
        <div class="price ${canAfford ? '' : 'cant-afford'}">${price} 💰</div>`;
      if (canAfford) relicDiv.addEventListener('click', () => {
        const result = spendGold(this.runState!, price);
        if (!result) return;
        this.runState = addRelic(result, relicChoice.id);
        playClickSound(); saveRun(this.runState!); this.showShop();
      });
      grid.appendChild(relicDiv);
    }

    // Remove card button
    this.container.querySelector('#btn-remove-card')?.addEventListener('click', () => {
      if (!this.runState || this.runState.gold < 75) return;
      const r = spendGold(this.runState, 75);
      if (!r) return;
      this.runState = r;
      this.showRemoveCardView();
    });

    this.container.querySelector('#btn-leave-shop')!.addEventListener('click', () => this.showMap());
  }

  private showRemoveCardView(): void {
    if (!this.runState) return;
    this.container.innerHTML = `<div class="overlay-screen">
      <h2>删除一张卡牌</h2>
      <div class="deck-grid" id="remove-grid"></div>
      <button class="btn secondary" id="btn-cancel-remove">取消</button>
    </div>`;
    const grid = this.container.querySelector('#remove-grid')!;
    this.runState.deck.forEach(card => {
      const el = createCardElement(card, true, () => {
        if (!this.runState) return;
        this.runState = removeCardFromRun(this.runState, card.uuid);
        saveRun(this.runState);
        this.showShop();
      }, true);
      grid.appendChild(el);
    });
    this.container.querySelector('#btn-cancel-remove')!.addEventListener('click', () => this.showShop());
  }

  // ═══════════════════════ REST ═══════════════════════
  private showRest(): void {
    if (!this.runState) return;
    const healAmt = Math.floor(this.runState.maxHp * 0.3);
    this.container.innerHTML = `<div class="overlay-screen">
      <h2>🏕️ 休息</h2>
      <p>❤️ 生命: ${this.runState.currentHp}/${this.runState.maxHp}</p>
      <button class="btn" id="btn-heal">回复 ${healAmt} 生命${healAmt}生命</button>
      <button class="btn secondary" id="btn-leave-rest">离开</button>
    </div>`;
    this.container.querySelector('#btn-heal')!.addEventListener('click', () => {
      if (!this.runState) return;
      this.runState = healPlayer(this.runState, healAmt);
      spawnFloatNumber(window.innerWidth/2, window.innerHeight/2, `+${healAmt} ❤️`, 'heal');
      saveRun(this.runState);
      this.showRest();
    });
    this.container.querySelector('#btn-leave-rest')!.addEventListener('click', () => this.showMap());
  }

  // ═══════════════════════ MYSTERY ═══════════════════════
  private handleMystery(): void {
    if (!this.runState) return;
    const outcomes = [
      { text: '你发现了一座古老的祭坛，什么也没发生。', zh: '你发现了一座古老的祭坛，什么也没发生。', effect: () => {} },
      { text: '神秘人物给了你40金币！', zh: '神秘人物给了你40金币！', effect: () => { this.runState = addGold(this.runState!, 40); } },
      { text: 'You feel divine energy flow through you. 回复 15 HP.', zh: '感受到神圣能量贯穿全身。回复15生命。', effect: () => { this.runState = healPlayer(this.runState!, 15); spawnFloatNumber(window.innerWidth/2, window.innerHeight/2, '+15 ❤️', 'heal'); } },
      { text: '一个诅咒遗物化为尘土。从牌组中移除一张诅咒牌。', zh: '一个诅咒遗物化为尘土。从牌组中移除一张诅咒牌。', effect: () => {
        const curses = this.runState!.deck.filter(c => getCardDef(c.definitionId)?.type === 'curse');
        if (curses.length > 0) this.runState = removeCardFromRun(this.runState!, curses[Math.floor(Math.random() * curses.length)].uuid);
      }},
      { text: '你遭遇伏击！失去10点生命。', zh: '你遭遇伏击！失去10点生命。', effect: () => { this.runState!.currentHp = Math.max(1, this.runState!.currentHp - 10); } },
    ];
    const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];
    outcome.effect();
    saveRun(this.runState!);
    this.container.innerHTML = `<div class="overlay-screen">
      <h2>❓ 随机事件</h2><p>${outcome.text}</p><p style="font-size:12px;color:var(--text-dim);">${outcome.zh}</p>
      <button class="btn" id="btn-leave-mystery">继续</button></div>`;
    this.container.querySelector('#btn-leave-mystery')!.addEventListener('click', () => this.showMap());
  }
}
