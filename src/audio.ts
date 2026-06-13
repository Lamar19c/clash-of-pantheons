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
  const now = c.currentTime;

  // Epic victory fanfare — layered chords
  const melody = [
    // Triumphant ascending arpeggio (C major)
    { freq: 523, start: 0, dur: 0.3 },      // C5
    { freq: 659, start: 0.12, dur: 0.3 },    // E5
    { freq: 784, start: 0.24, dur: 0.3 },    // G5
    { freq: 1047, start: 0.36, dur: 0.5 },   // C6 (held)
    { freq: 784, start: 0.8, dur: 0.25 },    // G5
    { freq: 1047, start: 0.95, dur: 0.25 },  // C6
    { freq: 1319, start: 1.1, dur: 0.6 },    // E6 (climax, held)
    { freq: 1047, start: 1.6, dur: 0.4 },    // C6
    { freq: 1568, start: 1.8, dur: 0.8 },    // G6 (final high note)
  ];

  // Bass harmony — low C major chord progression
  const bass = [
    { freq: 131, start: 0, dur: 1.0 },    // C3
    { freq: 165, start: 1.0, dur: 0.8 },  // E3
    { freq: 196, start: 1.8, dur: 0.8 },  // G3
  ];

  // Play melody with bright sine + triangle mix
  for (const note of melody) {
    // Main tone
    const o1 = c.createOscillator(); const g1 = c.createGain();
    o1.type = 'sine';
    o1.frequency.setValueAtTime(note.freq, now + note.start);
    g1.gain.setValueAtTime(0, now + note.start);
    g1.gain.linearRampToValueAtTime(0.1, now + note.start + 0.03);
    g1.gain.exponentialRampToValueAtTime(0.001, now + note.start + note.dur);
    o1.connect(g1); g1.connect(c.destination);
    o1.start(now + note.start); o1.stop(now + note.start + note.dur + 0.1);

    // Harmonic overtone
    const o2 = c.createOscillator(); const g2 = c.createGain();
    o2.type = 'triangle';
    o2.frequency.setValueAtTime(note.freq * 1.5, now + note.start);
    g2.gain.setValueAtTime(0, now + note.start);
    g2.gain.linearRampToValueAtTime(0.04, now + note.start + 0.02);
    g2.gain.exponentialRampToValueAtTime(0.001, now + note.start + note.dur);
    o2.connect(g2); g2.connect(c.destination);
    o2.start(now + note.start); o2.stop(now + note.start + note.dur + 0.1);
  }

  // Play bass line
  for (const note of bass) {
    const o = c.createOscillator(); const g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(note.freq, now + note.start);
    g.gain.setValueAtTime(0, now + note.start);
    g.gain.linearRampToValueAtTime(0.06, now + note.start + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, now + note.start + note.dur);
    o.connect(g); g.connect(c.destination);
    o.start(now + note.start); o.stop(now + note.start + note.dur + 0.1);
  }

  // Shimmer effect — high frequency sparkles
  for (let i = 0; i < 8; i++) {
    const o = c.createOscillator(); const g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(2000 + Math.random() * 2000, now + i * 0.3);
    g.gain.setValueAtTime(0, now + i * 0.3);
    g.gain.linearRampToValueAtTime(0.02, now + i * 0.3 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.3 + 0.15);
    o.connect(g); g.connect(c.destination);
    o.start(now + i * 0.3); o.stop(now + i * 0.3 + 0.2);
  }
}

export function playVictoryFanfare(): void {
  playVictorySound();
  // Also trigger screen particles externally — this is just the audio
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
