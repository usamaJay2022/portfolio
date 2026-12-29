import { type Game, type Loop, readBest, saveBest, showCard, startLoop } from './shared';

const SECONDS = 60;
const START_RATE = 5;
const DRAIN = 0.03; // points of conversion rate lost per open popup per second

const popups: [string, string][] = [
  ['cookies.exe', 'We value your privacy. Accept all 847 partners?'],
  ['newsletter.exe', 'Wait! Get 3% off your 9th order.'],
  ['chat.exe', 'Hi, I am Brad, a real human bot.'],
  ['notify.exe', 'Allow notifications? Forever?'],
  ['exit-intent.exe', 'Leaving so soon? You just got here.'],
  ['survey.exe', 'Quick survey! Only 46 questions.'],
  ['app.exe', 'This page is better in our app.'],
  ['spin.exe', 'Spin the wheel! It always lands on 5%.'],
];

export function mount(root: HTMLElement): Game {
  let loop: Loop | undefined;

  function intro() {
    const best = readBest('popups');
    showCard(root, {
      title: 'Popup Panic',
      lines: [
        `Popups are eating your conversion rate. Close them and survive ${SECONDS} seconds.`,
        'Leave checkout.exe alone. That one is a customer trying to pay.',
        ...(best === null ? [] : [`Best score: ${best}`]),
      ],
      button: 'Open the page',
      onClick: play,
    });
  }

  function play() {
    let time = 0;
    let rate = START_RATE;
    let closed = 0;
    let sales = 0;
    let nextPopup = 0;
    let nextCheckout = 6;
    let open = 0;
    let checkouts: { el: HTMLElement; until: number }[] = [];

    root.innerHTML = `
      <div class="game-bar"><span data-time></span><span data-rate></span><span data-closed></span></div>
      <progress class="popup-health" max="${START_RATE}" aria-label="Conversion rate"></progress>
      <div class="popup-arena"><p class="popup-page">Your lovely landing page</p></div>`;
    const arena = root.querySelector<HTMLElement>('.popup-arena')!;
    const timeEl = root.querySelector('[data-time]')!;
    const rateEl = root.querySelector('[data-rate]')!;
    const closedEl = root.querySelector('[data-closed]')!;
    const health = root.querySelector('progress')!;

    const spawn = (title: string, text: string, checkout: boolean) => {
      const el = document.createElement('div');
      el.className = `popup${checkout ? ' is-checkout' : ''}`;
      el.innerHTML = `<div class="popup-title"><span>${title}</span><button type="button" aria-label="Close ${title}">x</button></div><p>${text}</p>`;
      arena.append(el);
      el.style.left = `${Math.random() * Math.max(0, arena.clientWidth - el.offsetWidth)}px`;
      el.style.top = `${Math.random() * Math.max(0, arena.clientHeight - el.offsetHeight)}px`;
      el.querySelector('button')!.addEventListener('click', () => {
        if (loop?.paused) return;
        el.remove();
        if (checkout) {
          checkouts = checkouts.filter((c) => c.el !== el);
          rate -= 1;
        } else {
          open--;
          closed++;
        }
      });
      if (checkout) checkouts.push({ el, until: time + 4 });
      else open++;
    };

    loop = startLoop(root, (seconds) => {
      time += seconds;
      if (time >= nextPopup) {
        const [title, text] = popups[Math.floor(Math.random() * popups.length)];
        spawn(title, text, false);
        nextPopup = time + 1.2 - 0.65 * (time / SECONDS);
      }
      if (time >= nextCheckout) {
        spawn('checkout.exe', 'Processing payment. Please do not close.', true);
        nextCheckout = time + 7 + Math.random() * 4;
      }
      checkouts = checkouts.filter((c) => {
        if (time < c.until) return true;
        c.el.remove();
        sales++;
        rate = Math.min(START_RATE, rate + 0.5);
        return false;
      });
      rate -= open * DRAIN * seconds;

      timeEl.textContent = `${Math.max(0, Math.ceil(SECONDS - time))}s left`;
      rateEl.textContent = `Conversion rate ${Math.max(0, rate).toFixed(1)}%`;
      closedEl.textContent = `Closed ${closed}`;
      health.value = Math.max(0, rate);
      if (rate <= 0 || time >= SECONDS) finish(rate > 0);
    });

    const finish = (survived: boolean) => {
      loop?.stop();
      const score = closed * 10 + sales * 50 + (survived ? Math.round(rate * 100) : 0);
      const best = saveBest('popups', score);
      showCard(root, {
        title: survived ? 'The page survived!' : 'Conversion rate: 0%',
        lines: [
          `Score ${score}. You closed ${closed} popups and saved ${sales} ${sales === 1 ? 'sale' : 'sales'}. Best: ${best}.`,
          survived
            ? 'Visitors can now see the page. Some are even reading it.'
            : 'Nobody found the buy button. It was behind Brad.',
        ],
        button: 'Try again',
        onClick: play,
        contact: true,
      });
    };
  }

  intro();
  return { pause: () => loop?.pause() };
}
