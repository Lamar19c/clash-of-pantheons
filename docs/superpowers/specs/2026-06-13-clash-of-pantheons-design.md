# 众神之争 / Clash of Pantheons — Game Design Document

**Date:** 2026-06-13
**Status:** Design Approved
**Type:** Game — Roguelike Deckbuilder

---

## 1. Elevator Pitch / 游戏概述

**众神之争 (Clash of Pantheons)** is a roguelike deckbuilder where you play as a deity fighting across mythologies. Every card you play earns **Divine Favor (神明恩赐)** with different gods — please them to unleash world-shattering ultimates.

一款肉鸽卡牌构筑游戏。你扮演神明穿越不同神话世界战斗。每张卡牌为你赢得不同神明的恩赐——取悦神明，释放毁天灭地的终极力量。

---

## 2. Genre & Inspirations / 类型与参考

- **Genre:** Card Battler Deckbuilder Roguelike
- **References:** Slay the Spire (structure), Monster Train (multi-entity), Hades (mythological flavor)
- **Platform:** Web Browser (TypeScript + Vite + DOM)
- **Players:** Single-player

---

## 3. Core Hook: Divine Favor / 核心机制：神明恩赐

### How It Works

Each combat, **3 gods watch from a pool of 6**. Every card belongs to a type that pleases a specific god:

| Card Type / 卡牌类型 | Pleases / 取悦 |
|---|---|
| ⚔️ Attack / 攻击 | Ares, Thor, 哪吒 |
| 🛡️ Skill / 技能 | Athena, Odin, 观音 |
| ✨ Power / 能力 | Apollo, Freyja, 龙王 |
| 🌀 Curse / 诅咒 | No favor / 无恩赐 |

- Playing a card → **+1 Favor** to the matching god
- Favor meter: **5-8 points** to fill (varies by god)
- Once filled → **Unleash** the god's ultimate (once per combat, 0 energy cost)
- **Favor resets each combat** — tactical decisions per fight, not hoarding

### Example Ultimates

| God / 神明 | Ultimate / 终极技能 | Effect / 效果 |
|---|---|---|
| ⚔️ Ares / 阿瑞斯 | War God's Frenzy / 战神之怒 | Deal 30 DMG to all enemies |
| 🦉 Athena / 雅典娜 | Divine Strategy / 神圣策略 | Gain 25 Block. Draw to full hand. |
| ☀️ Apollo / 阿波罗 | Solar Flare / 太阳耀斑 | Double all damage this turn |
| 🐉 龙王 | Dragon King's Flood / 龙王之洪 | 3 Weak + 3 Vulnerable to all enemies |

---

## 4. Heroes / 英雄

### Zeus / 宙斯
- **Pantheon:** Greek / 希腊
- **Playstyle:** Aggressive burst-damage / 激进爆发型
- **Favor gods:** Ares, Athena, Apollo
- **Starting deck:** Balanced mix of attacks and skills
- **Unlock:** Available from start

### Sun Wukong / 孙悟空
- **Pantheon:** Chinese / 中国
- **Playstyle:** Flexible combo-oriented / 灵活连击型
- **Favor gods:** 哪吒, 观音, 龙王
- **Starting deck:** Tricks, stances, and multi-purpose cards
- **Unlock:** 50 Ambrosia (meta currency)

---

## 5. Card System / 卡牌系统

### Card Types
- **Attack / 攻击 (40%)** — Deal damage. Some with secondary effects (block, debuff).
- **Skill / 技能 (35%)** — Block, draw, energy gain, deck manipulation.
- **Power / 能力 (15%)** — Permanent combat buffs. Exhaust on use.
- **Curse / 诅咒 (10%)** — Dead weight. Inflicted by enemies. Some relics invert curses.

### Card Properties
```typescript
{
  id: string;
  name: { en: string; zh: string };
  type: "attack" | "skill" | "power" | "curse";
  cost: number;           // energy / 能量消耗
  damage?: number;
  block?: number;
  draw?: number;
  description: { en: string; zh: string };
  rarity: "common" | "uncommon" | "rare";
  hero: "zeus" | "wukong" | "neutral";
  upgrade: Partial<CardProperties>;
  flavor: { en: string; zh: string };
}
```

### Card Pool
- ~150 cards total
- ~60 neutral cards (available to both heroes)
- ~45 Zeus-specific cards
- ~45 Wukong-specific cards
- Card rewards: pick 1 of 3 after combat wins

---

## 6. Divine Favor System (Detailed) / 恩赐系统详解

### God Pool / 神明池（6位通用神明 + 3位英雄专属）

| God / 神明 | Type / 偏好 | Favor Threshold / 恩赐阈值 |
|---|---|---|
| ⚔️ Ares / 阿瑞斯 | Attack | 6 |
| 🛡️ Athena / 雅典娜 | Skill | 5 |
| ☀️ Apollo / 阿波罗 | Power | 7 |
| 🔨 Thor / 索尔 | Attack | 6 |
| 👁️ Odin / 奥丁 | Skill | 5 |
| 🌸 Freyja / 芙蕾雅 | Power | 7 |
| 🔥 哪吒 (Zeus专属) | Attack | 6 |
| 🌊 观音 (Zeus专属) | Skill | 5 |
| 🐉 龙王 (Wukong专属) | Power | 5 |

### Combat Selection
- Each combat: 3 gods randomly selected from available pool
- Selection revealed at combat start — plan your play accordingly

---

## 7. Pantheon Bond / 神系羁绊

A run-long progression system based on repeatedly unleashing the same god:

| Level / 等级 | Requirement / 条件 | Bonus / 加成 |
|---|---|---|
| Lv.1 相识 | Unleash once / 释放1次 | Start combat with 1 free Favor |
| Lv.2 信任 | Unleash 3 times / 释放3次 | Ultimate effect ×1.5 |
| Lv.3 神选 | Unleash 6 times / 释放6次 | Start each combat with Ultimate charged |

---

## 8. Relics / 遗物系统

~40 relics total, across rarities: Common, Uncommon, Rare, Boss.

Relics are passive items that modify the run. They stack and persist for the entire run.

### Example Relics

| Relic / 遗物 | Rarity | Effect / 效果 |
|---|---|---|
| 🪶 Hermes' Sandals / 赫尔墨斯之靴 | Common | +1 Energy at combat start |
| 🐉 Dragon Pearl / 龙珠 | Rare | Favor threshold -1 |
| ⚡ Zeus's Aegis / 宙斯神盾 | Boss | Gain 15 Block when you Unleash |
| 📜 Book of the Dead / 亡灵书 | Rare | Curses give +1 Favor to Anubis |

---

## 9. Adventure Structure / 冒险结构

### Acts / 章节

| Act / 章节 | Realm / 领域 | Encounters | Boss |
|---|---|---|---|
| Act 1 | 🏛️ Olympus / 奥林匹斯 | 8 + 1 Elite | Greek-themed boss |
| Act 2 | ❄️ Yggdrasil / 世界树 | 8 + 1 Elite | Norse-themed boss |
| Act 3 | 🐉 Celestial Court / 天庭 | 8 + 1 Elite | Pantheon Tyrant (Final) |

### Map Nodes
- **Combat / 战斗** — Standard enemy encounter
- **Elite / 精英** — Harder fight, better rewards (relic guaranteed)
- **Shop / 商店** — Spend gold on cards, relics, card removal
- **Rest / 休息** — Heal 30% HP or upgrade a card
- **Mystery / 随机** — Random event with risk/reward
- **Boss / Boss** — Act-ending fight, must be defeated to advance

### Between Fights
- Win → Card reward (pick 1 of 3) + Gold
- Elite win → Card reward + Relic + extra Gold
- Boss win → Boss relic (pick 1 of 3) + full heal

---

## 10. Combat System / 战斗系统

### Player Turn
- **Energy:** 3 per turn (can be modified by relics)
- **Draw:** 5 cards per turn
- **Hand size:** Max 10 cards
- **Actions:** Play any number of cards (energy permitting), cast Ultimate if charged, end turn
- **Discard:** Unplayed cards → discard pile at end of turn

### Enemy Turn
- Enemies show **intent** for their next action:
  - **Attack:** Deal X damage (shown)
  - **Block:** Gain X block
  - **Buff:** Apply buff to self or allies
  - **Debuff:** Apply status to player
- Intent is visible before player acts — plan around it

### Status Effects / 状态效果
- **Weak / 虚弱:** Deal 25% less damage (stacks in duration)
- **Vulnerable / 易伤:** Take 50% more damage (stacks in duration)
- **Strength / 力量:** +X to attack damage
- **Dexterity / 敏捷:** +X to block gained
- **Poison / 中毒:** Lose X HP per turn, decreases each turn

---

## 11. Meta Progression / 局外成长

### Ambrosia / 神露 (Meta Currency)
- Earned based on run progress (score, floors cleared, bosses defeated)
- Spent on permanent unlocks:
  - Unlock Sun Wukong (50 Ambrosia)
  - Unlock new cards for the card pool
  - Unlock new relics for the relic pool

### Ascension / 进阶难度
- 10 tiers of increasing difficulty
- Unlocked by beating the game at the previous tier
- Modifiers stack cumulatively (e.g., enemies deal more damage, fewer healing opportunities, curses added to deck)

---

## 12. Content Summary / 内容总览

| Category / 类别 | Target Count / 目标数量 |
|---|---|
| Heroes / 英雄 | 2 |
| Cards / 卡牌 | ~150 |
| Gods (Favor patrons) / 恩赐神明 | 9 |
| Relics / 遗物 | ~40 |
| Enemy types / 敌人种类 | ~25 |
| Bosses / Boss | 3 |
| Acts / 章节 | 3 |
| Difficulty tiers / 难度等级 | 10 |
| Events / 随机事件 | ~15 |

---

## 13. Technical Architecture / 技术架构

### Stack
- **Platform:** Web Browser
- **Language:** TypeScript
- **Build Tool:** Vite
- **Rendering:** DOM + CSS (cards are HTML elements)
- **State:** Plain TypeScript objects + event-driven updates
- **Save:** localStorage (run state + meta progress)
- **Audio:** Web Audio API (procedural sounds)
- **No frameworks** — no React, no game engine, minimal dependencies

### Project Structure
```
src/
├── data/           # All content as typed data objects
│   ├── cards.ts    # Card definitions (~150)
│   ├── gods.ts     # God/favor definitions (9)
│   ├── relics.ts   # Relic definitions (~40)
│   ├── enemies.ts  # Enemy definitions (~25)
│   ├── heroes.ts   # Hero starting decks + stats
│   └── acts.ts     # Act maps, encounters, bosses
├── engine/         # Pure game logic — no DOM, fully testable
│   ├── combat.ts   # Combat state machine
│   ├── deck.ts     # Draw, discard, shuffle, exhaust
│   ├── favor.ts    # Divine Favor system
│   ├── bond.ts     # Pantheon Bond progression
│   ├── relics.ts   # Relic effect resolution
│   ├── enemy-ai.ts # Enemy intent + action logic
│   └── run.ts      # Run state: map, HP, gold, relics
├── ui/             # DOM rendering — no game logic
│   ├── combat-view.ts
│   ├── card-view.ts
│   ├── map-view.ts
│   ├── reward-view.ts
│   └── meta-view.ts
├── save.ts         # localStorage save/load
├── audio.ts        # Web Audio procedural sounds
└── main.ts         # Entry point, game loop
```

### Key Design Principles
1. **Engine/ui separation** — Logic never touches DOM. UI never contains game rules. Engine is testable in Node without a browser.
2. **Data-driven content** — Cards, relics, enemies are typed objects. Adding content = adding data rows. AI can generate batches.
3. **No framework lock-in** — Plain TypeScript + DOM + CSS. Fast dev, easy debug, zero dependency overhead.

---

## 14. Future Expansion (Post-Launch) / 后续扩展

- Additional heroes (Norse, Egyptian pantheons)
- Additional acts and realms
- Daily challenges / 每日挑战
- More relics, cards, and events
- Localization expansion

---

## 15. Design Decisions Log / 设计决策记录

| Decision / 决策 | Chosen / 选择 | Rationale / 理由 |
|---|---|---|
| Genre | Card battler deckbuilder | Turn-based = easier to build; deep combinatorial design |
| Theme | Multi-pantheon clash | Rich design space, cross-cultural appeal |
| Core hook | Divine Favor | Tactical tension each turn — play optimal card or please a god? |
| Scope | Focused (2 heroes, 3 acts, ~150 cards) | Shippable in weeks, expandable later |
| Platform | Web (TS + Vite + DOM) | Zero-install, shareable, fast iteration |
| Rendering | DOM/CSS | Cards are native HTML elements; CSS animations for polish |
| Data format | Typed TypeScript objects | AI-friendly, statically checked, easy to batch-generate |
