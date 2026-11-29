(() => {
  const root = document.documentElement;
  const pl = document.querySelector('.preloader');
  if (!pl || !root.classList.contains('is-preloading')) {
    pl?.remove();
    return;
  }

  const CFG = { intro: 700, hold: 650, dur: 950, ease: 'cubic-bezier(.76,0,.24,1)', maskDelay: 0.45 };
  const bg = pl.querySelector('.preloader-bg');
  const logo = pl.querySelector('.preloader-logo');
  const count = pl.querySelector('.preloader-count');
  const target = document.querySelector('.brand-logo-header');

  const finish = () => {
    root.classList.remove('is-preloading');
    pl.remove();
    try { sessionStorage.setItem('bma-preloaded', '1'); } catch {}
  };

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  async function run() {
    const intro = logo.animate(
      [{ clipPath: 'inset(0 0 100% 0)', translate: '0 30%' }, { clipPath: 'inset(0 0 0% 0)', translate: '0 0' }],
      { duration: CFG.intro, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' }
    );

    const total = CFG.intro + CFG.hold;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / total, 1);
      count.textContent = Math.round(p * 100);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    await intro.finished;
    await wait(CFG.hold);

    count.animate([{ opacity: 0.75 }, { opacity: 0 }], { duration: 250, fill: 'forwards' });

    const a = logo.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const s = b.width / a.width;
    const dx = b.left - a.left;
    const dy = b.top + (b.height - a.height * s) / 2 - a.top;
    const endColor = /invert/.test(getComputedStyle(target).filter) ? '#fff' : '#000';
    const from = getComputedStyle(logo).transform;

    const move = logo.animate(
      [
        { transform: from, backgroundColor: getComputedStyle(logo).backgroundColor },
        { transform: `translate(${dx}px, ${dy}px) ${from === 'none' ? '' : from} scale(${s})`, backgroundColor: endColor },
      ],
      { duration: CFG.dur, easing: CFG.ease, fill: 'forwards' }
    );
    const fade = bg.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: CFG.dur,
      delay: CFG.dur * CFG.maskDelay,
      easing: CFG.ease,
      fill: 'forwards',
    });

    await Promise.all([move.finished, fade.finished]);
    finish();
  }

  const start = () => (target ? run().catch(finish) : finish());
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
