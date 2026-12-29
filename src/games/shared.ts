export interface Game {
  pause(): void;
}

export function readBest(id: string): number | null {
  try {
    const value = localStorage.getItem(`best:${id}`);
    return value === null ? null : Number(value);
  } catch {
    return null; // storage blocked: play on without best scores
  }
}

/** Saves a score if it beats the best one, and returns the best. */
export function saveBest(id: string, score: number, lowerWins = false): number {
  const old = readBest(id);
  if (old !== null && (lowerWins ? old <= score : old >= score)) return old;
  try {
    localStorage.setItem(`best:${id}`, String(score));
  } catch {}
  return score;
}

interface Card {
  title: string;
  lines: string[];
  button: string;
  onClick: () => void;
  contact?: boolean;
}

/** Fills the window with a start or result card. */
export function showCard(root: HTMLElement, { title, lines, button, onClick, contact }: Card): void {
  const card = document.createElement('div');
  card.className = 'game-card';
  const heading = document.createElement('h2');
  heading.textContent = title;
  heading.tabIndex = -1;
  card.append(heading);
  for (const line of lines) {
    const p = document.createElement('p');
    p.textContent = line;
    card.append(p);
  }
  const actions = document.createElement('div');
  actions.className = 'game-actions';
  const go = document.createElement('button');
  go.type = 'button';
  go.className = 'game-button';
  go.textContent = button;
  go.addEventListener('click', onClick);
  actions.append(go);
  if (contact) {
    const hire = document.createElement('button');
    hire.type = 'button';
    hire.className = 'game-button is-quiet';
    hire.dataset.open = 'contact';
    hire.textContent = "Let's grow something real";
    actions.append(hire);
  }
  card.append(actions);
  root.replaceChildren(card);
  heading.focus({ preventScroll: true });
}

/**
 * Frame loop. `pause` covers the game with a Resume button.
 * Long gaps, such as a hidden tab, count as at most 100ms.
 */
export function startLoop(root: HTMLElement, tick: (seconds: number) => void) {
  let frame = 0;
  let last = 0;
  let over = false;

  const run = (now: number) => {
    frame = requestAnimationFrame(run);
    const seconds = Math.min((now - last) / 1000, 0.1);
    last = now;
    tick(seconds);
  };
  const start = () => {
    last = performance.now();
    frame = requestAnimationFrame(run);
  };
  start();

  return {
    get paused() {
      return !frame;
    },
    stop() {
      over = true;
      cancelAnimationFrame(frame);
      frame = 0;
    },
    pause() {
      if (over || !frame) return;
      cancelAnimationFrame(frame);
      frame = 0;
      const cover = document.createElement('div');
      cover.className = 'game-paused';
      const resume = document.createElement('button');
      resume.type = 'button';
      resume.className = 'game-button';
      resume.textContent = 'Resume';
      resume.addEventListener('click', () => {
        cover.remove();
        root.querySelector<HTMLElement>('[data-focus]')?.focus({ preventScroll: true });
        start();
      });
      cover.append(resume);
      root.append(cover);
    },
  };
}

export type Loop = ReturnType<typeof startLoop>;
