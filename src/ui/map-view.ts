import type { RunState } from '../types';

export function renderMap(run: RunState, container: HTMLElement, onNodeClick: (nodeId: string) => void): void {
  const nodes = run.mapNodes;
  if (nodes.length === 0) { container.innerHTML = '<div class="title-screen"><p>Generating map...</p></div>'; return; }

  const actNames = ['', 'Olympus / 奥林匹斯', 'Yggdrasil / 世界树', 'Celestial Court / 天庭'];
  container.innerHTML = `<div id="map-screen"><h2 style="color:var(--gold);">Act ${run.currentAct}: ${actNames[run.currentAct]}</h2>
    <div style="display:flex;gap:16px;font-size:12px;color:var(--text-dim);">
      <span>❤️ ${run.currentHp}/${run.maxHp}</span><span>💰 ${run.gold}</span><span>📦 Deck: ${run.deck.length}</span><span>💎 Relics: ${run.relics.length}</span>
    </div></div>`;

  const mapScreen = container.querySelector('#map-screen')!;
  const maxCol = Math.max(...nodes.map(n => n.x));
  const grid = document.createElement('div');
  grid.className = 'map-grid';

  for (let col = 0; col <= maxCol; col++) {
    const colNodes = nodes.filter(n => n.x === col);
    const colEl = document.createElement('div');
    colEl.className = 'map-column';

    for (const node of colNodes) {
      const nodeEl = document.createElement('div');
      nodeEl.className = `map-node ${node.type}`;
      nodeEl.textContent = getNodeIcon(node.type);
      nodeEl.title = `${node.type} (${node.id})`;

      const currentNode = nodes.find(n => n.id === run.currentNodeId);
      const isAvailable = currentNode?.connections.includes(node.id) ?? (node.x === 0 && nodes.indexOf(node) === 0);
      const isCurrent = node.id === run.currentNodeId;

      if (isCurrent) { nodeEl.style.boxShadow = '0 0 14px var(--gold)'; nodeEl.classList.add('visited'); }
      if (isAvailable && !isCurrent) { nodeEl.classList.add('available'); nodeEl.onclick = () => onNodeClick(node.id); }
      colEl.appendChild(nodeEl);
    }
    grid.appendChild(colEl);
  }
  mapScreen.appendChild(grid);
}

function getNodeIcon(type: string): string {
  switch (type) { case 'combat': return '⚔️'; case 'elite': return '💀'; case 'shop': return '🏪'; case 'rest': return '🏕️'; case 'mystery': return '❓'; case 'boss': return '👑'; default: return '?'; }
}
