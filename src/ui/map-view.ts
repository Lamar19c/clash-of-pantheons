import type { RunState, MapNode } from '../types';

const ACT_NAMES: Record<number, string> = { 1: 'Olympus / 奥林匹斯', 2: 'Yggdrasil / 世界树', 3: 'Celestial Court / 天庭' };

export function renderMap(run: RunState, container: HTMLElement, onNodeClick: (nodeId: string) => void): void {
  const nodes = run.mapNodes;
  if (nodes.length === 0) { container.innerHTML = '<div class="overlay-screen"><p>Generating map...</p></div>'; return; }

  container.innerHTML = `<div class="map-screen">
    <h2>Act ${run.currentAct}: ${ACT_NAMES[run.currentAct]}</h2>
    <div class="map-header-stats">
      <span>❤️ ${run.currentHp}/${run.maxHp}</span><span>💰 ${run.gold}</span>
      <span>📦 ${run.deck.length} cards</span><span>💎 ${run.relics.length} relics</span>
    </div>
    <div class="map-container" id="map-container"><div class="map-grid" id="map-grid"></div></div>
  </div>`;

  const mapGrid = container.querySelector('#map-grid')! as HTMLElement;
  const maxCol = Math.max(...nodes.map(n => n.x));

  for (let col = 0; col <= maxCol; col++) {
    const colNodes = nodes.filter(n => n.x === col);
    const colEl = document.createElement('div');
    colEl.className = 'map-column';
    colEl.dataset.col = String(col);

    for (const node of colNodes) {
      const nodeEl = document.createElement('div');
      nodeEl.className = `map-node ${node.type}`;
      nodeEl.textContent = getNodeIcon(node.type);
      nodeEl.title = `${node.type.toUpperCase()} — ${node.id}`;
      nodeEl.id = node.id;

      const currentNode = nodes.find(n => n.id === run.currentNodeId);
      const isAvailable = currentNode?.connections.includes(node.id) ?? (col === 0);
      const isCurrent = node.id === run.currentNodeId;

      if (isCurrent) { nodeEl.classList.add('current'); }
      if (isCurrent || isNodeVisited(run, node)) { nodeEl.classList.add('visited'); }
      if (isAvailable && !isCurrent) {
        nodeEl.classList.add('available');
        nodeEl.addEventListener('click', () => onNodeClick(node.id));
      }
      colEl.appendChild(nodeEl);
    }
    mapGrid.appendChild(colEl);
  }

  // Draw SVG connection lines
  setTimeout(() => drawConnections(mapGrid, nodes, run), 50);
}

function isNodeVisited(run: RunState, node: MapNode): boolean {
  const currentNode = run.mapNodes.find(n => n.id === run.currentNodeId);
  if (!currentNode) return false;
  return node.x < currentNode.x;
}

function getNodeIcon(type: string): string {
  switch (type) { case 'combat': return '⚔️'; case 'elite': return '💀'; case 'shop': return '🏪'; case 'rest': return '🏕️'; case 'mystery': return '❓'; case 'boss': return '👑'; default: return '?'; }
}

function drawConnections(gridEl: HTMLElement, nodes: MapNode[], _run: RunState): void {
  const existingSvg = gridEl.parentElement?.querySelector('.map-svg');
  if (existingSvg) existingSvg.remove();

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.classList.add('map-svg');
  const rect = gridEl.getBoundingClientRect();
  svg.setAttribute('width', String(rect.width));
  svg.setAttribute('height', String(rect.height));
  svg.style.position = 'absolute';
  svg.style.top = '0';
  svg.style.left = '0';

  for (const node of nodes) {
    const fromEl = document.getElementById(node.id);
    if (!fromEl) continue;
    for (const targetId of node.connections) {
      const toEl = document.getElementById(targetId);
      if (!toEl) continue;

      const fromRect = fromEl.getBoundingClientRect();
      const toRect = toEl.getBoundingClientRect();
      const gridRect = gridEl.getBoundingClientRect();

      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', String(fromRect.left + fromRect.width/2 - gridRect.left));
      line.setAttribute('y1', String(fromRect.top + fromRect.height/2 - gridRect.top));
      line.setAttribute('x2', String(toRect.left + toRect.width/2 - gridRect.left));
      line.setAttribute('y2', String(toRect.top + toRect.height/2 - gridRect.top));
      svg.appendChild(line);
    }
  }
  gridEl.parentElement?.appendChild(svg);
}
