// Visual effects: damage numbers, particles, screen shake
export function spawnFloatNumber(x: number, y: number, text: string, type: 'damage' | 'block-gain' | 'heal' | 'gold'): void {
  const el = document.createElement('div');
  el.className = `float-number ${type}`;
  el.textContent = text;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  document.body.appendChild(el);
  el.addEventListener('animationend', () => el.remove());
}

export function spawnParticles(x: number, y: number, count: number, color: string): void {
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'particle';
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const dist = 40 + Math.random() * 60;
    el.style.cssText = `
      left: ${x}px; top: ${y}px;
      width: 6px; height: 6px; background: ${color}; border-radius: 50%;
      --dx: ${Math.cos(angle) * dist}px; --dy: ${Math.sin(angle) * dist}px;
    `;
    document.body.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }
}

export function screenShake(): void {
  const root = document.getElementById('game-root');
  if (!root) return;
  root.classList.add('screen-shake');
  root.addEventListener('animationend', () => root.classList.remove('screen-shake'), { once: true });
}
