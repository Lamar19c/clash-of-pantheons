# CLAUDE.md

此文件为 Claude Code (claude.ai/code) 在此仓库中工作提供指导。

## 常用命令

```bash
npm run dev          # 启动 Vite 开发服务器（热更新）
npm run build        # TypeScript 检查 + Vite 生产构建
npx tsc --noEmit    # 仅 TypeScript 类型检查（不输出文件）
```

项目未配置测试框架。`src/engine/` 中的引擎逻辑是纯 TypeScript，不依赖 DOM，可在 Node 或浏览器控制台中直接导入函数进行测试。

## 架构概览

**技术栈：** TypeScript + Vite + DOM/CSS。无框架。Web Audio API 生成程序化音效。localStorage 持久化存储。

**核心分层：** `src/engine/`（纯游戏逻辑，零 DOM）↔ `src/ui/`（DOM 渲染，零游戏规则）。引擎层可在无浏览器环境下测试。UI 层读取状态并调用引擎函数——绝不反向调用。

**数据驱动内容：** 卡牌、神明、敌人、遗物、英雄均以类型化对象定义在 `src/data/` 中。添加一张卡牌 = 在 `src/data/cards.ts` 中添加一个对象。注册表（`src/data/registry.ts`）提供查找函数。所有内容实现 `src/types.ts` 中定义的接口。

**状态管理：** 纯 TypeScript 对象。所有引擎函数均为纯函数——接收状态，返回新状态（永不修改原对象）。`CombatState` 和 `RunState` 中使用 Map 和 Set，通过 `src/save.ts` 中的自定义序列化器存储到 localStorage。

## 核心机制：神明恩赐

每场战斗，从9位神明池中随机选取3位旁观。卡牌有类型（攻击/技能/能力/诅咒）。打出卡牌时，对应类型偏好的神明获得 +1 恩赐。填满恩赐条（5-8点）→ 释放该神明的终极技能（每场战斗一次，0能量）。恩赐每场战斗重置。

神系羁绊追踪整局冒险中对每位神明的释放次数：Lv1 相识（释放1次）开场赠送1点恩赐，Lv2 信任（3次）终极技能效果×1.5，Lv3 神选（6次）开场即满恩赐。

## 关键文件

| 文件 | 作用 |
|---|---|
| `src/types.ts` | 所有 TypeScript 接口 — Card, God, Enemy, CombatState, RunState 等 |
| `src/controller.ts` | `GameController` 类 — 连接引擎 ↔ UI，处理游戏主循环 |
| `src/engine/combat.ts` | 战斗状态机 — 初始化、出牌、结束回合、执行敌人回合 |
| `src/engine/favor.ts` | 神明恩赐 — 获取恩赐、卡牌触发恩赐、释放终极技能、检查就绪 |
| `src/engine/bond.ts` | 神系羁绊 — 记录释放、获取羁绊等级、应用羁绊加成 |
| `src/engine/deck.ts` | 卡牌操作 — 洗牌、抽牌、弃牌、消耗、伤害/格挡计算 |
| `src/engine/status.ts` | 状态效果 — 施加、衰减、中毒处理、伤害修正 |
| `src/engine/enemy-ai.ts` | 敌人意图选择（加权随机）与执行 |
| `src/engine/run.ts` | 冒险状态 — 创建冒险、添加卡牌、添加遗物、消费金币、升级卡牌 |
| `src/engine/map-generator.ts` | 程序化地图生成（种子随机数、分支路线） |
| `src/data/cards.ts` | ~53张卡牌定义（宙斯、悟空、中立） |
| `src/data/gods.ts` | 9位神明定义及终极技能效果 |
| `src/data/heroes.ts` | 2位英雄定义及初始牌组和恩赐神明分配 |
| `src/data/enemies.ts` | ~18种敌人定义分布于3个章节+Boss |
| `src/data/relics.ts` | ~16个遗物定义及触发/效果对 |
| `src/data/registry.ts` | 所有数据类型的查找函数 |
| `src/save.ts` | localStorage 存取（Map/Set 自定义序列化） |
| `src/audio.ts` | Web Audio API 程序化音效 — 卡牌、攻击、释放、胜利、失败 |
| `src/ui/combat-view.ts` | 渲染战斗界面 — 敌人、恩赐条、手牌、结束回合按钮 |
| `src/ui/card-view.ts` | 卡牌 DOM 元素工厂（含稀有度、类型样式、费用徽章） |
| `src/ui/map-view.ts` | 冒险地图（含 SVG 连接线） |
| `src/ui/meta-view.ts` | 标题界面、英雄选择、牌组查看 |
| `src/ui/effects.ts` | 浮动数字、粒子爆发、屏幕震动 |

## 添加内容

所有游戏内容遵循相同模式——在 `src/data/` 中对应数组添加对象即可：

```typescript
// src/data/cards.ts — 添加新卡牌
{
  id: 'my_card',
  name: { en: 'Card Name', zh: '卡牌名' },
  type: 'attack',        // attack | skill | power | curse
  cost: 1,
  damage: 8,             // 可选
  block: 2,              // 可选
  draw: 1,               // 可选
  description: { en: 'Deal 8 damage. Draw 1.', zh: '造成8点伤害。抽1张。' },
  rarity: 'uncommon',    // common | uncommon | rare
  hero: 'neutral',       // zeus | wukong | neutral
  upgrade: { damage: 11 },
  flavor: { en: 'Flavor text.', zh: '风味文字。' },
}
```

卡牌会自动获得类型样式、费用显示和稀有度标识（通过 `src/ui/card-view.ts`），无需修改 UI 代码。
