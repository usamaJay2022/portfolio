import { flood, neighbours, placeBugs } from './logic';
import { type Game, type Loop, readBest, saveBest, showCard, startLoop } from './shared';

const W = 9;
const H = 9;
const BUGS = 10;

export function mount(root: HTMLElement): Game {
  let loop: Loop | undefined;

  function intro() {
    const best = readBest('bugs');
    showCard(root, {
      title: 'Bugsweeper',
      lines: [
        `It is Friday, 4:55 PM. There are ${BUGS} bugs in the release. Clear every safe square to ship.`,
        'Numbers count the bugs next door. Flag suspects with a right-click, the F key or the Flag button.',
        ...(best === null ? [] : [`Best time: ${best}s`]),
      ],
      button: 'Start code review',
      onClick: play,
    });
  }

  function play() {
    let bugs: Set<number> | undefined;
    const opened = new Set<number>();
    const flags = new Set<number>();
    let time = 0;
    let flagging = false;
    let over = false;

    root.innerHTML = `
      <div class="game-bar"><span data-bugs></span><span data-time>0s</span>
        <button type="button" class="game-button is-small" data-flag aria-pressed="false">Flag</button></div>
      <div class="bug-grid" role="group" aria-label="Bugsweeper board, 9 by 9. Use the arrow keys to move.">
        ${Array.from({ length: W * H }, (_, i) => `<button type="button" data-cell="${i}" tabindex="${i ? -1 : 0}"></button>`).join('')}
      </div>
      <div class="bug-result" aria-live="polite"></div>`;
    const grid = root.querySelector<HTMLElement>('.bug-grid')!;
    const cells = [...grid.querySelectorAll<HTMLButtonElement>('button')];
    const flagButton = root.querySelector<HTMLButtonElement>('[data-flag]')!;
    const timeEl = root.querySelector('[data-time]')!;
    const result = root.querySelector<HTMLElement>('.bug-result')!;

    const draw = () => {
      root.querySelector('[data-bugs]')!.textContent = `Bugs ${BUGS - flags.size}`;
      cells.forEach((cell, i) => {
        const isOpen = opened.has(i);
        const isBug = over && bugs!.has(i);
        const count = isOpen ? neighbours(i, W, H).filter((n) => bugs!.has(n)).length : 0;
        cell.textContent = isBug ? '🐛' : flags.has(i) ? '🚩' : count ? String(count) : '';
        cell.className = `${isOpen ? 'is-open' : ''} ${isBug ? 'is-bug' : ''} n${count}`;
        const state = isBug ? 'bug' : isOpen ? (count ? `${count} nearby` : 'clear') : flags.has(i) ? 'flagged' : 'hidden';
        cell.setAttribute('aria-label', `Row ${Math.floor(i / W) + 1}, column ${(i % W) + 1}, ${state}`);
      });
    };

    const end = (won: boolean) => {
      over = true;
      loop?.stop();
      draw();
      const seconds = Math.max(1, Math.round(time));
      // The card goes under the board, so the player can see where the bugs were.
      showCard(result, {
        title: won ? `Shipped in ${seconds}s!` : 'You shipped a bug. On a Friday.',
        lines: [
          won
            ? `Best time: ${saveBest('bugs', seconds, true)}s. Zero rollbacks. Enjoy the weekend.`
            : 'The on-call engineer would like a word. The on-call engineer is you.',
        ],
        button: 'New release',
        onClick: play,
        contact: true,
      });
      result.scrollIntoView({ block: 'center' });
    };

    const flag = (i: number) => {
      if (over || loop?.paused || opened.has(i)) return;
      if (!flags.delete(i)) flags.add(i);
      draw();
    };

    const reveal = (i: number) => {
      if (over || loop?.paused || opened.has(i) || flags.has(i)) return;
      if (!bugs) {
        bugs = placeBugs(W, H, BUGS, i);
        loop = startLoop(root, (dt) => {
          time += dt;
          timeEl.textContent = `${Math.floor(time)}s`;
        });
      }
      if (bugs.has(i)) return end(false);
      for (const cell of flood(i, bugs, W, H)) {
        opened.add(cell);
        flags.delete(cell);
      }
      if (opened.size === W * H - BUGS) return end(true);
      draw();
    };

    const cellOf = (event: Event) => {
      const cell = (event.target as HTMLElement).closest<HTMLElement>('[data-cell]');
      return cell ? Number(cell.dataset.cell) : -1;
    };
    const setFlagging = (on: boolean) => {
      flagging = on;
      flagButton.setAttribute('aria-pressed', String(on));
    };

    flagButton.addEventListener('click', () => setFlagging(!flagging));
    grid.addEventListener('click', (event) => {
      const i = cellOf(event);
      if (i >= 0) (flagging ? flag : reveal)(i);
    });
    grid.addEventListener('contextmenu', (event) => {
      event.preventDefault();
      const i = cellOf(event);
      if (i >= 0) flag(i);
    });
    grid.addEventListener('focusin', (event) => {
      const i = cellOf(event);
      cells.forEach((cell, n) => (cell.tabIndex = n === i ? 0 : -1));
    });
    grid.addEventListener('keydown', (event) => {
      const i = cellOf(event);
      if (i < 0) return;
      const x = i % W;
      const y = Math.floor(i / W);
      const next: Record<string, number> = {
        ArrowLeft: x > 0 ? i - 1 : i,
        ArrowRight: x < W - 1 ? i + 1 : i,
        ArrowUp: y > 0 ? i - W : i,
        ArrowDown: y < H - 1 ? i + W : i,
      };
      if (event.key in next) {
        event.preventDefault();
        cells[next[event.key]].focus();
      } else if (event.key.toLowerCase() === 'f' && !event.ctrlKey && !event.metaKey) flag(i);
    });

    loop = undefined;
    draw();
    cells[0].focus({ preventScroll: true });
  }

  intro();
  return { pause: () => loop?.pause() };
}
