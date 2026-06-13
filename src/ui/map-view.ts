import type { RunState, MapNode } from '../types';
import { renderHeroStatusBar } from './combat-view';

const ACT_NAMES: Record<number, string> = {
  1: '奥林匹斯', 2: '世界树', 3: '天庭', 4: '拉莱耶', 5: '英灵殿',
  6: '昆仑仙境', 7: '极乐净土', 8: '冥界深渊', 9: '阿斯加德', 10: '万神殿'
};

export function renderMap(run: RunState, container: HTMLElement, onNodeClick: (nodeId: string) => void, onAbandon?: () => void): void {
  const nodes = run.mapNodes;
  if (nodes.length === 0) { container.innerHTML = '<div class="overlay-screen"><p>正在生成地图...</p></div>'; return; }

  container.innerHTML = `<div class="map-screen">
    ${renderHeroStatusBar(run)}
    <h2>第${run.currentAct}章: ${ACT_NAMES[run.currentAct]}</h2>
    <div class="map-path-container" id="map-path-container">
      <div class="map-path-grid" id="map-path-grid"></div>
    </div>
    ${onAbandon ? '<button class="btn btn-abandon" id="btn-abandon-run">🏳️ 放弃冒险</button>' : ''}
  </div>`;

  const mapPathGrid = container.querySelector('#map-path-grid')! as HTMLElement;
  const maxCol = Math.max(...nodes.map(n => n.x));
  const currentNode = nodes.find(n => n.id === run.currentNodeId);

  for (let col = 0; col <= maxCol; col++) {
    const colNodes = nodes.filter(n => n.x === col).sort((a, b) => a.y - b.y);

    // Trail before this floor (not before first column)
    if (col > 0) {
      const prevColNodes = nodes.filter(n => n.x === col - 1);
      const trailEl = document.createElement('div');
      trailEl.className = 'map-trail';
      const hasConnection = prevColNodes.some(n =>
        n.connections.some(tid => nodes.find(mn => mn.id === tid && mn.x === col))
      );
      if (hasConnection) trailEl.classList.add('active');
      if (col - 1 < (currentNode?.x ?? 0)) trailEl.classList.add('traversed');
      mapPathGrid.appendChild(trailEl);
    }

    // Floor column
    const floorEl = document.createElement('div');
    floorEl.className = 'map-floor';
    floorEl.dataset.floor = String(col);

    // Floor header
    const headerEl = document.createElement('div');
    headerEl.className = 'map-floor-header';
    const isCurrentFloor = col === (currentNode?.x ?? 0);
    const isPastFloor = col < (currentNode?.x ?? 0);
    headerEl.innerHTML = `<span>${col === 0 ? '🏁 起点' : col === maxCol ? '👑 终点' : `第${col}关`}</span>`;
    if (isCurrentFloor) headerEl.classList.add('current-floor');
    if (isPastFloor) headerEl.classList.add('past-floor');
    floorEl.appendChild(headerEl);

    // Nodes
    const nodesEl = document.createElement('div');
    nodesEl.className = 'map-floor-nodes';
    for (const node of colNodes) {
      const nodeEl = document.createElement('div');
      nodeEl.className = `map-node ${node.type}`;
      nodeEl.id = node.id;
      nodeEl.innerHTML = `<span class="map-node-icon">${getNodeIcon(node.type, run.currentAct)}</span><span class="map-node-label">${getNodeLabel(node.type, run.currentAct)}</span>`;

      const isAvailable = currentNode?.connections.includes(node.id) ?? (col === 0);
      const isCurrent = node.id === run.currentNodeId;

      if (isCurrent) { nodeEl.classList.add('current'); }
      if (isCurrent || isNodeVisited(run, node)) { nodeEl.classList.add('visited'); }
      if (isAvailable && !isCurrent) {
        nodeEl.classList.add('available');
        nodeEl.addEventListener('click', () => onNodeClick(node.id));
      }
      nodesEl.appendChild(nodeEl);
    }
    floorEl.appendChild(nodesEl);

    mapPathGrid.appendChild(floorEl);
  }

  // Abandon button
  if (onAbandon) {
    const btn = container.querySelector('#btn-abandon-run');
    if (btn) btn.addEventListener('click', onAbandon);
  }
}

function isNodeVisited(run: RunState, node: MapNode): boolean {
  const currentNode = run.mapNodes.find(n => n.id === run.currentNodeId);
  if (!currentNode) return false;
  return node.x < currentNode.x;
}

// Act-themed icon sets
const ACT_ICON_SETS: Record<number, Record<string, string>> = {
  1: { combat: '⚔️', elite: '💀', shop: '🏪', rest: '🏕️', mystery: '❓', boss: '👑' }, // Greek
  2: { combat: '🪓', elite: '🐺', shop: '🔮', rest: '🌲', mystery: 'ᚱ', boss: '🐉' }, // Norse
  3: { combat: '🗡️', elite: '👹', shop: '🏮', rest: '⛩️', mystery: '🔴', boss: '🐲' }, // Chinese
  4: { combat: '🦑', elite: '👁️', shop: '📜', rest: '🌊', mystery: '🌀', boss: '🐙' }, // Cthulhu
  5: { combat: '⚡', elite: '🐻', shop: '🍺', rest: '🔥', mystery: '🌈', boss: '⚔️' }, // Valhalla
  6: { combat: '🔥', elite: '🦊', shop: '🏔️', rest: '☯️', mystery: '✨', boss: '🐉' }, // Kunlun
  7: { combat: '🪷', elite: '👿', shop: '🛕', rest: '🧘', mystery: '☸️', boss: '👹' }, // Pure Land
  8: { combat: '💀', elite: '🔥', shop: '🕯️', rest: '🌑', mystery: '👻', boss: '👑' }, // Tartarus
  9: { combat: '🛡️', elite: '⚡', shop: '🏰', rest: '🌌', mystery: '🌟', boss: '🐺' }, // Asgard
  10:{ combat: '⚔️', elite: '💀', shop: '🏪', rest: '🏕️', mystery: '❓', boss: '👑' }, // Pantheon
};

function getNodeIcon(type: string, act?: number): string {
  const set = (act && ACT_ICON_SETS[act]) ? ACT_ICON_SETS[act] : ACT_ICON_SETS[1];
  return set[type] || '?';
}

function getNodeLabel(type: string, act?: number): string {
  switch (type) {
    case 'combat': return act === 4 ? '异界' : act === 8 ? '亡灵' : '战斗';
    case 'elite': return act === 4 ? '古神' : act === 7 ? '天魔' : '精英';
    case 'shop': return '商店';
    case 'rest': return act === 6 ? '丹房' : act === 7 ? '禅定' : '休息';
    case 'mystery': return act === 4 ? '疯狂' : '???';
    case 'boss': return act === 4 ? '旧神' : act === 10 ? '终焉' : '首领';
    default: return '';
  }
}
