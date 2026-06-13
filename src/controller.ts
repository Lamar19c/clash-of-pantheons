import type { CombatState, RunState, GodId, MetaState, CardDefinition } from './types';
import { initCombat, playCard, endPlayerTurn, executeEnemyTurn, checkCombatEnd, setDataLookups } from './engine/combat';
import { createRun, addCardToRun, addRelic, healPlayer, addGold } from './engine/run';
import { gainFavorForCard, unleashUltimate, getReadyUltimates } from './engine/favor';
import { recordUnleash, createBondState, applyBondBonuses, type BondState } from './engine/bond';
import { generateActMap } from './engine/map-generator';
import { getHeroDef, getEnemyDef, getEnemiesByAct, getCardDef, getGodsForHero } from './data/registry';
import { saveRun, loadRun, deleteRun, hasSavedRun, saveMeta, loadMeta } from './save';
import { renderCombat } from './ui/combat-view';
import { renderMap } from './ui/map-view';
import { renderTitleScreen } from './ui/meta-view';
import { ALL_GODS } from './data/gods';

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

  private showTitleScreen(): void {
    renderTitleScreen(this.container, this.metaState, hasSavedRun(),
      (heroId) => this.startNewRun(heroId as any),
      () => this.continueRun());
  }

  startNewRun(heroId: 'zeus' | 'wukong'): void {
    const heroDef = getHeroDef(heroId);
    if (!heroDef || (!heroDef.unlockedByDefault && !this.metaState.unlockedHeroes.includes(heroId))) return;
    this.runState = createRun(heroId, this.metaState.highestAscension[heroId] || 0);
    this.bondState = createBondState();
    this.generateMapForAct();
    this.showMap();
  }

  private continueRun(): void {
    const saved = loadRun();
    if (!saved) { this.showTitleScreen(); return; }
    this.runState = saved;
    this.showMap();
  }

  private generateMapForAct(): void {
    if (!this.runState) return;
    this.runState.mapNodes = generateActMap(this.runState.currentAct, this.runState.seed);
    this.runState.currentNodeId = this.runState.mapNodes[0]?.id ?? 'start';
  }

  private showMap(): void {
    if (!this.runState) return;
    saveRun(this.runState);
    renderMap(this.runState, this.container, (nodeId) => this.onNodeSelect(nodeId));
  }

  private onNodeSelect(nodeId: string): void {
    if (!this.runState) return;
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

  private startCombat(type: string): void {
    if (!this.runState) return;
    const heroDef = getHeroDef(this.runState.heroId);
    if (!heroDef) return;

    // Select 3 gods
    const heroGods = getGodsForHero(this.runState.heroId);
    const shuffled = [...heroGods].sort(() => Math.random() - 0.5);
    const activeGods = shuffled.slice(0, 3).map(g => g.id) as GodId[];

    // Select enemies
    const pool = getEnemiesByAct(this.runState.currentAct);
    let candidates = pool.filter(e => type === 'elite' ? e.isElite : type === 'boss' ? e.isBoss : !e.isElite && !e.isBoss);
    if (candidates.length === 0) candidates = pool.slice(0, 1);
    const count = type === 'boss' ? 1 : Math.random() > 0.5 ? 2 : 1;
    const shuffledEnemies = [...candidates].sort(() => Math.random() - 0.5);
    const enemies = shuffledEnemies.slice(0, count);

    this.combatState = initCombat(heroDef, this.runState.deck, enemies, activeGods, this.runState.ascensionLevel);

    // Apply bond bonuses
    const bonuses = applyBondBonuses(activeGods, this.bondState);
    for (const [godId, amt] of bonuses.extraFavor) {
      this.combatState.favorMeters.set(godId, (this.combatState.favorMeters.get(godId) ?? 0) + amt);
    }
    for (const godId of bonuses.preChargedGods) {
      const godDef = ALL_GODS.find(g => g.id === godId);
      if (godDef) this.combatState.favorMeters.set(godId, godDef.favorThreshold);
    }

    this.renderCombatView();
  }

  private renderCombatView(): void {
    if (!this.combatState) return;
    renderCombat(this.combatState, this.container,
      (uuid) => this.onCardPlay(uuid),
      () => this.onEndTurn(),
      (godId) => this.onUnleash(godId));
  }

  private onCardPlay(uuid: string): void {
    if (!this.combatState || !this.runState) return;
    const card = this.combatState.hand.find(c => c.uuid === uuid);
    if (!card) return;

    let state = playCard(this.combatState, uuid);
    const def = getCardDef(card.definitionId);
    if (def) state = gainFavorForCard(state, def.type);
    this.combatState = state;

    const status = checkCombatEnd(this.combatState);
    if (status === 'victory') this.onCombatVictory();
    else if (status === 'defeat') this.onCombatDefeat();
    else this.renderCombatView();
  }

  private onEndTurn(): void {
    if (!this.combatState) return;
    let state = endPlayerTurn(this.combatState);
    if (state.playerHp <= 0) { this.combatState = state; this.onCombatDefeat(); return; }
    state = executeEnemyTurn(state);
    this.combatState = state;
    const status = checkCombatEnd(this.combatState);
    if (status === 'victory') this.onCombatVictory();
    else if (status === 'defeat') this.onCombatDefeat();
    else this.renderCombatView();
  }

  private onUnleash(godId: GodId): void {
    if (!this.combatState) return;
    this.combatState = unleashUltimate(this.combatState, godId);
    this.bondState = recordUnleash(this.bondState, godId);
    const status = checkCombatEnd(this.combatState);
    if (status === 'victory') this.onCombatVictory();
    else this.renderCombatView();
  }

  private onCombatVictory(): void {
    if (!this.runState) return;
    const rs = addGold(this.runState, 15 + Math.floor(Math.random() * 20));
    this.runState = rs;
    const node = rs.mapNodes.find(n => n.id === rs.currentNodeId);

    if (node?.type === 'boss') {
      if (this.runState.currentAct >= 3) { this.onRunVictory(); return; }
      this.runState.currentAct = (this.runState.currentAct + 1) as 1|2|3;
      this.runState = healPlayer(this.runState, Math.floor(this.runState.maxHp * 0.75));
      this.generateMapForAct();
    }
    this.combatState = null;
    saveRun(this.runState);
    this.showMap();
  }

  private onCombatDefeat(): void {
    const ambrosiaEarned = this.runState ? Math.floor(this.runState.currentAct * 10) + 5 : 5;
    this.metaState.ambrosia += ambrosiaEarned;
    saveMeta(this.metaState);
    deleteRun();
    this.combatState = null;
    this.runState = null;

    this.container.innerHTML = `<div class="title-screen">
      <h1 style="color:var(--red);">Defeated / 败北</h1><p>Earned ${ambrosiaEarned} 💎 Ambrosia / 获得${ambrosiaEarned}神露</p>
      <button class="btn" id="btn-return">Return to Title / 返回主菜单</button></div>`;
    this.container.querySelector('#btn-return')!.addEventListener('click', () => this.showTitleScreen());
  }

  private onRunVictory(): void {
    if (!this.runState) return;
    const ambrosiaEarned = 50 + (this.runState.ascensionLevel || 0) * 10;
    this.metaState.ambrosia += ambrosiaEarned;
    const heroId = this.runState.heroId;
    this.metaState.highestAscension[heroId] = Math.max(this.metaState.highestAscension[heroId] || 0, (this.runState.ascensionLevel || 0) + 1);
    if (this.metaState.ambrosia >= 50 && !this.metaState.unlockedHeroes.includes('wukong')) {
      this.metaState.unlockedHeroes.push('wukong');
    }
    saveMeta(this.metaState);
    deleteRun();
    this.combatState = null;
    this.runState = null;

    this.container.innerHTML = `<div class="title-screen">
      <h1 style="color:var(--gold);">Victory! / 胜利！</h1><p>Earned ${ambrosiaEarned} 💎 Ambrosia</p>
      ${this.metaState.unlockedHeroes.includes('wukong') ? '<p style="color:var(--gold);">🐒 Sun Wukong unlocked! / 孙悟空已解锁！</p>' : ''}
      <p>Ascension ${this.metaState.highestAscension[heroId]} unlocked / 进阶${this.metaState.highestAscension[heroId]}已解锁</p>
      <button class="btn" id="btn-return">Return to Title / 返回主菜单</button></div>`;
    this.container.querySelector('#btn-return')!.addEventListener('click', () => this.showTitleScreen());
  }

  private showShop(): void {
    if (!this.runState) return;
    this.container.innerHTML = `<div class="title-screen"><h2>🏪 Shop / 商店</h2><p>💰 Gold: ${this.runState.gold}</p><p style="color:var(--text-dim)">Coming soon...</p><button class="btn" id="btn-leave">Leave / 离开</button></div>`;
    this.container.querySelector('#btn-leave')!.addEventListener('click', () => this.showMap());
  }

  private showRest(): void {
    if (!this.runState) return;
    const healAmt = Math.floor(this.runState.maxHp * 0.3);
    this.container.innerHTML = `<div class="title-screen"><h2>🏕️ Rest / 休息</h2><p>❤️ HP: ${this.runState.currentHp}/${this.runState.maxHp}</p>
      <button class="btn" id="btn-heal">Heal ${healAmt} HP / 回复${healAmt}生命</button><button class="btn btn-sm" id="btn-leave" style="margin-top:8px;">Leave / 离开</button></div>`;
    this.container.querySelector('#btn-heal')!.addEventListener('click', () => {
      if (!this.runState) return;
      this.runState = healPlayer(this.runState, healAmt);
      saveRun(this.runState);
      this.showRest();
    });
    this.container.querySelector('#btn-leave')!.addEventListener('click', () => this.showMap());
  }

  private handleMystery(): void {
    if (!this.runState) return;
    const outcomes = [
      'You find an ancient altar. Nothing happens. / 你发现了一座古老的祭坛，什么也没发生。',
      'A mysterious figure offers you gold. +30 Gold! / 神秘人物给了你30金币！',
      'You feel a strange power. Heal 10 HP. / 感受到奇异的力量，回复10点生命。',
    ];
    const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];
    if (outcome.includes('Gold')) this.runState = addGold(this.runState, 30);
    if (outcome.includes('Heal')) this.runState = healPlayer(this.runState, 10);
    saveRun(this.runState);
    this.container.innerHTML = `<div class="title-screen"><h2>❓ Mystery / 随机事件</h2><p>${outcome}</p><button class="btn" id="btn-leave">Continue / 继续</button></div>`;
    this.container.querySelector('#btn-leave')!.addEventListener('click', () => this.showMap());
  }
}
