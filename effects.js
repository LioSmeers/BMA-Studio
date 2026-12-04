/* Site-wide effects: footer logo that draws itself, and project previews that scroll on hover. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Footer: the BMA logo is drawn as a blueprint line, then filled, when it scrolls into view.
  const footerLogo = document.querySelector('img.brand-logo-footer');
  if (footerLogo && !reduced && 'IntersectionObserver' in window) {
    fetch(footerLogo.currentSrc || footerLogo.src)
      .then((r) => (r.ok ? r.text() : Promise.reject()))
      .then((text) => {
        const svg = new DOMParser().parseFromString(text, 'image/svg+xml').querySelector('svg');
        if (!svg) return;
        svg.removeAttribute('width');
        svg.removeAttribute('height');
        svg.setAttribute('class', `${footerLogo.className} is-drawable`);
        svg.setAttribute('role', 'img');
        svg.setAttribute('aria-label', footerLogo.alt);
        const paths = [...svg.querySelectorAll('path')];
        paths.forEach((p) => p.setAttribute('fill', 'currentColor'));
        footerLogo.replaceWith(svg);
        paths.forEach((p) => {
          const len = p.getTotalLength();
          p.style.strokeDasharray = len;
          p.style.strokeDashoffset = len;
        });
        new IntersectionObserver((entries, io) => {
          if (!entries[0].isIntersecting) return;
          io.disconnect();
          paths.forEach((p) => {
            p.animate([{ strokeDashoffset: p.style.strokeDashoffset }, { strokeDashoffset: 0 }], {
              duration: 1400,
              easing: 'cubic-bezier(.65,0,.35,1)',
              fill: 'forwards',
            });
            p.animate([{ fillOpacity: 0 }, { fillOpacity: 1 }], { duration: 450, delay: 1250, easing: 'ease-out', fill: 'forwards' });
          });
        }, { threshold: 0.8 }).observe(svg);
      })
      .catch(() => {});
  }

  // Projects: on devices with a mouse, swap in the full-page screenshot so hovering scrolls the site.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const swap = () => document.querySelectorAll('.site-preview-image').forEach((img) => {
      if (!/site-previews\/[a-z-]+\.jpg$/.test(img.src)) return;
      const full = new Image();
      full.src = img.src.replace(/\.jpg$/, '-full.webp');
      full.decode().then(() => {
        img.closest('picture')?.querySelector('source')?.remove();
        img.src = full.src;
        img.classList.add('is-scrollable');
      }, () => {});
    });
    'requestIdleCallback' in window ? requestIdleCallback(swap, { timeout: 3000 }) : setTimeout(swap, 1500);
  }
  // Services: each card's icon draws itself as a blueprint line when the card scrolls into view.
  const icons = {
    '01': '<rect x="6" y="9" width="36" height="30" rx="4"/><path d="M6 17h36M11 13h1M15 13h1M19 13h1M12 25h16M12 31h24"/>',
    '02': '<rect x="14" y="5" width="20" height="38" rx="4"/><path d="M21 9h6M19 25l4 4 7-8"/>',
    '03': '<path d="M8 12a4 4 0 0 1 4-4h18a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H18l-6 5v-5a4 4 0 0 1-4-4z"/><path d="M38 18a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4v5l-6-5h-6a4 4 0 0 1-4-4"/><path d="M15 17h1M20 17h1M25 17h1"/>',
    '04': '<circle cx="11" cy="12" r="5"/><circle cx="37" cy="24" r="5"/><circle cx="11" cy="36" r="5"/><path d="M16 12c9 0 9 12 16 12M16 36c9 0 9-12 16-12"/>',
  };
  const serviceSummaries = [...document.querySelectorAll('.agency-service-summary > summary')];
  serviceSummaries.forEach((summary, i) => {
    const shape = icons[summary.querySelector('.service-accordion-number')?.textContent.trim()];
    if (!shape) return;
    summary.insertAdjacentHTML('beforeend', `<svg class="service-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${shape}</svg>`);
    const parts = [...summary.querySelector('.service-icon').children];
    if (reduced || !('IntersectionObserver' in window)) return;
    parts.forEach((el) => {
      const len = el.getTotalLength();
      el.style.strokeDasharray = len;
      el.style.strokeDashoffset = len;
    });
    new IntersectionObserver((entries, io) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      parts.forEach((el, j) => el.animate([{ strokeDashoffset: el.style.strokeDashoffset }, { strokeDashoffset: 0 }], {
        duration: 900, delay: (i % 4) * 140 + j * 120, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards',
      }));
    }, { threshold: 0.5 }).observe(summary);
  });

  // Runs fn once the homepage preloader (if any) is gone and the element is on screen.
  const whenVisible = (el, fn, threshold = 0.6) => {
    const go = () => new IntersectionObserver((entries, io) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      fn();
    }, { threshold }).observe(el);
    const check = () => (document.documentElement.classList.contains('is-preloading') ? setTimeout(check, 100) : go());
    check();
  };

  // Hero numbers like "10+" count up from zero.
  if (!reduced && 'IntersectionObserver' in window) {
    document.querySelectorAll('.hero-quick-count').forEach((el) => {
      const m = el.textContent.trim().match(/^(\d+)(\D*)$/);
      if (!m) return;
      const end = +m[1], suffix = m[2];
      el.style.fontVariantNumeric = 'tabular-nums';
      el.textContent = `0${suffix}`;
      whenVisible(el, () => {
        const t0 = performance.now(), dur = 1100;
        const tick = (t) => {
          const p = Math.min((t - t0) / dur, 1);
          el.textContent = `${Math.round(end * (1 - (1 - p) ** 3))}${suffix}`;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    });
  }

  // Primary buttons lean slightly toward the mouse.
  if (!reduced && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.primary-button').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5) * 8;
        const y = ((e.clientY - r.top) / r.height - 0.5) * 6;
        btn.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.translate = ''; });
    });
  }

  // Section headings rise in word by word. The original text node moves into a
  // screen-reader copy so the site's translation keeps working, then moves back.
  if (!reduced && 'IntersectionObserver' in window) {
    document.querySelectorAll('.section-heading h2').forEach((h2) => {
      const node = [...h2.childNodes].find((n) => n.nodeType === 3 && n.nodeValue.trim());
      if (!node || h2.children.length) return;
      const sr = document.createElement('span');
      sr.className = 'heading-sr';
      const visual = document.createElement('span');
      visual.setAttribute('aria-hidden', 'true');
      visual.setAttribute('data-no-translate', '');
      const build = () => {
        visual.innerHTML = node.nodeValue.trim().split(/\s+/)
          .map((w) => `<span class="heading-word"><span>${w.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])}</span></span>`)
          .join(' ');
      };
      build();
      sr.append(node);
      h2.append(sr, visual);
      const rebuild = () => build();
      window.addEventListener('bma-language-change', rebuild);
      whenVisible(h2, () => {
        const words = [...visual.querySelectorAll('.heading-word > span')];
        const anims = words.map((w, i) => w.animate([{ transform: 'translateY(105%)' }, { transform: 'none' }], {
          duration: 750, delay: i * 90, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both', // 'both' keeps words visible until the text swaps back
        }));
        Promise.all(anims.map((a) => a.finished)).then(() => {
          window.removeEventListener('bma-language-change', rebuild);
          visual.remove();
          h2.append(node);
          sr.remove();
        });
      }, 0.4);
    });
  }
})();
