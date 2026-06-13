// ── Card Types ──
export type CardType = 'attack' | 'skill' | 'power' | 'curse';
export type CardRarity = 'common' | 'uncommon' | 'rare';
export type HeroId = 'zeus' | 'wukong' | 'cthulhu' | 'sigurd' | 'heracles' | 'loki' | 'zhang_daoling' | 'xuanzang' | 'freyr' | 'medea' | 'ra';

export interface LocalizedString {
  en: string;
  zh: string;
}

export type ComboCondition = 'played_3_attacks' | 'played_skill_this_turn' | 'enemy_has_vulnerable' | 'enemy_has_weak' | 'hp_below_50' | 'last_card_was_attack' | 'last_card_was_skill' | 'no_block' | 'has_block' | 'enemy_hp_below_30';

export interface ComboEffect {
  condition: ComboCondition;
  conditionText: LocalizedString;
  bonusDamage?: number;
  bonusBlock?: number;
  bonusDraw?: number;
  extraDescription: LocalizedString;
}

export interface CardDefinition {
  id: string;
  name: LocalizedString;
  type: CardType;
  cost: number;
  damage?: number;
  block?: number;
  draw?: number;
  heal?: number;
  energyGain?: number;
  nextTurnEnergy?: number;
  hpLoss?: number;
  description: LocalizedString;
  rarity: CardRarity;
  hero: HeroId | 'neutral';
  upgrade: Partial<CardDefinition>;
  flavor: LocalizedString;
  combo?: ComboEffect;
}

export interface CardInstance {
  definitionId: string;
  upgraded: boolean;
  uuid: string;
}

// ── God / Divine Favor Types ──
export type GodId = 'ares' | 'athena' | 'apollo' | 'thor' | 'odin' | 'freyja' | 'nezha' | 'guanyin' | 'longwang' | 'cthulhu_god' | 'azathoth' | 'nyarlathotep' | 'hel' | 'fenrir_god' | 'jormungandr_god' | 'nike' | 'hephaestus' | 'hermes' | 'yuanshi' | 'taishang' | 'xiwangmu' | 'dizang' | 'mile' | 'weituo' | 'baldr' | 'tyr' | 'heimdallr' | 'hecate' | 'nyx' | 'circe' | 'ra_god' | 'anubis' | 'isis';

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
  blockValue?: number; // secondary block grant
  healValue?: number; // secondary heal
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
export type EnemyIntentType = 'attack' | 'block' | 'buff' | 'debuff' | 'counter' | 'purge' | 'multiply';

export interface EnemyIntent {
  type: EnemyIntentType;
  value: number;
  description: string;
}

export interface EnemyPattern {
  minTurn: number;
  weight: number;
  intent: EnemyIntent;
  /** Reactive: only use this pattern if player condition is met */
  reactTo?: 'player_has_block' | 'player_no_block' | 'player_has_strength' | 'enemy_low_hp' | 'player_played_attack' | 'always';
}

export interface BossPhase {
  hpThreshold: number; // fraction of max HP (0.0-1.0), triggers when HP drops below this
  triggerMessage: LocalizedString;
  newName: LocalizedString;
  newPatterns: EnemyPattern[];
  /** One-time effect when phase triggers */
  onTrigger?: { type: 'heal' | 'buff' | 'clear_debuffs' | 'summon'; value?: number };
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
  act: number;
  phases?: BossPhase[]; // boss phase transitions
  onKillEffect?: { type: 'explode' | 'buff_allies' | 'heal_allies'; value?: number };
}

export interface EnemyInstance {
  definitionId: string;
  currentHp: number;
  maxHp: number;
  block: number;
  currentIntent: EnemyIntent | null;
  statuses: StatusInstance[];
  uuid: string;
  currentPhase: number; // which phase boss is in (0 = initial)
  phaseTriggered: boolean[]; // which phases have been triggered
}

// ── Status Effect Types ──
export type StatusType = 'weak' | 'vulnerable' | 'strength' | 'dexterity' | 'poison';

export interface StatusInstance {
  type: StatusType;
  amount: number;
}

// ── Hero Types ──
export type HeroPassiveType = 'bonus_damage' | 'free_skill_every_3' | 'start_strength_hp_cost' | 'elite_boss_damage' | 'regen_per_turn' | 'skill_discount' | 'block_heal' | 'low_hp_dex' | 'extra_draw' | 'vampire_heal' | 'half_hp_loss';

export interface HeroPassive {
  type: HeroPassiveType;
  value?: number;
  description: LocalizedString;
}

export interface HeroDefinition {
  id: HeroId;
  name: LocalizedString;
  maxHp: number;
  startingDeck: string[];
  favorGods: GodId[];
  unlockedByDefault: boolean;
  unlockCost: number;
  description: LocalizedString;
  passive: HeroPassive;
}

// ── Run / Adventure Types ──
export type NodeType = 'combat' | 'elite' | 'shop' | 'rest' | 'mystery' | 'boss';

export interface MapNode {
  id: string;
  type: NodeType;
  act: number;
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
  currentAct: number;
  currentNodeId: string;
  mapNodes: MapNode[];
  ascensionLevel: number;
  seed: number;
}

// ── Act Modifier Types ──
export type ActModifier = 'olympus_presence' | 'ragnarok_approaches' | 'celestial_judgment' | 'madness_rising' | 'warriors_honor' | 'dao_balance' | 'nirvana_peace' | 'underworld_chill' | 'asgard_glory' | 'pantheon_apotheosis';

// ── Divine Intervention Types ──
export interface DivineIntervention {
  godId: GodId;
  name: LocalizedString;
  message: LocalizedString;
  effect: 'draw_3' | 'free_energy' | 'heal_15' | 'damage_boost' | 'block_all' | 'weaken_enemies' | 'random_ultimate';
  icon: string;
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
  cardsPlayedThisTurn: string[]; // card definition IDs for combo tracking
  turnHistory: string[][]; // full history of card IDs played each turn
  damageDealtThisTurn: number;
  actModifier: ActModifier | null;
  lastInterventionTurn: number;
  interventionThisCombat: boolean;
  bossPhasesTriggered: number;
  pendingEnergy: number; // energy gained for next turn
  heroPassive: HeroPassive | null;
  skillsPlayedThisCombat: number; // for Wukong passive tracking
}

// ── Meta Types ──
export interface AchievementDef {
  id: string;
  name: LocalizedString;
  description: LocalizedString;
  icon: string;
  category: 'combat' | 'collection' | 'progression' | 'hero' | 'challenge';
}

export interface MetaState {
  ambrosia: number;
  unlockedHeroes: HeroId[];
  unlockedCards: string[];
  unlockedRelics: string[];
  highestAscension: Record<HeroId, number>;
  runHistory: RunHistoryEntry[];
  settings: GameSettings;
  achievements: string[];
  achievementsNew: string[]; // unviewed achievements for notification
  upgrades: Record<string, number>; // meta-progression upgrade levels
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
