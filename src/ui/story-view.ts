import type { StoryBeat } from '../data/story';

export function showStoryPanel(beat: StoryBeat, onClose: () => void): void {
  // Remove existing
  const existing = document.querySelector('.story-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.className = 'story-overlay';
  overlay.innerHTML = `
    <div class="story-panel">
      <div class="story-border-top"></div>
      <h2 class="story-title">${beat.title}</h2>
      <div class="story-divider"></div>
      <div class="story-text">${beat.text.replace(/\n/g, '<br>')}</div>
      <button class="btn story-btn">继续 ▶</button>
      <div class="story-border-bottom"></div>
    </div>
  `;

  document.body.appendChild(overlay);

  // Animate in
  requestAnimationFrame(() => {
    overlay.classList.add('visible');
    const panel = overlay.querySelector('.story-panel')!;
    panel.classList.add('visible');
  });

  const close = () => {
    overlay.classList.remove('visible');
    overlay.querySelector('.story-panel')!.classList.remove('visible');
    setTimeout(() => overlay.remove(), 500);
    onClose();
  };

  overlay.querySelector('.story-btn')!.addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  // Also close on Enter/Space
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') { close(); document.removeEventListener('keydown', onKey); }
  };
  document.addEventListener('keydown', onKey);
}
