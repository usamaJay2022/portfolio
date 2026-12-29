import { confidence, makeRates, roundScore, shuffle } from './logic';
import { type Game, type Loop, readBest, saveBest, showCard, startLoop } from './shared';

const ROUNDS = 5;
const BUDGET = 5000; // visitors per page
const SPEED = 260; // visitors per page per second

const tests: [string, string, string][] = [
  ['Which button?', 'Start free trial', 'Yes, take my email'],
  ['Which headline?', 'Work smarter', 'Leave work at 5'],
  ['Which hero image?', 'People pointing at a laptop', 'A very good dog'],
  ['Which price?', '$99', '$98.99999'],
  ['Which form?', 'Two fields', 'Eleven fields and a fax number'],
  ['Which button color?', 'Green', "The CEO's favorite green"],
  ['Which social proof?', 'Loved by teams', 'My mum uses it daily'],
  ['Which urgency?', 'Offer ends soon', 'Offer ended, but we like you'],
];

export function mount(root: HTMLElement): Game {
  let loop: Loop | undefined;

  function intro() {
    const best = readBest('ab-test');
    showCard(root, {
      title: 'Call the Winner',
      lines: [
        'Two pages, one hidden winner. Watch the simulated visitors roll in, then ship the page you believe in.',
        'Call it early to save traffic. Call it too early and you ship the loser.',
        ...(best === null ? [] : [`Best score: ${best} of ${ROUNDS * 200}`]),
      ],
      button: 'Start the test',
      onClick: play,
    });
  }

  function play() {
    const deck = shuffle(tests).slice(0, ROUNDS);
    let score = 0;
    let wins = 0;

    const round = (index: number) => {
      const [question, ...names] = deck[index];
      const rates = makeRates();
      const conversions = [0, 0];
      const recent: boolean[][] = [[], []];
      let visitors = 0;
      let owed = 0;
      let sinceDraw = 0;

      root.innerHTML = `
        <div class="game-bar"><span>Test ${index + 1} of ${ROUNDS}</span><span>Score ${score}</span></div>
        <h3 class="game-question">${question}</h3>
        <div class="ab-pages">
          ${names
            .map(
              (name, i) => `
            <div class="ab-page">
              <strong>${'AB'[i]}: ${name}</strong>
              <div class="ab-dots" aria-hidden="true">${'<i></i>'.repeat(40)}</div>
              <p class="ab-rate" data-rate>0.0%</p>
              <p class="ab-count" data-count>0 conversions</p>
              <button type="button" class="game-button" data-ship="${i}">Ship ${'AB'[i]}</button>
            </div>`,
            )
            .join('')}
        </div>
        <label class="ab-budget"><span data-left></span><progress max="${BUDGET}" value="${BUDGET}"></progress></label>`;

      const dots = [...root.querySelectorAll('.ab-dots')].map((el) => [...el.children]);
      const rateEls = root.querySelectorAll('[data-rate]');
      const countEls = root.querySelectorAll('[data-count]');
      const left = root.querySelector('[data-left]')!;
      const progress = root.querySelector('progress')!;

      const draw = () => {
        for (const i of [0, 1]) {
          rateEls[i].textContent = `${visitors ? ((conversions[i] / visitors) * 100).toFixed(1) : '0.0'}%`;
          countEls[i].textContent = `${conversions[i]} conversions`;
          dots[i].forEach((dot, n) => dot.classList.toggle('is-converted', Boolean(recent[i][n])));
        }
        left.textContent =
          visitors < BUDGET ? `${(BUDGET - visitors).toLocaleString()} visitors left per page` : 'Out of traffic. Make the call!';
        progress.value = BUDGET - visitors;
      };
      draw();

      loop = startLoop(root, (seconds) => {
        owed += seconds * SPEED;
        while (owed >= 1 && visitors < BUDGET) {
          owed--;
          visitors++;
          for (const i of [0, 1]) {
            const converted = Math.random() < rates[i];
            if (converted) conversions[i]++;
            recent[i].unshift(converted);
            recent[i].length = Math.min(recent[i].length, 40);
          }
        }
        sinceDraw += seconds;
        if (sinceDraw > 0.12 || visitors >= BUDGET) {
          sinceDraw = 0;
          draw();
        }
        if (visitors >= BUDGET) loop?.stop();
      });

      root.querySelectorAll<HTMLButtonElement>('[data-ship]').forEach((button) =>
        button.addEventListener('click', () => {
          if (!visitors) return;
          loop?.stop();
          const pick = Number(button.dataset.ship);
          const correct = rates[pick] > rates[1 - pick];
          const points = roundScore(correct, visitors, BUDGET);
          const sure = Math.min(99, Math.round(confidence(conversions[0], conversions[1], visitors) * 100));
          score += points;
          if (correct) wins++;
          const last = index + 1 === ROUNDS;
          showCard(root, {
            title: correct ? `Right call! +${points}` : 'You shipped the loser.',
            lines: [
              `True rates: A ${(rates[0] * 100).toFixed(1)}%, B ${(rates[1] * 100).toFixed(1)}%.`,
              `You called it after ${visitors.toLocaleString()} visitors per page, at ${sure}% confidence.`,
              correct
                ? sure < 80
                  ? 'Right answer, brave timing. A coin would like a word.'
                  : 'The data agreed and so did you. Meeting cancelled.'
                : sure < 80
                  ? 'The early numbers were just noise. It happens to every team with a dashboard.'
                  : 'Even good evidence loses sometimes. That is why we keep testing.',
            ],
            button: last ? 'See the results' : 'Next test',
            onClick: () => (last ? finish() : round(index + 1)),
          });
        }),
      );
    };

    const finish = () => {
      const best = saveBest('ab-test', score);
      showCard(root, {
        title: `${score} of ${ROUNDS * 200}`,
        lines: [
          `You called ${wins} of ${ROUNDS} winners. Best score: ${best}.`,
          wins === ROUNDS
            ? 'Flawless. Please step away from my job.'
            : wins >= 3
              ? 'Solid instincts, and you waited for the numbers. Mostly.'
              : 'Bold decisions, questionable data. You may be ready for upper management.',
        ],
        button: 'Run it again',
        onClick: play,
        contact: true,
      });
    };

    round(0);
  }

  intro();
  return { pause: () => loop?.pause() };
}
