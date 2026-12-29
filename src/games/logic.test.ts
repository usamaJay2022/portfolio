import assert from 'node:assert/strict';
import { test } from 'node:test';
import { confidence, crawl, flood, makeRates, neighbours, newCrawl, placeBugs, roundScore } from './logic.ts';

test('A/B rates and confidence', () => {
  for (let i = 0; i < 500; i++) {
    const [a, b] = makeRates();
    const lift = Math.max(a, b) / Math.min(a, b);
    assert.ok(lift >= 1.149 && lift <= 1.601);
  }
  assert.equal(confidence(0, 0, 100), 0);
  assert.ok(confidence(50, 50, 1000) < 0.001);
  // 50/1000 vs 70/1000: z = 1.883, two-sided p = 0.0597
  assert.ok(Math.abs(confidence(50, 70, 1000) - 0.9403) < 0.001);
  assert.equal(roundScore(false, 100, 5000), 0);
  assert.equal(roundScore(true, 5000, 5000), 100);
  assert.equal(roundScore(true, 2500, 5000), 150);
});

test('Bugsweeper board', () => {
  assert.equal(neighbours(0, 9, 9).length, 3);
  assert.equal(neighbours(40, 9, 9).length, 8);
  for (let first = 0; first < 81; first++) {
    const bugs = placeBugs(9, 9, 10, first);
    assert.equal(bugs.size, 10);
    const open = flood(first, bugs, 9, 9);
    assert.ok(open.size >= 4);
    for (const cell of open) assert.ok(!bugs.has(cell));
  }
  assert.equal(flood(0, new Set(), 9, 9).size, 81);
});

test('Crawler movement', () => {
  const s = newCrawl(10, 10);
  s.page = 0;
  crawl(s, 'left'); // U-turn ignored
  assert.equal(s.dir, 'right');
  assert.equal(s.body.length, 3);

  s.body = [9, 8, 7]; // right edge wraps onto the page at 0
  crawl(s, 'right');
  assert.equal(s.body[0], 0);
  assert.equal(s.body.length, 4);
  assert.equal(s.eaten, 1);

  s.errors = [90];
  crawl(s, 'up');
  assert.equal(s.dead, '404');

  const loop = newCrawl(10, 10);
  loop.page = 99;
  loop.body = [55, 54, 64, 65, 66];
  crawl(loop, 'down');
  assert.equal(loop.dead, 'loop');

  const tail = newCrawl(10, 10); // moving into the cell the tail leaves is fine
  tail.page = 99;
  tail.body = [55, 54, 64, 65];
  crawl(tail, 'down');
  assert.equal(tail.dead, '');
});
