import type { MapNode, NodeType } from '../types';

export function generateActMap(act: 1 | 2 | 3, seed: number): MapNode[] {
  let s = seed + act * 1000;
  const rand = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

  const COLUMNS = 7;
  const ROWS = 3;
  const nodes: MapNode[] = [];
  let idCounter = 0;
  const nodeGrid: (MapNode | null)[][] = [];

  for (let col = 0; col < COLUMNS; col++) {
    nodeGrid[col] = [];
    const numNodes = col === 0 ? 1 : col === COLUMNS - 1 ? 1 : (rand() > 0.5 ? 3 : 2);
    for (let row = 0; row < ROWS; row++) {
      if (row >= numNodes) { nodeGrid[col][row] = null; continue; }
      const nodeType = getNodeType(col, COLUMNS, rand);
      const node: MapNode = { id: `node-${act}-${idCounter++}`, type: nodeType, act, x: col, y: row, connections: [] };
      nodes.push(node);
      nodeGrid[col][row] = node;
    }
  }

  for (let col = 0; col < COLUMNS - 1; col++) {
    const currentNodes = nodeGrid[col].filter(n => n !== null) as MapNode[];
    const nextNodes = nodeGrid[col + 1].filter(n => n !== null) as MapNode[];
    for (const curr of currentNodes) {
      const numConnections = Math.min(2, nextNodes.length);
      const shuffled = [...nextNodes].sort(() => rand() - 0.5);
      for (let i = 0; i < numConnections; i++) curr.connections.push(shuffled[i].id);
    }
  }
  return nodes;
}

function getNodeType(col: number, totalCols: number, rand: () => number): NodeType {
  if (col === 0) return 'combat';
  if (col === totalCols - 1) return 'boss';
  const roll = rand();
  if (roll < 0.45) return 'combat';
  if (roll < 0.60) return 'elite';
  if (roll < 0.75) return 'shop';
  if (roll < 0.90) return 'rest';
  return 'mystery';
}
