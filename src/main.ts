import './style.css';
import { GameController } from './controller';

const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = '<div id="game-root"></div>';

// Splash screen
const splash = document.createElement('div');
splash.className = 'splash-screen';
splash.innerHTML = `
  <div class="splash-content">
    <div class="splash-glow"></div>
    <h1 class="splash-title">众神之争</h1>
    <p class="splash-subtitle">Clash of Pantheons</p>
    <div class="splash-divider"></div>
    <p class="splash-hint">点击任意位置开始</p>
    <p class="splash-version">v1.0 · 11 Heroes · 33 Gods · 10 Acts</p>
  </div>
`;
document.body.appendChild(splash);

// Animate in
requestAnimationFrame(() => {
  splash.classList.add('visible');
});

const startGame = () => {
  splash.classList.add('fade-out');
  splash.addEventListener('transitionend', () => {
    splash.remove();
  }, { once: true });
  // Fallback removal
  setTimeout(() => { if (splash.parentNode) splash.remove(); }, 800);

  document.removeEventListener('click', startGame);
  document.removeEventListener('keydown', onKey);

  const game = new GameController('game-root');
  game.start();
};

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ' ') startGame();
};

document.addEventListener('click', startGame);
document.addEventListener('keydown', onKey);
