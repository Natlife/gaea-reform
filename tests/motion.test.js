import test from 'node:test';
import assert from 'node:assert/strict';
import { setupScrollMotion } from '../src/lib/useScrollMotion.js';

function fixture() {
  const element = (top = 100, height = 200) => ({
    classList: {
      values: new Set(),
      add(...names) {
        names.forEach((name) => this.values.add(name));
      },
      remove(...names) {
        names.forEach((name) => this.values.delete(name));
      },
      contains(name) {
        return this.values.has(name);
      },
    },
    style: {
      values: new Map(),
      setProperty(name, value) {
        this.values.set(name, value);
      },
      removeProperty(name) {
        this.values.delete(name);
      },
    },
    dataset: {},
    getBoundingClientRect: () => ({ top, bottom: top + height, height }),
  });
  const targets = [element(), element()];
  const parentElement = { children: targets };
  targets.forEach((target) => {
    target.parentElement = parentElement;
  });
  const layer = element(-200, 300);
  const images = [element(), element(), element()];
  images.forEach((image) => {
    image.resource = { complete: true, naturalWidth: 1600 };
    image.querySelector = () => image.resource;
  });
  const steps = [element(-400), element(250), element(900)];
  const root = Object.assign(element(), {
    contains: (target) => targets.includes(target),
    querySelectorAll: (selector) =>
      ({
        '[data-parallax]': [layer],
        '[data-story-step]': steps,
        '[data-story-image]': images,
      })[selector] || targets,
  });
  const observers = [];
  class Observer {
    constructor(callback) {
      this.callback = callback;
      this.targets = new Set();
      observers.push(this);
    }
    observe(target) {
      this.targets.add(target);
    }
    unobserve(target) {
      this.targets.delete(target);
    }
    disconnect() {
      this.disconnected = true;
    }
  }
  const listeners = new Map();
  const frames = new Map();
  let nextFrame = 0;
  const view = {
    innerHeight: 800,
    innerWidth: 1200,
    IntersectionObserver: Observer,
    MutationObserver: Observer,
    addEventListener: (name, callback, options) => listeners.set(name, { callback, options }),
    removeEventListener: (name) => listeners.delete(name),
    requestAnimationFrame: (callback) => {
      frames.set(++nextFrame, callback);
      return nextFrame;
    },
    cancelAnimationFrame: (id) => frames.delete(id),
  };
  root.addEventListener = view.addEventListener;
  root.removeEventListener = view.removeEventListener;
  const flush = () => {
    const pending = [...frames.values()];
    frames.clear();
    pending.forEach((callback) => callback());
  };
  return { root, view, targets, observers, listeners, frames, flush, images, layer };
}

test('Scroll effects reveal once, discover new tab content and share a single frame', () => {
  const f = fixture();
  const stop = setupScrollMotion(f.root, f.view);
  const [reveal, mutations] = f.observers;
  assert.equal(f.root.classList.contains('motion-ready'), true);
  reveal.callback([{ target: f.targets[0], isIntersecting: true }]);
  assert.equal(f.targets[0].classList.contains('is-revealed'), true);
  assert.equal(reveal.targets.has(f.targets[0]), false);
  const added = { ...f.targets[1], parentElement: { children: [] } };
  added.parentElement.children.push(added);
  f.targets.push(added);
  mutations.callback();
  assert.equal(reveal.targets.has(added), true);
  assert.equal(reveal.targets.has(f.targets[0]), false);
  const scroll = f.listeners.get('scroll');
  assert.equal(scroll.options.passive, true);
  scroll.callback();
  scroll.callback();
  assert.equal(f.frames.size, 1);
  f.flush();
  assert.deepEqual(
    f.images.map((image) => image.dataset.active),
    ['false', 'true', 'false'],
  );
  assert.deepEqual(
    f.images.map((image) => image.inert),
    [true, false, true],
  );
  assert.ok(Math.abs(parseFloat(f.layer.style.values.get('--parallax-y'))) <= 44);
  f.view.innerWidth = 500;
  scroll.callback();
  f.flush();
  assert.equal(f.images[0].dataset.active, 'true');
  assert.equal(f.layer.style.values.get('--parallax-y'), '0.0px');
  scroll.callback();
  stop();
  assert.equal(f.frames.size, 0);
  assert.equal(f.listeners.size, 0);
  assert.ok(f.observers.every((observer) => observer.disconnected));
  assert.equal(f.root.classList.contains('motion-ready'), false);
});

test('Motion starts automatically and cleans up without requiring a preference control', () => {
  const f = fixture();
  const stop = setupScrollMotion(f.root, f.view);
  assert.equal(f.root.classList.contains('motion-ready'), true);
  assert.equal(f.root.classList.contains('motion-full'), true);
  stop();
  assert.equal(f.root.classList.contains('motion-ready'), false);
  assert.equal(f.root.classList.contains('motion-full'), false);
  assert.ok(f.targets.every((target) => !target.classList.contains('motion-reveal')));
  assert.equal(f.listeners.size, 0);
});

test('Browsers without observers keep content visible', () => {
  const f = fixture();
  delete f.view.IntersectionObserver;
  const stop = setupScrollMotion(f.root, f.view);
  assert.equal(f.root.classList.contains('motion-ready'), false);
  assert.equal(f.observers.length, 0);
  assert.equal(f.listeners.size, 0);
  assert.ok(f.targets.every((target) => !target.classList.contains('motion-reveal')));
  stop();
  assert.equal(f.root.classList.contains('motion-full'), false);
});

test('Storytelling keeps the current photo until the next image has loaded successfully', () => {
  const f = fixture();
  f.images[1].resource.complete = false;
  const stop = setupScrollMotion(f.root, f.view);
  f.flush();
  assert.notEqual(f.images[1].dataset.active, 'true');
  f.images[1].resource.complete = true;
  f.images[1].resource.naturalWidth = 0;
  f.listeners.get('load').callback();
  f.flush();
  assert.notEqual(f.images[1].dataset.active, 'true');
  f.images[1].resource.naturalWidth = 1600;
  f.listeners.get('load').callback();
  f.flush();
  assert.equal(f.images[1].dataset.active, 'true');
  assert.equal(f.images[1].inert, false);
  stop();
  assert.equal(f.listeners.size, 0);
});
