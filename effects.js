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
})();
