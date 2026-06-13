import type { CardDefinition, GodDefinition, RelicDefinition, EnemyDefinition, HeroDefinition } from '../types';
import { ALL_CARDS } from './cards';
import { ALL_GODS } from './gods';
import { ALL_HEROES } from './heroes';
import { ALL_ENEMIES } from './enemies';
import { ALL_RELICS } from './relics';

export function getCardDef(id: string): CardDefinition | undefined {
  return ALL_CARDS.find(c => c.id === id);
}
export function getGodDef(id: string): GodDefinition | undefined {
  return ALL_GODS.find(g => g.id === id);
}
export function getRelicDef(id: string): RelicDefinition | undefined {
  return ALL_RELICS.find(r => r.id === id);
}
export function getEnemyDef(id: string): EnemyDefinition | undefined {
  return ALL_ENEMIES.find(e => e.id === id);
}
export function getHeroDef(id: string): HeroDefinition | undefined {
  return ALL_HEROES.find(h => h.id === id);
}
export function getCardsByHero(heroId: string): CardDefinition[] {
  return ALL_CARDS.filter(c => c.hero === heroId || c.hero === 'neutral');
}
export function getGodsForHero(heroId: string): GodDefinition[] {
  return ALL_GODS.filter(g => g.hero === heroId || g.hero === 'neutral');
}
export function getEnemiesByAct(act: 1 | 2 | 3): EnemyDefinition[] {
  return ALL_ENEMIES.filter(e => e.act === act);
}
