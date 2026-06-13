// ── Card Types ──
export type CardType = 'attack' | 'skill' | 'power' | 'curse';
export type CardRarity = 'common' | 'uncommon' | 'rare';
export type HeroId = 'zeus' | 'wukong';

export interface LocalizedString {
  en: string;
  zh: string;
}

export interface CardDefinition {
  id: string;
  name: LocalizedString;
  type: CardType;
  cost: number;
  damage?: number;
  block?: number;
  draw?: number;
  description: LocalizedString;
  rarity: CardRarity;
  hero: HeroId | 'neutral';
  upgrade: Partial<CardDefinition>;
  flavor: LocalizedString;
}

export interface CardInstance {
  definitionId: string;
  upgraded: boolean;
  uuid: string;
}

// ── God / Divine Favor Types ──
export type GodId = 'ares' | 'athena' | 'apollo' | 'thor' | 'odin' | 'freyja' | 'nezha' | 'guanyin' | 'longwang';

export interface GodDefinition {
  id: GodId;
  name: LocalizedString;
  preferredType: CardType;
  favorThreshold: number;
  ultimateName: LocalizedString;
  ultimateDescription: LocalizedString;
  ultimateEffect: UltimateEffect;
  hero: HeroId | 'neutral';
}

export type UltimateEffectType = 'damage_all' | 'block_draw' | 'double_damage' | 'debuff_all' | 'heal' | 'strength_buff';

export interface UltimateEffect {
  type: UltimateEffectType;
  value?: number;
  statusToApply?: StatusType;
  statusAmount?: number;
}

// ── Relic Types ──
export type RelicRarity = 'common' | 'uncommon' | 'rare' | 'boss';
export type RelicTrigger = 'on_combat_start' | 'on_card_played' | 'on_turn_start' | 'on_turn_end' | 'on_unleash' | 'on_damage_taken' | 'on_kill';

export interface RelicDefinition {
  id: string;
  name: LocalizedString;
  description: LocalizedString;
  rarity: RelicRarity;
  trigger: RelicTrigger;
  effect: RelicEffect;
  hero?: HeroId;
}

export interface RelicEffect {
  type: string;
  value?: number;
}

// ── Enemy Types ──
export type EnemyIntentType = 'attack' | 'block' | 'buff' | 'debuff';

export interface EnemyIntent {
  type: EnemyIntentType;
  value: number;
  description: string;
}

export interface EnemyPattern {
  minTurn: number;
  weight: number;
  intent: EnemyIntent;
}

export interface EnemyDefinition {
  id: string;
  name: LocalizedString;
  hp: number;
  maxHp: number;
  block: number;
  patterns: EnemyPattern[];
  isBoss: boolean;
  isElite: boolean;
  act: 1 | 2 | 3;
}

export interface EnemyInstance {
  definitionId: string;
  currentHp: number;
  maxHp: number;
  block: number;
  currentIntent: EnemyIntent | null;
  statuses: StatusInstance[];
  uuid: string;
}

// ── Status Effect Types ──
export type StatusType = 'weak' | 'vulnerable' | 'strength' | 'dexterity' | 'poison';

export interface StatusInstance {
  type: StatusType;
  amount: number;
}

// ── Hero Types ──
export interface HeroDefinition {
  id: HeroId;
  name: LocalizedString;
  maxHp: number;
  startingDeck: string[];
  favorGods: GodId[];
  unlockedByDefault: boolean;
  unlockCost: number;
  description: LocalizedString;
}

// ── Run / Adventure Types ──
export type NodeType = 'combat' | 'elite' | 'shop' | 'rest' | 'mystery' | 'boss';

export interface MapNode {
  id: string;
  type: NodeType;
  act: 1 | 2 | 3;
  x: number;
  y: number;
  enemyId?: string;
  connections: string[];
}

export interface RunState {
  heroId: HeroId;
  currentHp: number;
  maxHp: number;
  gold: number;
  deck: CardInstance[];
  relics: string[];
  favorHistory: Map<GodId, number>;
  currentAct: 1 | 2 | 3;
  currentNodeId: string;
  mapNodes: MapNode[];
  ascensionLevel: number;
  seed: number;
}

// ── Combat State Types ──
export interface CombatState {
  playerHp: number;
  playerMaxHp: number;
  playerBlock: number;
  energy: number;
  maxEnergy: number;
  drawPile: CardInstance[];
  hand: CardInstance[];
  discardPile: CardInstance[];
  exhaustPile: CardInstance[];
  enemies: EnemyInstance[];
  activeGods: GodId[];
  favorMeters: Map<GodId, number>;
  unleashedGods: Set<GodId>;
  playerStatuses: StatusInstance[];
  turnNumber: number;
  isPlayerTurn: boolean;
}

// ── Meta Types ──
export interface MetaState {
  ambrosia: number;
  unlockedHeroes: HeroId[];
  unlockedCards: string[];
  unlockedRelics: string[];
  highestAscension: Record<HeroId, number>;
  runHistory: RunHistoryEntry[];
  settings: GameSettings;
}

export interface RunHistoryEntry {
  heroId: HeroId;
  actReached: number;
  bossDefeated: number;
  score: number;
  deckIds: string[];
  timestamp: number;
}

export interface GameSettings {
  language: 'en' | 'zh';
  soundEnabled: boolean;
  screenShake: boolean;
}

// ── Event Types ──
export type GameEvent =
  | { type: 'card_played'; card: CardInstance }
  | { type: 'turn_started' }
  | { type: 'turn_ended' }
  | { type: 'combat_started' }
  | { type: 'combat_ended'; victory: boolean }
  | { type: 'enemy_killed'; enemy: EnemyInstance }
  | { type: 'damage_taken'; amount: number }
  | { type: 'unleashed'; godId: GodId }
  | { type: 'favor_gained'; godId: GodId; amount: number };
