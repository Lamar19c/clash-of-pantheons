// Procedural audio using Web Audio API
let audioCtx: AudioContext | null = null;

function ctx(): AudioContext {
  if (!audioCtx) audioCtx = new AudioContext();
  return audioCtx;
}

export function playCardSound(): void {
  const c = ctx(); const o = c.createOscillator(); const g = c.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(600, c.currentTime);
  o.frequency.exponentialRampToValueAtTime(300, c.currentTime + 0.1);
  g.gain.setValueAtTime(0.1, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.15);
  o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.15);
}

export function playAttackSound(): void {
  const c = ctx(); const o = c.createOscillator(); const g = c.createGain();
  o.type = 'sawtooth'; o.frequency.setValueAtTime(200, c.currentTime);
  o.frequency.exponentialRampToValueAtTime(80, c.currentTime + 0.2);
  g.gain.setValueAtTime(0.08, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.25);
  o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.25);
}

export function playBlockSound(): void {
  const c = ctx(); const o = c.createOscillator(); const g = c.createGain();
  o.type = 'triangle'; o.frequency.setValueAtTime(400, c.currentTime);
  o.frequency.exponentialRampToValueAtTime(500, c.currentTime + 0.1);
  g.gain.setValueAtTime(0.06, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.12);
  o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.12);
}

export function playUnleashSound(): void {
  const c = ctx();
  for (let i = 0; i < 5; i++) {
    const o = c.createOscillator(); const g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(300 * (i + 1), c.currentTime + i * 0.05);
    o.frequency.exponentialRampToValueAtTime(600 * (i + 1), c.currentTime + i * 0.05 + 0.3);
    g.gain.setValueAtTime(0.06, c.currentTime + i * 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + i * 0.05 + 0.4);
    o.connect(g); g.connect(c.destination); o.start(c.currentTime + i * 0.05);
    o.stop(c.currentTime + i * 0.05 + 0.4);
  }
}

export function playVictorySound(): void {
  const c = ctx();
  [523, 659, 784, 1047].forEach((freq, i) => {
    const o = c.createOscillator(); const g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(freq, c.currentTime + i * 0.15);
    g.gain.setValueAtTime(0.08, c.currentTime + i * 0.15);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + i * 0.15 + 0.4);
    o.connect(g); g.connect(c.destination); o.start(c.currentTime + i * 0.15);
    o.stop(c.currentTime + i * 0.15 + 0.4);
  });
}

export function playDefeatSound(): void {
  const c = ctx(); const o = c.createOscillator(); const g = c.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(400, c.currentTime);
  o.frequency.exponentialRampToValueAtTime(100, c.currentTime + 0.8);
  g.gain.setValueAtTime(0.1, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 1);
  o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 1);
}

export function playClickSound(): void {
  const c = ctx(); const o = c.createOscillator(); const g = c.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(800, c.currentTime);
  g.gain.setValueAtTime(0.04, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.05);
  o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.05);
}
