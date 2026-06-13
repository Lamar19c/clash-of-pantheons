import type { CombatState, RunState, GodId, MetaState, CardDefinition, CardInstance } from './types';
import { initCombat, playCard, endPlayerTurn, executeEnemyTurn, checkCombatEnd, setDataLookups, checkDivineIntervention, applyIntervention } from './engine/combat';
import { createRun, addCardToRun, addRelic, healPlayer, addGold, spendGold, removeCardFromRun, upgradeCard } from './engine/run';
import { gainFavorForCard, unleashUltimate } from './engine/favor';
import { recordUnleash, createBondState, applyBondBonuses, type BondState } from './engine/bond';
import { generateActMap } from './engine/map-generator';
import { getHeroDef, getEnemyDef, getEnemiesByAct, getCardDef, getGodsForHero, getRelicDef } from './data/registry';
import { ALL_HEROES } from './data/heroes';
import { saveRun, loadRun, deleteRun, hasSavedRun, saveMeta, loadMeta } from './save';
import { renderCombat, renderHeroStatusBar } from './ui/combat-view';
import { renderMap } from './ui/map-view';
import { renderTitleScreen, renderDeckViewer, renderAchievements, renderUpgradeShop } from './ui/meta-view';
import { META_UPGRADES, getUpgradeCost } from './data/upgrades';
import { HERO_INTROS, ACT_NARRATIVES, BOSS_INTROS, VICTORY_EPILOGUE } from './data/story';
import { showStoryPanel } from './ui/story-view';
import { createCardElement } from './ui/card-view';
import { spawnFloatNumber, spawnParticles, screenShake } from './ui/effects';
import { playCardSound, playAttackSound, playBlockSound, playUnleashSound, playVictorySound, playDefeatSound, playClickSound } from './audio';
// BGM disabled — import { playBGM, stopBGM, toggleMute } from './bgm';
import { ALL_GODS } from './data/gods';
import { ALL_CARDS } from './data/cards';
import { ALL_RELICS } from './data/relics';
import { ALL_ACHIEVEMENTS, getAchievement } from './data/achievements';

export class GameController {
  private container: HTMLElement;
  private metaState: MetaState;
  private runState: RunState | null = null;
  private combatState: CombatState | null = null;
  private bondState: BondState = createBondState();
  // Achievement tracking
  private totalEnemiesKilled = 0;
  private totalElitesKilled = 0;
  private totalBossesKilled = 0;
  private runAttacksPlayed = 0;
  private currentCombatAttacksPlayed = 0;
  private currentCombatDamageTaken = 0;
  private maxTurnDamage = 0;
  private currentCombatHealed = 0;
  private runCombosTriggered = 0;

  constructor(containerId: string) {
    this.container = document.getElementById(containerId)!;
    this.metaState = loadMeta();
    setDataLookups(getCardDef, getEnemyDef);
  }

  start(): void { this.showTitleScreen(); }

  private unlockAchievement(id: string): void {
    if (this.metaState.achievements.includes(id)) return; // already earned
    this.metaState.achievements.push(id);
    this.metaState.achievementsNew.push(id);
    saveMeta(this.metaState);
    const def = getAchievement(id);
    if (!def) return;
    // Show popup notification
    const popup = document.createElement('div');
    popup.style.cssText = 'position:fixed;top:80px;right:20px;z-index:200;background:linear-gradient(135deg,#1c1c35,#0f0f1a);border:2px solid var(--gold);border-radius:12px;padding:14px 18px;animation:achieveSlide 3s ease-out forwards;pointer-events:none;';
    popup.innerHTML = `<div style="font-size:28px;">${def.icon}</div><div style="color:var(--gold-bright);font-weight:700;font-size:14px;">🏆 成就解锁!</div><div style="color:var(--text);font-size:13px;font-weight:600;">${def.name.zh}</div><div style="color:var(--text-dim);font-size:11px;">${def.description.zh}</div>`;
    document.body.appendChild(popup);
    setTimeout(() => popup.remove(), 3200);
  }

  private checkCombatAchievements(state: CombatState): void {
    if (!this.runState) return;
    // Max turn damage
    if (state.damageDealtThisTurn > this.maxTurnDamage) {
      this.maxTurnDamage = state.damageDealtThisTurn;
    }
    // Track attacks for pacifist
    this.currentCombatAttacksPlayed++;
    this.runAttacksPlayed++;
  }

  private checkPostCombatAchievements(finalState: CombatState): void {
    this.totalEnemiesKilled += finalState.turnHistory.flat().length > 0 ? 1 : 0;
    // First blood
    this.unlockAchievement('first_blood');
    // Untouchable
    if (this.currentCombatDamageTaken === 0) this.unlockAchievement('untouchable');
    // Slayer 50
    if (this.totalEnemiesKilled >= 50) this.unlockAchievement('slayer_50');
    // Devastator (100+ in one turn)
    if (this.maxTurnDamage >= 100) this.unlockAchievement('devastator');
    // Pacifist (no attack cards played)
    if (this.currentCombatAttacksPlayed === 0) this.unlockAchievement('pacifist');
    // Speed demon (boss in 3 turns or less)
    const isBoss = finalState.enemies.some(e => { const ed = getEnemyDef(e.definitionId); return ed?.isBoss; });
    if (isBoss && finalState.turnNumber <= 3) this.unlockAchievement('speed_demon');
    // Hero-specific
    const heroId = this.runState!.heroId;
    if (this.maxTurnDamage >= 150 && heroId === 'zeus') this.unlockAchievement('zeus_thunder');
    if (this.runCombosTriggered >= 10) this.unlockAchievement('wukong_combo');
    if (finalState.playerHp === finalState.playerMaxHp && heroId === 'heracles') this.unlockAchievement('heracles_tank');
    if (this.currentCombatHealed >= 50 && heroId === 'zhang_daoling') this.unlockAchievement('zhang_heal');
    // Reset per-combat counters
    this.currentCombatDamageTaken = 0;
    this.currentCombatAttacksPlayed = 0;
    this.currentCombatHealed = 0;
    this.maxTurnDamage = 0;
    this.runCombosTriggered = 0;
  }

  // ═══════════════════════ UNLOCKS ═══════════════════════
  private checkUnlocks(): void {
    // Unlock Wukong at 50 Ambrosia
    // Auto-unlock heroes based on ambrosia thresholds
    const unlockThresholds: [string, number][] = [
      ['wukong', 50], ['sigurd', 60], ['freyr', 60], ['heracles', 70],
      ['zhang_daoling', 70], ['xuanzang', 70], ['cthulhu', 80],
      ['loki', 80], ['medea', 80], ['ra', 90],
    ];
    for (const [heroId, threshold] of unlockThresholds) {
      if (this.metaState.ambrosia >= threshold && !this.metaState.unlockedHeroes.includes(heroId as any)) {
        this.metaState.unlockedHeroes.push(heroId as any);
        saveMeta(this.metaState);
      }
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
    // playBGM('title');
    document.body.className = ''; // clear act theme on title
    this.checkUnlocks();
    renderTitleScreen(this.container, this.metaState, hasSavedRun(),
      (heroId) => this.startNewRun(heroId as any),
      () => this.continueRun());
    // Wire achievements button
    const achieveBtn = this.container.querySelector('#btn-achievements');
    if (achieveBtn) achieveBtn.addEventListener('click', () => this.showAchievements());
    const upgradeBtn = this.container.querySelector('#btn-upgrades');
    if (upgradeBtn) upgradeBtn.addEventListener('click', () => this.showUpgradeShop());
  }

  private showUpgradeShop(): void {
    renderUpgradeShop(this.container, this.metaState,
      (upgradeId) => this.buyUpgrade(upgradeId),
      () => this.showTitleScreen()
    );
  }

  private buyUpgrade(upgradeId: string): void {
    const u = META_UPGRADES.find(x => x.id === upgradeId);
    if (!u) return;
    const lvl = this.metaState.upgrades[upgradeId] ?? 0;
    if (lvl >= u.maxLevel) return;
    const cost = getUpgradeCost(u, lvl);
    if (this.metaState.ambrosia < cost) return;
    this.metaState.ambrosia -= cost;
    this.metaState.upgrades[upgradeId] = lvl + 1;
    saveMeta(this.metaState);
    spawnFloatNumber(window.innerWidth / 2, window.innerHeight / 2, `⬆ ${u.name.zh} Lv${lvl + 1}!`, 'gold');
    this.showUpgradeShop();
  }

  private showAchievements(): void {
    renderAchievements(this.container, this.metaState,
      () => this.showTitleScreen(),
      () => { this.metaState.achievementsNew = []; saveMeta(this.metaState); }
    );
  }

  startNewRun(heroId: string): void {
    const heroDef = getHeroDef(heroId);
    if (!heroDef || (!heroDef.unlockedByDefault && !this.metaState.unlockedHeroes.includes(heroId as any))) return;
    playClickSound();
    this.runState = createRun(heroId as any, (this.metaState.highestAscension as any)[heroId] || 0);
    // Apply meta upgrades
    const hpUp = this.metaState.upgrades['max_hp'] ?? 0;
    if (hpUp > 0) this.runState.maxHp += hpUp * 5;
    const goldUp = this.metaState.upgrades['start_gold'] ?? 0;
    if (goldUp > 0) this.runState.gold += goldUp * 20;
    this.runState.currentHp = this.runState.maxHp;
    this.bondState = createBondState();
    this.generateMapForAct();
    // Hero intro story
    const intro = HERO_INTROS[heroId];
    if (intro) {
      showStoryPanel(intro, () => this.showMap());
    } else {
      this.showMap();
    }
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

  private setActTheme(): void {
    const act = this.runState?.currentAct ?? 0;
    document.body.className = act > 0 ? `act-theme-${act}` : '';
  }

  private showMap(): void {
    // playBGM('map');
    this.setActTheme();
    if (!this.runState) return;
    saveRun(this.runState);
    renderMap(this.runState, this.container, (nodeId) => this.onNodeSelect(nodeId), () => this.confirmAbandonRun());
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
      case 'rest': this.restUsed = null; this.showRest(); break;
      case 'mystery': this.handleMystery(); break;
    }
  }

  private confirmAbandonRun(): void {
    if (!this.runState) return;
    const partialAmbrosia = Math.floor(this.runState.currentAct * 8);
    this.container.innerHTML = `<div class="overlay-screen">
      <h2>🏳️ 放弃冒险</h2>
      <p>确定要放弃当前冒险吗？</p>
      <p style="color:var(--text-dim);font-size:13px;">你将获得 ${partialAmbrosia} 💎 神露作为部分奖励</p>
      <div style="display:flex;gap:12px;margin-top:8px;">
        <button class="btn danger" id="btn-confirm-abandon">确认放弃</button>
        <button class="btn secondary" id="btn-cancel-abandon">继续冒险</button>
      </div>
    </div>`;
    this.container.querySelector('#btn-confirm-abandon')!.addEventListener('click', () => this.abandonRun(partialAmbrosia));
    this.container.querySelector('#btn-cancel-abandon')!.addEventListener('click', () => this.showMap());
  }

  private abandonRun(ambrosia: number): void {
    if (!this.runState) return;
    this.metaState.ambrosia += ambrosia;
    saveMeta(this.metaState);
    deleteRun();
    this.runState = null;
    this.combatState = null;
    // stopBGM();
    this.container.innerHTML = `<div class="overlay-screen">
      <h2>🏳️ 冒险结束</h2>
      <p>获得 ${ambrosia} 💎 神露</p>
      <button class="btn" id="btn-return-abandon">返回主菜单</button>
    </div>`;
    this.container.querySelector('#btn-return-abandon')!.addEventListener('click', () => this.showTitleScreen());
  }

  // ═══════════════════════ DECK VIEWER ═══════════════════════
  private showDeckViewer(): void {
    if (!this.runState) return;
    renderDeckViewer(this.container, this.runState.deck, () => this.showMap());
  }

  // ═══════════════════════ COMBAT ═══════════════════════
  private startCombat(type: string): void {
    if (!this.runState) return;
    this.setActTheme();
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

    this.combatState = initCombat(heroDef, structuredClone(this.runState.deck), enemies, activeGods, this.runState.ascensionLevel, this.runState.currentAct, this.runState.currentHp);
    // Meta upgrade: starting energy
    const energyUp = this.metaState.upgrades['start_energy'] ?? 0;
    if (energyUp > 0) this.combatState.energy += energyUp;
    // Music
    const bossEnemy = enemies.find(e => e.isBoss);
    // playBGM(bossEnemy ? 'boss' : 'combat');
    // Boss dialogue
    if (bossEnemy && BOSS_INTROS[bossEnemy.id]) {
      showStoryPanel(BOSS_INTROS[bossEnemy.id], () => this.renderCombatView());
      return;
    }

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
      (godId) => this.onUnleash(godId),
      this.runState ? renderHeroStatusBar(this.runState, this.combatState?.playerStatuses) : '');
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

    // Achievement tracking
    if (def.type === 'attack') this.currentCombatAttacksPlayed++;
    if (def.heal) this.currentCombatHealed += (card.upgraded && def.upgrade.heal ? def.upgrade.heal : def.heal!);
    if (state.damageDealtThisTurn > this.maxTurnDamage) this.maxTurnDamage = state.damageDealtThisTurn;

    // Combo feedback
    if (result.comboTriggered) {
      this.runCombosTriggered++;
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
    if (def.heal) {
      spawnFloatNumber(cx, cy - 45, `+${card.upgraded ? (def.upgrade.heal??def.heal) : def.heal} 💚`, 'heal');
    }
    if (def.damage || def.block || def.heal) {
      spawnParticles(cx, cy, 6, def.damage ? '#e55' : def.heal ? '#4c8' : '#48f');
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
    const hpBeforeEnemy = this.combatState.playerHp;
    let state = endPlayerTurn(this.combatState);
    if (state.playerHp <= 0) { this.combatState = state; this.onCombatDefeat(); return; }
    state = executeEnemyTurn(state);
    this.currentCombatDamageTaken += Math.max(0, hpBeforeEnemy - state.playerHp);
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
    // Achievement checks
    if (this.combatState) this.checkPostCombatAchievements(this.combatState);
    const combatNode = this.runState.mapNodes.find(n => n.id === this.runState!.currentNodeId);
    if (combatNode?.type === 'elite') { this.totalElitesKilled++; if (this.totalElitesKilled >= 10) this.unlockAchievement('elite_hunter'); }
    if (combatNode?.type === 'boss') { this.totalBossesKilled++; if (this.runState!.heroId === 'sigurd' && this.totalBossesKilled >= 5) this.unlockAchievement('sigurd_boss'); }

    // Carry combat HP back to run state (persistent HP)
    this.runState = { ...this.runState, currentHp: this.combatState?.playerHp ?? this.runState.currentHp };
    const rs = addGold(this.runState, 15 + Math.floor(Math.random() * 20));
    this.runState = rs;
    const bossNode = rs.mapNodes.find(n => n.id === rs.currentNodeId);
    this.combatState = null;

    if (bossNode?.type === 'boss') {
      if (rs.currentAct >= 10) { this.onRunVictory(); return; }
      this.runState = { ...this.runState, currentAct: this.runState.currentAct + 1 };
      this.runState = healPlayer(this.runState, Math.floor(this.runState.maxHp * 0.75));
      this.generateMapForAct();
      // Act narrative
      const narrative = ACT_NARRATIVES[this.runState.currentAct];
      if (narrative) {
        showStoryPanel(narrative, () => this.showMap());
        return;
      }
      // Act progression achievements
      if (this.runState.currentAct >= 4) this.unlockAchievement('act3_clear');
      if (this.runState.currentAct >= 7) this.unlockAchievement('act6_clear');
    }

    saveRun(this.runState);
    this.showCardReward();
  }

  private showCardReward(): void {
    if (!this.runState) return;
    const heroId = this.runState.heroId;
    const choiceCount = 3 + (this.metaState.upgrades['card_choices'] ?? 0);
    const pool = ALL_CARDS.filter(c => (c.hero === heroId || c.hero === 'neutral') && c.rarity !== 'common' && Math.random() > 0.5);
    const choices = [...pool].sort(() => Math.random() - 0.5).slice(0, choiceCount);
    // Pad with commons
    while (choices.length < choiceCount) {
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
    const ambrosiaGainMult = 1 + (this.metaState.upgrades['ambrosia_gain'] ?? 0) * 0.2;
    const ambrosiaEarned = Math.floor(((this.runState ? this.runState.currentAct * 10 + 5 : 5)) * ambrosiaGainMult);
    this.metaState.ambrosia += ambrosiaEarned;
    this.checkUnlocks();
    saveMeta(this.metaState);
    deleteRun();
    this.combatState = null;
    this.runState = null;

    const unlockedHeroNames = ALL_HEROES.filter(h => this.metaState.unlockedHeroes.includes(h.id)).map(h => h.name.zh);
    this.container.innerHTML = `<div class="overlay-screen">
      <h1 style="color:var(--red);font-family:var(--font-display);">败北</h1>
      <p>获得 ${ambrosiaEarned} 💎 神露（总计: ${this.metaState.ambrosia}）</p>
      ${unlockedHeroNames.length > 0 ? `<p style="color:var(--gold);">已解锁英雄: ${unlockedHeroNames.join('、')}</p>` : ''}
      <button class="btn" id="btn-return">返回主菜单</button></div>`;
    this.container.querySelector('#btn-return')!.addEventListener('click', () => this.showTitleScreen());
  }

  private onRunVictory(): void {
    if (!this.runState) return;
    playVictorySound();
    const ambrosiaGainMult = 1 + (this.metaState.upgrades['ambrosia_gain'] ?? 0) * 0.2;
    const ambrosiaEarned = Math.floor((50 + (this.runState.ascensionLevel || 0) * 10) * ambrosiaGainMult);
    this.metaState.ambrosia += ambrosiaEarned;
    const heroId = this.runState.heroId;
    const heroDef = getHeroDef(heroId);
    this.metaState.highestAscension[heroId] = Math.max(this.metaState.highestAscension[heroId] || 0, (this.runState.ascensionLevel || 0) + 1);
    // Hero win achievements
    this.unlockAchievement('act10_clear');
    this.unlockAchievement(`${heroId}_win`);
    // Minimalist
    if (this.runState.deck.length <= 12) this.unlockAchievement('minimalist');
    // Collector
    if (this.runState.deck.length >= 20) this.unlockAchievement('collector_20');
    // Relic hunter
    if (this.runState.relics.length >= 8) this.unlockAchievement('relic_hunter');
    // All heroes
    if (this.metaState.unlockedHeroes.length >= 10) this.unlockAchievement('all_heroes');
    // Ambrosia hoarder
    if (this.metaState.ambrosia >= 500) this.unlockAchievement('ambrosia_500');
    this.checkUnlocks();
    saveMeta(this.metaState);

    const deckSize = this.runState.deck.length;
    const relicsCount = this.runState.relics.length;
    const heroName = heroDef?.name.zh ?? '???';
    const heroPortrait = ({ zeus:'🦅',wukong:'🐒',cthulhu:'🐙',sigurd:'🐉',heracles:'🦁',loki:'🦊',zhang_daoling:'🧙',xuanzang:'🧘',freyr:'🌾',medea:'🧪',ra:'☀️' } as any)[heroId] || '👑';

    // Show epilogue, then victory screen
    const epilogue = VICTORY_EPILOGUE[heroId] || VICTORY_EPILOGUE['default'];
    const renderVictory = () => {
      // Spawn victory particle burst
      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          spawnParticles(window.innerWidth * (0.2 + Math.random() * 0.6), window.innerHeight * (0.2 + Math.random() * 0.6), 15, '#f0d060');
        }, i * 300);
      }
      this.container.innerHTML = `<div class="victory-screen">
        <div class="victory-bg-glow"></div>
        <div class="victory-content">
          <div class="victory-crown">👑</div>
          <h1 class="victory-title">万 神 殿 之 主</h1>
          <p class="victory-subtitle">Pantheon Master</p>
          <div class="victory-divider"></div>
          <div class="victory-hero">
            <span class="victory-hero-icon">${heroPortrait}</span>
            <span class="victory-hero-name">${heroName}</span>
          </div>
          <div class="victory-stats">
            <div class="victory-stat"><span class="victory-stat-val">${deckSize}</span><span class="victory-stat-lbl">张卡牌</span></div>
            <div class="victory-stat"><span class="victory-stat-val">${relicsCount}</span><span class="victory-stat-lbl">个遗物</span></div>
            <div class="victory-stat"><span class="victory-stat-val">+${ambrosiaEarned}</span><span class="victory-stat-lbl">神露</span></div>
          </div>
          <p class="victory-ascension">进阶 ${this.metaState.highestAscension[heroId]} 已解锁</p>
          <button class="btn victory-btn" id="btn-return">返回主菜单</button>
        </div>
      </div>`;
      this.container.querySelector('#btn-return')!.addEventListener('click', () => this.showTitleScreen());
    };

    deleteRun();
    this.combatState = null;
    this.runState = null;

    showStoryPanel(epilogue, renderVictory);
  }

  // ═══════════════════════ SHOP ═══════════════════════
  private showShop(): void {
    if (!this.runState) return;
    const heroId = this.runState.heroId;
    // 3 random cards + 1 relic for sale
    const cardChoices = ALL_CARDS.filter(c => c.hero === heroId || c.hero === 'neutral')
      .sort(() => Math.random() - 0.5).slice(0, 3);
    const relicChoice = ALL_RELICS.sort(() => Math.random() - 0.5)[0];
    const discount = 1 - (this.metaState.upgrades['shop_discount'] ?? 0) * 0.1;

    this.container.innerHTML = `<div class="overlay-screen">
      <h2>🏪 商店</h2><p style="color:var(--gold);">💰 金币: ${this.runState.gold}</p>
      <div class="shop-grid" id="shop-grid"></div>
      ${this.runState.deck.length > 10 ? `<button class="btn danger btn-sm" id="btn-remove-card">删除卡牌 (${Math.floor(75 * discount)}💰)</button>` : ''}
      <button class="btn secondary" id="btn-leave-shop">离开商店</button>
    </div>`;

    const grid = this.container.querySelector('#shop-grid')!;
    cardChoices.forEach(def => {
      const basePrice = def.rarity === 'rare' ? 120 : def.rarity === 'uncommon' ? 70 : 40;
      const price = Math.floor(basePrice * discount);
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
      const price = Math.floor(150 * discount);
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
  private restUsed: 'heal' | 'upgrade' | null = null;

  private showRest(): void {
    if (!this.runState) return;
    const healAmt = Math.floor(this.runState.maxHp * 0.3);
    const canHeal = this.restUsed !== 'heal' && this.runState.currentHp < this.runState.maxHp;
    const canUpgrade = this.restUsed !== 'upgrade' && this.runState.deck.some(c => !c.upgraded);
    const canAct = canHeal || canUpgrade;

    this.container.innerHTML = `<div class="overlay-screen">
      <h2>🏕️ 休息</h2>
      <p>❤️ 生命: ${this.runState.currentHp}/${this.runState.maxHp}</p>
      <p style="font-size:12px;color:var(--text-dim);">选择一项：回复生命或升级一张卡牌</p>
      <div style="display:flex;gap:16px;margin-top:8px;">
        ${canHeal ? `<button class="btn" id="btn-heal">💚 回复 ${healAmt} 生命</button>` : ''}
        ${canUpgrade ? `<button class="btn" id="btn-upgrade">⬆️ 升级卡牌</button>` : ''}
      </div>
      ${!canAct ? '<p style="font-size:12px;color:var(--text-dim);">没有可执行的操作</p>' : ''}
      <button class="btn secondary" id="btn-leave-rest" style="margin-top:12px;">离开</button>
    </div>`;

    const healBtn = this.container.querySelector('#btn-heal');
    if (healBtn) healBtn.addEventListener('click', () => {
      if (!this.runState) return;
      this.runState = healPlayer(this.runState, healAmt);
      spawnFloatNumber(window.innerWidth/2, window.innerHeight/2, `+${healAmt} ❤️`, 'heal');
      saveRun(this.runState);
      this.restUsed = 'heal';
      this.showRest();
    });

    const upgradeBtn = this.container.querySelector('#btn-upgrade');
    if (upgradeBtn) upgradeBtn.addEventListener('click', () => this.showUpgradeSelect());

    this.container.querySelector('#btn-leave-rest')!.addEventListener('click', () => {
      this.restUsed = null;
      this.showMap();
    });
  }

  private showUpgradeSelect(): void {
    if (!this.runState) return;
    const upgradable = this.runState.deck.filter(c => !c.upgraded);

    this.container.innerHTML = `<div class="overlay-screen">
      <h2>⬆️ 选择要升级的卡牌</h2>
      <p style="font-size:12px;color:var(--text-dim);">升级后卡牌数值提升，费用可能降低</p>
      <div class="deck-viewer" id="upgrade-grid" style="max-height:50vh;overflow-y:auto;"></div>
      <button class="btn secondary" id="btn-cancel-upgrade">返回</button>
    </div>`;

    const grid = this.container.querySelector('#upgrade-grid')! as HTMLElement;
    const gridEl = document.createElement('div');
    gridEl.className = 'deck-grid';
    for (const card of upgradable) {
      const el = createCardElement(card, true, () => {
        if (!this.runState) return;
        this.runState = upgradeCard(this.runState, card.uuid);
        spawnFloatNumber(window.innerWidth/2, window.innerHeight/2, '⬆️ 升级!', 'gold');
        saveRun(this.runState);
        this.restUsed = 'upgrade';
        this.showRest();
      }, true);
      gridEl.appendChild(el);
    }
    grid.appendChild(gridEl);

    this.container.querySelector('#btn-cancel-upgrade')!.addEventListener('click', () => this.showRest());
  }

  // ═══════════════════════ MYSTERY ═══════════════════════
  private handleMystery(): void {
    if (!this.runState) return;
    const outcomes = [
      { text: 'You discover an ancient altar. Nothing happens.', zh: '你发现了一座古老的祭坛，什么也没发生。', effect: () => {} },
      { text: 'A mysterious figure gives you 40 gold!', zh: '神秘人物给了你40金币！', effect: () => { this.runState = addGold(this.runState!, 40); } },
      { text: 'You feel divine energy flow through you. Heal 15 HP.', zh: '感受到神圣能量贯穿全身。回复15生命。', effect: () => { this.runState = healPlayer(this.runState!, 15); spawnFloatNumber(window.innerWidth/2, window.innerHeight/2, '+15 ❤️', 'heal'); } },
      { text: 'A cursed relic crumbles to dust. Remove a Curse from your deck.', zh: '一个诅咒遗物化为尘土。从牌组中移除一张诅咒牌。', effect: () => {
        const curses = this.runState!.deck.filter(c => getCardDef(c.definitionId)?.type === 'curse');
        if (curses.length > 0) this.runState = removeCardFromRun(this.runState!, curses[Math.floor(Math.random() * curses.length)].uuid);
      }},
      { text: 'Ambush! Lose 10 HP.', zh: '你遭遇伏击！失去10点生命。', effect: () => { this.runState!.currentHp = Math.max(1, this.runState!.currentHp - 10); } },
    ];
    const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];
    outcome.effect();
    saveRun(this.runState!);
    this.container.innerHTML = `<div class="overlay-screen">
      <h2>❓ 随机事件</h2><p>${outcome.zh}</p><p style="font-size:11px;color:var(--text-dim);">${outcome.text}</p>
      <button class="btn" id="btn-leave-mystery">继续</button></div>`;
    this.container.querySelector('#btn-leave-mystery')!.addEventListener('click', () => this.showMap());
  }
}
