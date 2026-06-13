import type { RunState, MetaState, HeroId } from './types';

const SAVE_KEY = 'clash_of_pantheons_save';
const META_KEY = 'clash_of_pantheons_meta';

export function saveRun(run: RunState): void {
  const serialized = JSON.stringify(run, (key, value) => {
    if (value instanceof Map) return { __type: 'Map', entries: Array.from(value.entries()) };
    if (value instanceof Set) return { __type: 'Set', entries: Array.from(value.values()) };
    return value;
  });
  localStorage.setItem(SAVE_KEY, serialized);
}

export function loadRun(): RunState | null {
  const data = localStorage.getItem(SAVE_KEY);
  if (!data) return null;
  return JSON.parse(data, (key, value) => {
    if (value?.__type === 'Map') return new Map(value.entries);
    if (value?.__type === 'Set') return new Set(value.entries);
    return value;
  });
}

export function deleteRun(): void { localStorage.removeItem(SAVE_KEY); }
export function hasSavedRun(): boolean { return localStorage.getItem(SAVE_KEY) !== null; }

export function saveMeta(meta: MetaState): void {
  const serialized = JSON.stringify(meta, (key, value) => {
    if (value instanceof Map) return { __type: 'Map', entries: Array.from(value.entries()) };
    return value;
  });
  localStorage.setItem(META_KEY, serialized);
}

export function loadMeta(): MetaState {
  const data = localStorage.getItem(META_KEY);
  if (!data) return createDefaultMeta();
  const parsed = JSON.parse(data, (key, value) => {
    if (value?.__type === 'Map') return new Map(value.entries);
    return value;
  });
  // Merge with defaults so new fields are never undefined
  const defaults = createDefaultMeta();
  return { ...defaults, ...parsed, settings: { ...defaults.settings, ...(parsed.settings || {}) } };
}

export function createDefaultMeta(): MetaState {
  return {
    ambrosia: 0, unlockedHeroes: ['zeus'], unlockedCards: [], unlockedRelics: [],
    highestAscension: { zeus: 0, wukong: 0, cthulhu: 0, sigurd: 0, heracles: 0, loki: 0, zhang_daoling: 0, xuanzang: 0, freyr: 0, medea: 0, ra: 0 }, runHistory: [],
    settings: { language: 'en', soundEnabled: true, screenShake: true },
    achievements: [], achievementsNew: [], upgrades: {},
  };
}
