import { useEffect, useRef, useState } from 'react';

const revealSelector = [
  '.hero-copy > .eyebrow',
  '.hero-intro',
  '.hero .button-row',
  '.hero-bottom > span',
  '.section-heading > *',
  '.collection-card',
  '.corporate-intro > *',
  '.corporate-process > div',
  '.workshop-copy > *',
  '.story-step > p',
  '.passport-section > *',
  '.signature-panel > *',
  '.packaging-panel > *',
  '.uniform-gallery > div',
  '.merch-gallery > div',
  '.research > div',
  '.kinetic-heading',
  '.photo:not(.story-images .photo)',
].join(',');

function enableMotion(root, view) {
  if (!view.IntersectionObserver || !view.MutationObserver) return () => {};
  const targets = new Set();
  const observer = new view.IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
  );
  const scan = () => {
    for (const target of targets) {
      if (root.contains(target)) continue;
      observer.unobserve(target);
      targets.delete(target);
    }
    for (const target of root.querySelectorAll(revealSelector)) {
      if (targets.has(target)) continue;
      targets.add(target);
      const order = [...target.parentElement.children].indexOf(target);
      target.style.setProperty('--reveal-delay', `${Math.min(order, 4) * 110}ms`);
      target.classList.add('motion-reveal');
      if (target.getBoundingClientRect().bottom < 0) target.classList.add('is-revealed');
      else observer.observe(target);
    }
  };
  scan();
  root.classList.add('motion-ready');
  const mutations = new view.MutationObserver(scan);
  mutations.observe(root, { childList: true, subtree: true });

  const layers = [...root.querySelectorAll('[data-parallax]')];
  const steps = [...root.querySelectorAll('[data-story-step]')];
  const images = [...root.querySelectorAll('[data-story-image]')];
  let frame = 0;
  let active = -1;
  const update = () => {
    frame = 0;
    const height = view.innerHeight;
    const desktop = view.innerWidth > 900;
    const offsets = layers.map((layer) => {
      const rect = layer.getBoundingClientRect();
      return desktop && rect.bottom > 0 && rect.top < height
        ? Math.max(-44, Math.min(44, (height / 2 - rect.top - rect.height / 2) * 0.12))
        : 0;
    });
    let closest = 0;
    let distance = Infinity;
    if (desktop)
      steps.forEach((step, index) => {
        const rect = step.getBoundingClientRect();
        const next = Math.abs(rect.top + rect.height / 2 - height * 0.5);
        if (next < distance) {
          distance = next;
          closest = index;
        }
      });
    layers.forEach((layer, index) => {
      layer.style.setProperty('--parallax-y', `${offsets[index].toFixed(1)}px`);
    });
    if (closest !== active) {
      images.forEach((image, index) => {
        image.dataset.active = String(index === closest);
        image.inert = index !== closest;
      });
      active = closest;
    }
  };
  const schedule = () => {
    if (!frame) frame = view.requestAnimationFrame(update);
  };
  view.addEventListener('scroll', schedule, { passive: true });
  view.addEventListener('resize', schedule);
  schedule();
  return () => {
    observer.disconnect();
    mutations.disconnect();
    view.removeEventListener('scroll', schedule);
    view.removeEventListener('resize', schedule);
    if (frame) view.cancelAnimationFrame(frame);
    root.classList.remove('motion-ready');
    for (const target of targets) {
      target.classList.remove('motion-reveal', 'is-revealed');
      target.style.removeProperty('--reveal-delay');
    }
    layers.forEach((layer) => layer.style.removeProperty('--parallax-y'));
    images.forEach((image, index) => {
      image.dataset.active = String(index === 0);
      image.inert = index !== 0;
    });
  };
}

export function setupScrollMotion(root, view, mode = 'auto', onChange = () => {}) {
  const preference = view.matchMedia('(prefers-reduced-motion: reduce)');
  let stop = () => {};
  const sync = () => {
    stop();
    const enabled = mode === 'full' || (mode === 'auto' && !preference.matches);
    root.classList.toggle('motion-full', mode === 'full');
    stop = enabled ? enableMotion(root, view) : () => {};
    onChange(enabled);
  };
  sync();
  preference.addEventListener('change', sync);
  return () => {
    stop();
    root.classList.remove('motion-full');
    preference.removeEventListener('change', sync);
  };
}

export function useScrollMotion() {
  const root = useRef(null);
  const [mode, setMode] = useState('auto');
  const [enabled, setEnabled] = useState(null);
  useEffect(() => setupScrollMotion(root.current, window, mode, setEnabled), [mode]);
  return { root, enabled, toggle: () => setMode(enabled ? 'reduced' : 'full') };
}
