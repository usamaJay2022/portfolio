// Pure game rules, no DOM. Check with: node --test src/games/logic.test.ts

export type Rand = () => number;

export function shuffle<T>(items: readonly T[], rand: Rand = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/* ---------- Call the Winner ---------- */

/** Hidden conversion rates: 4-8% base, with the winner 15-60% better. */
export function makeRates(rand: Rand = Math.random): [number, number] {
  const base = 0.04 + rand() * 0.04;
  const better = base * (1.15 + rand() * 0.45);
  return rand() < 0.5 ? [base, better] : [better, base];
}

/** Two-sided confidence (0-1) that two equal-traffic variants differ. Pooled z-test. */
export function confidence(convA: number, convB: number, visitorsEach: number): number {
  if (!visitorsEach) return 0;
  const pooled = (convA + convB) / (2 * visitorsEach);
  const se = Math.sqrt((2 * pooled * (1 - pooled)) / visitorsEach);
  if (!se) return 0;
  const z = Math.abs(convA - convB) / visitorsEach / se;
  // Abramowitz-Stegun 26.2.17 normal tail
  const t = 1 / (1 + 0.2316419 * z);
  const tail =
    (Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI)) *
    t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return Math.min(1, Math.max(0, 1 - 2 * tail));
}

/** 100 for the right call, plus up to 100 for traffic left unspent. */
export function roundScore(correct: boolean, visitorsEach: number, budget: number): number {
  return correct ? 100 + Math.round(100 * (1 - visitorsEach / budget)) : 0;
}

/* ---------- Bugsweeper ---------- */

export function neighbours(i: number, w: number, h: number): number[] {
  const x = i % w;
  const y = Math.floor(i / w);
  const out: number[] = [];
  for (let dy = -1; dy <= 1; dy++)
    for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx;
      const ny = y + dy;
      if ((dx || dy) && nx >= 0 && ny >= 0 && nx < w && ny < h) out.push(ny * w + nx);
    }
  return out;
}

/** Places bugs anywhere except the first cell opened and its neighbours. */
export function placeBugs(w: number, h: number, count: number, first: number, rand: Rand = Math.random): Set<number> {
  const safe = new Set([first, ...neighbours(first, w, h)]);
  const cells = Array.from({ length: w * h }, (_, i) => i).filter((i) => !safe.has(i));
  return new Set(shuffle(cells, rand).slice(0, count));
}

/** Cells revealed by opening `start` (which must not be a bug), flooding through zeros. */
export function flood(start: number, bugs: Set<number>, w: number, h: number): Set<number> {
  const seen = new Set([start]);
  const queue = [start];
  while (queue.length) {
    const near = neighbours(queue.pop()!, w, h);
    if (near.some((n) => bugs.has(n))) continue;
    for (const n of near)
      if (!seen.has(n)) {
        seen.add(n);
        queue.push(n);
      }
  }
  return seen;
}

/* ---------- Crawler ---------- */

export type Dir = 'up' | 'down' | 'left' | 'right';
export const vectors: Record<Dir, [number, number]> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

export interface Crawl {
  w: number;
  h: number;
  body: number[]; // head first
  dir: Dir;
  page: number;
  errors: number[];
  eaten: number;
  dead: '' | '404' | 'loop';
}

function freeCell(s: Crawl, rand: Rand, avoid: number[] = []): number {
  const taken = new Set([...s.body, ...s.errors, s.page, ...avoid]);
  const free = Array.from({ length: s.w * s.h }, (_, i) => i).filter((i) => !taken.has(i));
  return free.length ? free[Math.floor(rand() * free.length)] : -1;
}

export function newCrawl(w: number, h: number, rand: Rand = Math.random): Crawl {
  const mid = Math.floor(h / 2) * w + Math.floor(w / 2);
  const s: Crawl = { w, h, body: [mid, mid - 1, mid - 2], dir: 'right', page: -1, errors: [], eaten: 0, dead: '' };
  s.page = freeCell(s, rand);
  return s;
}

/** Moves one cell. Edges wrap around. Every third page leaves a 404 behind. */
export function crawl(s: Crawl, turn: Dir, rand: Rand = Math.random): void {
  if (s.dead) return;
  const [dx, dy] = vectors[turn];
  const [cx, cy] = vectors[s.dir];
  if (dx + cx || dy + cy) s.dir = turn; // ignore U-turns
  const [mx, my] = vectors[s.dir];
  const x = ((s.body[0] % s.w) + mx + s.w) % s.w;
  const y = (Math.floor(s.body[0] / s.w) + my + s.h) % s.h;
  const head = y * s.w + x;
  const eats = head === s.page;
  if (s.errors.includes(head)) s.dead = '404';
  else if ((eats ? s.body : s.body.slice(0, -1)).includes(head)) s.dead = 'loop';
  if (s.dead) return;
  s.body.unshift(head);
  if (!eats) {
    s.body.pop();
    return;
  }
  s.eaten++;
  s.page = freeCell(s, rand);
  if (s.eaten % 3 === 0) {
    // Never drop a 404 within three cells straight ahead of the crawler.
    const ahead = [1, 2, 3].map((n) => ((y + my * n + s.h * n) % s.h) * s.w + ((x + mx * n + s.w * n) % s.w));
    const cell = freeCell(s, rand, ahead);
    if (cell >= 0) s.errors.push(cell);
  }
}
