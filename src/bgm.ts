// BGM Engine — Procedural layered music using Web Audio API

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let currentNodes: { stop: () => void }[] = [];
let currentTrack: string = '';
let isMuted = false;

function ctx(): AudioContext {
  if (!audioCtx) audioCtx = new AudioContext();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function getMaster(): GainNode {
  const c = ctx();
  if (!masterGain) {
    masterGain = c.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(c.destination);
  }
  return masterGain;
}

function note(freq: number, start: number, dur: number, vol: number, type: OscillatorType = 'sine', pan = 0): void {
  const c = ctx();
  const osc = c.createOscillator();
  const gain = c.createGain();
  const panner = pan !== 0 ? c.createStereoPanner() : null;

  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(vol, start + 0.02);
  gain.gain.setValueAtTime(vol, start + dur * 0.8);
  gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

  if (panner) {
    panner.pan.value = pan;
    osc.connect(panner); panner.connect(gain);
  } else {
    osc.connect(gain);
  }
  gain.connect(getMaster());

  const stop = () => { try { osc.stop(); } catch(e) {} };
  currentNodes.push({ stop });
  osc.start(start); osc.stop(start + dur + 0.05);
}

// Frequencies for musical notes
const C2 = 65; const D2 = 73; const E2 = 82; const F2 = 87; const G2 = 98; const A2 = 110; const B2 = 123;
const C3 = 131; const D3 = 147; const Eb3 = 156; const E3 = 165; const F3 = 175; const G3 = 196; const Ab3 = 208; const A3 = 220; const Bb3 = 233; const B3 = 247;
const C4 = 262; const D4 = 294; const Eb4 = 311; const E4 = 330; const F4 = 349; const G4 = 392; const Ab4 = 415; const A4 = 440; const Bb4 = 466; const B4f = 494;
const C5 = 523; const D5 = 587; const Eb5 = 622; const E5 = 659; const F5 = 698; const G5 = 784; const Ab5 = 831; const A5 = 880; const Bb5 = 932; const B5f = 988;
const C6 = 1047; const D6 = 1175; const E6 = 1319;

type Chord = number[];

function playChord(notes: Chord, start: number, dur: number, vol: number, wave: OscillatorType = 'triangle'): void {
  for (let i = 0; i < notes.length; i++) {
    note(notes[i], start, dur, vol / notes.length, wave, (i - 1) * 0.3);
  }
}

function playBass(notes: number[], rhythm: number[], start: number, vol: number): void {
  for (let i = 0; i < rhythm.length; i++) {
    const n = notes[i % notes.length];
    note(n / 2, start + rhythm[i], 0.35, vol, 'triangle', 0);
  }
}

function playMelody(notes: { freq: number; time: number; dur: number }[], start: number, vol: number): void {
  for (const n of notes) {
    note(n.freq, start + n.time, n.dur, vol, 'sine', 0.2);
    // Soft harmonic overtone
    note(n.freq * 2, start + n.time, n.dur * 0.5, vol * 0.3, 'sine', -0.2);
  }
}

function playPercussion(rhythm: number[], start: number, vol: number): void {
  const c = ctx();
  for (const t of rhythm) {
    // Kick-like pulse
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(120, start + t);
    osc.frequency.exponentialRampToValueAtTime(40, start + t + 0.1);
    gain.gain.setValueAtTime(vol, start + t);
    gain.gain.exponentialRampToValueAtTime(0.001, start + t + 0.15);
    osc.connect(gain); gain.connect(getMaster());
    const stop = () => { try { osc.stop(); } catch(e) {} };
    currentNodes.push({ stop });
    osc.start(start + t); osc.stop(start + t + 0.2);

    // Hi-hat-like noise
    const osc2 = c.createOscillator();
    const gain2 = c.createGain();
    osc2.type = 'square';
    osc2.frequency.value = 3000;
    gain2.gain.setValueAtTime(vol * 0.3, start + t + 0.08);
    gain2.gain.exponentialRampToValueAtTime(0.001, start + t + 0.12);
    osc2.connect(gain2); gain2.connect(getMaster());
    const stop2 = () => { try { osc2.stop(); } catch(e) {} };
    currentNodes.push({ stop: stop2 });
    osc2.start(start + t + 0.08); osc2.stop(start + t + 0.15);
  }
}

function playArpeggio(chord: Chord, start: number, count: number, spacing: number, vol: number): void {
  for (let i = 0; i < count; i++) {
    const n = chord[i % chord.length];
    note(n * 2, start + i * spacing, spacing * 0.8, vol, 'sine', (i % 2) * 0.4 - 0.2);
  }
}

function stopAll(): void {
  for (const n of currentNodes) n.stop();
  currentNodes = [];
}

// ═══════════════════════════════ TRACKS ═══════════════════════════════

function titleTheme(): void {
  const c = ctx();
  const bar = 2.0; // seconds per chord
  const chords: Chord[] = [
    [C4, Eb4, G4, C5],     // Cm
    [C4, Eb4, Ab4, C5],    // Ab
    [Eb4, G4, Bb4],         // Eb
    [D4, F4, Bb4],          // Bb
  ];
  const bassRoots = [C3, Ab3, Eb3, Bb3];
  const loopLen = chords.length * bar;

  function loop(start: number): void {
    // Chords
    for (let i = 0; i < chords.length; i++) {
      playChord(chords[i], start + i * bar, bar * 0.9, 0.06, 'triangle');
    }
    // Bass
    for (let i = 0; i < 8; i++) {
      note(bassRoots[i % 4] / 2, start + i * bar / 2, bar / 2 * 0.8, 0.05, 'triangle');
    }
    // Melody
    const melody = [
      { freq: G4, time: 0, dur: 1.5 }, { freq: C5, time: 1.5, dur: 2 },
      { freq: Eb5, time: 3.5, dur: 0.8 }, { freq: D5, time: 4.3, dur: 0.8 },
      { freq: C5, time: 5.1, dur: 2 }, { freq: Bb4, time: 7, dur: 1 },
    ];
    playMelody(melody, start, 0.05);
    // Percussion
    const perc = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5];
    playPercussion(perc, start, 0.04);

    // Schedule next loop
    const id = setTimeout(() => { if (currentTrack === 'title') loop(c.currentTime); }, (loopLen - 0.1) * 1000);
    currentNodes.push({ stop: () => clearTimeout(id) });
  }
  loop(c.currentTime);
}

function mapTheme(): void {
  const c = ctx();
  const bar = 3.0;
  const chords: Chord[] = [
    [A3, C4, E4],    // Am
    [F3, A3, C4],    // F
    [C4, E4, G4],    // C
    [G3, B3, D4],    // G
  ];
  const loopLen = chords.length * bar;

  function loop(start: number): void {
    for (let i = 0; i < chords.length; i++) {
      playChord(chords[i], start + i * bar, bar * 0.9, 0.04, 'sine');
    }
    // Arpeggio
    for (let i = 0; i < 8; i++) {
      const chord = chords[i % 4];
      playArpeggio(chord, start + i * bar / 2, 3, 0.3, 0.03);
    }
    // Soft bass
    const bassNotes = [A2, F2, C3, G2];
    for (let i = 0; i < 4; i++) {
      note(bassNotes[i], start + i * bar, bar * 0.8, 0.04, 'triangle');
    }
    // Ambient melody
    const melody = [
      { freq: E4, time: 0, dur: 2 }, { freq: C5, time: 2.5, dur: 2 },
      { freq: A4, time: 5, dur: 1.5 }, { freq: G4, time: 7, dur: 2 },
      { freq: E4, time: 9.5, dur: 2.5 },
    ];
    playMelody(melody, start, 0.03);

    const id = setTimeout(() => { if (currentTrack === 'map') loop(c.currentTime); }, (loopLen - 0.1) * 1000);
    currentNodes.push({ stop: () => clearTimeout(id) });
  }
  loop(c.currentTime);
}

function combatTheme(): void {
  const c = ctx();
  const bar = 1.5;
  const chords: Chord[] = [
    [E3, G3, B3],     // Em
    [C4, E4, G4],     // C
    [D4, F4, A4],     // Dm
    [B3, D4, F4],     // Bdim
  ];
  const loopLen = chords.length * bar;

  function loop(start: number): void {
    for (let i = 0; i < chords.length; i++) {
      playChord(chords[i], start + i * bar, bar * 0.8, 0.08, 'sawtooth');
    }
    // Driving bass
    const bassNotes = [E2, C3, D3, B2];
    for (let i = 0; i < 8; i++) {
      note(bassNotes[i % 4], start + i * bar / 2, bar / 2 * 0.6, 0.06, 'sawtooth');
    }
    // Intense percussion
    const perc = [];
    for (let i = 0; i < bar * 4; i += 0.25) perc.push(i);
    playPercussion(perc, start, 0.06);
    // Melody fragments
    const melody = [
      { freq: E5, time: 0, dur: 0.4 }, { freq: G5, time: 0.5, dur: 0.3 },
      { freq: B5f, time: 1, dur: 0.5 }, { freq: A5, time: 1.8, dur: 0.4 },
      { freq: E5, time: 2.5, dur: 0.3 }, { freq: D5, time: 3, dur: 0.5 },
      { freq: E5, time: 3.8, dur: 0.4 }, { freq: G5, time: 4.3, dur: 0.6 },
    ];
    playMelody(melody, start, 0.04);

    const id = setTimeout(() => { if (currentTrack === 'combat') loop(c.currentTime); }, (loopLen - 0.1) * 1000);
    currentNodes.push({ stop: () => clearTimeout(id) });
  }
  loop(c.currentTime);
}

function bossTheme(): void {
  const c = ctx();
  const bar = 2.5;
  const chords: Chord[] = [
    [C3, Eb3, G3, C4],    // Cm
    [G2, B2, D3, G3],     // G
    [C3, Eb3, G3, Bb3],   // Cm7
    [F3, Ab3, C4, Eb4],   // Fm
    [G2, B2, D3, F3],     // G7
  ];
  const loopLen = chords.length * bar;

  function loop(start: number): void {
    for (let i = 0; i < chords.length; i++) {
      playChord(chords[i], start + i * bar, bar * 0.9, 0.09, 'sawtooth');
    }
    // Heavy bass
    for (let i = 0; i < 10; i++) {
      note(C3, start + i * bar / 2, bar / 2 * 0.7, 0.07, 'sawtooth');
    }
    // Dramatic percussion
    const perc = [];
    for (let i = 0; i < bar * 5; i += 0.5) perc.push(i);
    perc.push(0, 2.5, 5, 7.5, 10); // Heavy hits
    playPercussion(perc, start, 0.08);
    // Ominous melody
    const melody = [
      { freq: C4, time: 0, dur: 1 }, { freq: Eb4, time: 1.2, dur: 1 },
      { freq: G4, time: 2.5, dur: 1.5 }, { freq: F4, time: 4.5, dur: 1 },
      { freq: Eb4, time: 6, dur: 1 }, { freq: D4, time: 7.5, dur: 1.5 },
      { freq: C4, time: 9, dur: 2 },
    ];
    playMelody(melody, start, 0.05);

    const id = setTimeout(() => { if (currentTrack === 'boss') loop(c.currentTime); }, (loopLen - 0.1) * 1000);
    currentNodes.push({ stop: () => clearTimeout(id) });
  }
  loop(c.currentTime);
}

// ═══════════════════════════════ PUBLIC API ═══════════════════════════════

export type BGMTrack = 'title' | 'map' | 'combat' | 'boss' | 'victory' | 'none';

let transitionTimer: ReturnType<typeof setTimeout> | null = null;
let targetVolume = 0.12;

export function playBGM(track: BGMTrack): void {
  if (track === currentTrack) return;

  // Cancel any in-progress transition
  if (transitionTimer) { clearTimeout(transitionTimer); transitionTimer = null; }

  const c = ctx();
  const master = getMaster();
  const prevTrack = currentTrack;
  currentTrack = track;

  const fadeOutDur = 0.7;
  const pauseDur = 0.3;
  const fadeInDur = 0.8;
  const now = c.currentTime;

  // Fade out
  master.gain.cancelScheduledValues(now);
  master.gain.setValueAtTime(master.gain.value, now);
  master.gain.linearRampToValueAtTime(0.001, now + fadeOutDur);

  // After fadeout + pause, switch and fade in
  const switchTime = (fadeOutDur + pauseDur) * 1000;
  transitionTimer = setTimeout(() => {
    stopAll();

    if (track === 'none') {
      currentTrack = 'none';
      return;
    }

    if (audioCtx?.state === 'suspended') audioCtx.resume();

    switch (track) {
      case 'title': titleTheme(); break;
      case 'map': mapTheme(); break;
      case 'combat': combatTheme(); break;
      case 'boss': bossTheme(); break;
      case 'victory': break;
    }

    // Fade in
    const now2 = c.currentTime;
    master.gain.cancelScheduledValues(now2);
    master.gain.setValueAtTime(0.001, now2);
    master.gain.linearRampToValueAtTime(targetVolume, now2 + fadeInDur);
  }, switchTime);
}

export function stopBGM(): void {
  if (transitionTimer) { clearTimeout(transitionTimer); transitionTimer = null; }
  const master = getMaster();
  const now = ctx().currentTime;
  master.gain.cancelScheduledValues(now);
  master.gain.setValueAtTime(master.gain.value, now);
  master.gain.linearRampToValueAtTime(0.001, now + 0.6);
  setTimeout(() => { stopAll(); currentTrack = 'none'; }, 700);
}

export function setBGMVolume(vol: number): void {
  targetVolume = vol;
  if (masterGain) {
    const now = ctx().currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(masterGain.gain.value, now);
    masterGain.gain.linearRampToValueAtTime(vol, now + 0.3);
  }
}

export function toggleMute(): boolean {
  if (!masterGain) return false;
  isMuted = !isMuted;
  const now = ctx().currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setValueAtTime(masterGain.gain.value, now);
  masterGain.gain.linearRampToValueAtTime(isMuted ? 0 : targetVolume, now + 0.4);
  return isMuted;
}
