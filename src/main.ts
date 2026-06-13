import './style.css';
import { GameController } from './controller';

const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = '<div id="game-root"></div>';

const game = new GameController('game-root');
game.start();
