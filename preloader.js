(() => {
  const root = document.documentElement;
  const pl = document.querySelector('.preloader');
  if (!pl || !root.classList.contains('is-preloading')) {
    pl?.remove();
    return;
  }

  // The page script owns the overlay now; drop the head's 6s safety net.
  clearTimeout(window.bmaPreloadTimer);

  const CFG = { draw: 1400, fill: 400, hold: 250, dur: 950, ease: 'cubic-bezier(.76,0,.24,1)' };
  const bg = pl.querySelector('.preloader-bg');
  const logo = pl.querySelector('.preloader-logo');
  const paths = [...logo.querySelectorAll('path')];
  const target = document.querySelector('.brand-logo-header');

  const finish = () => {
    root.classList.remove('is-preloading');
    pl.remove();
    try { sessionStorage.setItem('bma-preloaded', '1'); } catch {}
  };

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  async function run() {
    // Blueprint: draw the logo as a line, then fill it in.
    const draws = paths.map((p) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = len;
      return p.animate(
        [{ strokeDashoffset: len, strokeOpacity: 1 }, { strokeDashoffset: 0, strokeOpacity: 1 }],
        { duration: CFG.draw, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }
      ).finished;
    });
    await Promise.all(draws);
    await Promise.all(
      paths.map((p) => p.animate([{ fillOpacity: 0 }, { fillOpacity: 1 }], { duration: CFG.fill, easing: 'ease-out', fill: 'forwards' }).finished)
    );
    await wait(CFG.hold);

    // Then fly into the header logo while the blueprint fades away.
    const a = logo.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const s = b.width / a.width;
    const dx = b.left - a.left;
    const dy = b.top + (b.height - a.height * s) / 2 - a.top;
    const endColor = /invert/.test(getComputedStyle(target).filter) ? '#fff' : '#000';
    const from = getComputedStyle(logo).transform;

    const move = logo.animate(
      [
        { transform: from, color: '#fff' },
        { transform: `translate(${dx}px, ${dy}px) ${from === 'none' ? '' : from} scale(${s})`, color: endColor },
      ],
      { duration: CFG.dur, easing: CFG.ease, fill: 'forwards' }
    );
    const fade = bg.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: CFG.dur * 0.75,
      delay: CFG.dur * 0.25,
      easing: 'ease-in-out',
      fill: 'forwards',
    });

    await Promise.all([move.finished, fade.finished]);
    finish();
  }

  const start = () => (target ? run().catch(finish) : finish());
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
