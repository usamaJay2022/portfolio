import { type Dir, crawl, newCrawl } from './logic';
import { type Game, type Loop, readBest, saveBest, showCard, startLoop } from './shared';

const W = 20;
const H = 14;
const CELL = 24;

const keys: Record<string, Dir> = {
  ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  w: 'up', s: 'down', a: 'left', d: 'right',
};

export function mount(root: HTMLElement): Game {
  let loop: Loop | undefined;

  function intro() {
    const best = readBest('crawler');
    showCard(root, {
      title: 'Crawler',
      lines: [
        'You are a search bot with a big appetite. Eat pages to grow your index.',
        'Dodge the 404s and your own tail. The edges redirect to the other side.',
        'Steer with the arrow keys, WASD, a swipe or the buttons.',
        ...(best === null ? [] : [`Best: ${best} pages indexed`]),
      ],
      button: 'Start crawling',
      onClick: play,
    });
  }

  function play() {
    const state = newCrawl(W, H);
    const turns: Dir[] = [];
    let wait = 0;

    root.innerHTML = `
      <div class="game-bar"><span data-score>Indexed 0</span><span data-errors>404s 0</span></div>
      <canvas class="crawl-board" data-focus tabindex="0" width="${W * CELL}" height="${H * CELL}"
        role="img" aria-label="Crawler board. Steer with the arrow keys."></canvas>
      <div class="crawl-pad">
        <button type="button" data-dir="left" aria-label="Left">◀</button>
        <button type="button" data-dir="up" aria-label="Up">▲</button>
        <button type="button" data-dir="down" aria-label="Down">▼</button>
        <button type="button" data-dir="right" aria-label="Right">▶</button>
      </div>`;
    const canvas = root.querySelector('canvas')!;
    const ctx = canvas.getContext('2d')!;
    const scoreEl = root.querySelector('[data-score]')!;
    const errorsEl = root.querySelector('[data-errors]')!;

    const block = (cell: number, color: string, inset: number) => {
      ctx.fillStyle = color;
      ctx.fillRect((cell % W) * CELL + inset, Math.floor(cell / W) * CELL + inset, CELL - inset * 2, CELL - inset * 2);
    };
    const draw = () => {
      ctx.fillStyle = '#e7efc8';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (state.page >= 0) {
        block(state.page, '#3f4d30', 3);
        block(state.page, '#fffdf5', 5);
        ctx.fillStyle = '#7ea04a';
        const x = (state.page % W) * CELL;
        const y = Math.floor(state.page / W) * CELL;
        for (const line of [8, 12, 16]) ctx.fillRect(x + 7, y + line, 10, 2);
      }
      ctx.font = '700 11px "IBM Plex Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const cell of state.errors) {
        block(cell, '#a63d2f', 1);
        ctx.fillStyle = '#fff';
        ctx.fillText('404', ((cell % W) + 0.5) * CELL, (Math.floor(cell / W) + 0.55) * CELL);
      }
      state.body.forEach((cell, i) => block(cell, i ? '#5d7a32' : '#2d3b1f', i ? 2 : 1));
      const hx = (state.body[0] % W) * CELL;
      const hy = Math.floor(state.body[0] / W) * CELL;
      ctx.fillStyle = '#f0d77a';
      ctx.fillRect(hx + 6, hy + 7, 4, 4);
      ctx.fillRect(hx + 14, hy + 7, 4, 4);
      scoreEl.textContent = `Indexed ${state.eaten}`;
      errorsEl.textContent = `404s ${state.errors.length}`;
    };

    const turn = (dir: Dir) => {
      if (!loop?.paused && turns.length < 2 && dir !== (turns.at(-1) ?? state.dir)) turns.push(dir);
    };

    canvas.addEventListener('keydown', (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const dir = keys[event.key.length === 1 ? event.key.toLowerCase() : event.key];
      if (!dir) return;
      event.preventDefault();
      turn(dir);
    });
    let from: [number, number] | undefined;
    canvas.addEventListener('pointerdown', (event) => {
      from = [event.clientX, event.clientY];
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener('pointermove', (event) => {
      if (!from) return;
      const dx = event.clientX - from[0];
      const dy = event.clientY - from[1];
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
      from = [event.clientX, event.clientY];
      turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up');
    });
    for (const type of ['pointerup', 'pointercancel']) canvas.addEventListener(type, () => (from = undefined));
    root.querySelectorAll<HTMLElement>('[data-dir]').forEach((button) =>
      button.addEventListener('click', () => {
        turn(button.dataset.dir as Dir);
        canvas.focus({ preventScroll: true });
      }),
    );

    draw();
    canvas.focus({ preventScroll: true });
    loop = startLoop(root, (seconds) => {
      wait += seconds;
      const step = Math.max(0.075, 0.17 - state.eaten * 0.003);
      if (wait < step) return;
      wait = 0;
      crawl(state, turns.shift() ?? state.dir);
      draw();
      if (state.dead) finish();
    });

    const finish = () => {
      loop?.stop();
      const best = saveBest('crawler', state.eaten);
      showCard(root, {
        title: state.dead === '404' ? '404: Crawler not found' : 'Redirect loop detected',
        lines: [
          `You indexed ${state.eaten} ${state.eaten === 1 ? 'page' : 'pages'}. Best: ${best}.`,
          state.dead === '404'
            ? 'Somebody forgot to set up the redirects. It is always the redirects.'
            : 'You crawled into yourself. Very thorough, not very useful.',
        ],
        button: 'Crawl again',
        onClick: play,
        contact: true,
      });
    };
  }

  intro();
  return { pause: () => loop?.pause() };
}
