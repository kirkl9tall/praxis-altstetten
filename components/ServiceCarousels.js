'use client';
import { useEffect, useRef } from 'react';
import { placeCard, stepsBetween } from './carouselPlace';

/* Time each card stays in the middle before the next one comes */
const AUTO_MS = 4200;
/* Wait after the visitor used a carousel before it moves by itself again */
const RESUME_MS = 8000;
/* Glide to the next card: higher is slower */
const GLIDE_MS = 170;

/* Same condition as in components.css. If it does not match, the cards stay a grid. */
const CAROUSEL = '(scripting: enabled)';
const REDUCED = '(prefers-reduced-motion: reduce)';

/* Runs one carousel. The cards, arrows and dots come from the server. */
function createCarousel(root, direction, reduced) {
  const list = root.querySelector('.serviceGroupList');
  const cards = [...list.children];
  const dots = [...root.querySelectorAll('.carouselDot')];
  const n = cards.length;
  const abort = new AbortController();
  const on = (target, type, handler, options) =>
    target.addEventListener(type, handler, { signal: abort.signal, ...options });

  let pos = 0; // card in the middle, with decimals while moving
  let target = 0;
  let frame = 0;
  let last = 0;
  let holdUntil = 0;
  let hover = false;
  let drag = null;
  let dragged = false;
  let lastPointer = -Infinity;
  let lastWheel = -Infinity;

  const index = (p) => ((Math.round(p) % n) + n) % n;

  const draw = () => {
    const middle = index(pos);
    cards.forEach((card, i) => {
      const { x, scale, opacity, z } = placeCard(stepsBetween(pos, i, n), n);
      card.style.transform = `translateX(calc(${x} * var(--card-w))) scale(${scale})`;
      card.style.opacity = opacity;
      card.style.zIndex = z;
      card.style.pointerEvents = opacity < 0.1 ? 'none' : '';
      card.classList.toggle('isMiddle', i === middle);
    });
    dots.forEach((dot, i) => {
      if (i === middle) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  };

  const tick = (now) => {
    const dt = Math.min(now - last, 50);
    last = now;
    const gap = target - pos;
    pos = reduced.matches || Math.abs(gap) < 0.002 ? target : pos + gap * (1 - Math.exp(-dt / GLIDE_MS));
    draw();
    frame = pos === target ? 0 : requestAnimationFrame(tick);
  };
  const run = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };
  const move = (steps) => {
    target = Math.round(target) + steps;
    run();
  };
  const goTo = (i) => move(stepsBetween(Math.round(target), i, n));
  const hold = () => {
    holdUntil = performance.now() + RESUME_MS;
  };

  on(root.querySelector('.carouselPrev'), 'click', () => { hold(); move(-1); });
  on(root.querySelector('.carouselNext'), 'click', () => { hold(); move(1); });
  dots.forEach((dot, i) => on(dot, 'click', () => { hold(); goTo(i); }));

  /* Drag with mouse or finger */
  on(list, 'pointerdown', (e) => {
    if (e.button || drag) return;
    drag = { id: e.pointerId, startX: e.clientX, startPos: pos, x: e.clientX, time: e.timeStamp, speed: 0 };
    dragged = false;
    lastPointer = performance.now();
    hold();
  });
  on(list, 'pointermove', (e) => {
    if (e.pointerId !== drag?.id) return;
    const dx = e.clientX - drag.startX;
    if (!dragged) {
      if (Math.abs(dx) < 7) return;
      dragged = true;
      list.setPointerCapture(e.pointerId);
      list.classList.add('isDragged');
      cancelAnimationFrame(frame);
      frame = 0;
    }
    drag.speed = (e.clientX - drag.x) / Math.max(1, e.timeStamp - drag.time);
    drag.x = e.clientX;
    drag.time = e.timeStamp;
    pos = drag.startPos - dx / (cards[0].offsetWidth * 0.87);
    target = pos;
    draw();
  });
  const endDrag = (e) => {
    if (e.pointerId !== drag?.id) return;
    if (dragged) {
      /* A quick swipe goes on to the next card */
      target = Math.round(pos - Math.max(-0.6, Math.min(0.6, drag.speed * 0.5)));
      run();
    }
    drag = null;
    list.classList.remove('isDragged');
    lastPointer = performance.now();
    hold();
  };
  on(window, 'pointerup', endDrag);
  on(window, 'pointercancel', endDrag);
  on(list, 'dragstart', (e) => e.preventDefault());

  /* A side card comes to the middle, the middle card opens. A click without a
     pointer (Enter key, screen reader) always opens the card. */
  on(list, 'click', (e) => {
    const afterDrag = dragged;
    dragged = false;
    if (!e.detail) return;
    const i = cards.indexOf(e.target.closest('.serviceCard'));
    if (!afterDrag && (i < 0 || i === index(target))) return;
    e.preventDefault();
    if (afterDrag) return;
    hold();
    goTo(i);
  }, { capture: true });

  /* Sideways on a trackpad: one card per swipe step */
  on(list, 'wheel', (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    if (e.timeStamp - lastWheel < 380 || Math.abs(e.deltaX) < 8) return;
    lastWheel = e.timeStamp;
    hold();
    move(Math.sign(e.deltaX));
  }, { passive: false });

  on(root, 'keydown', (e) => {
    const steps = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!steps || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    hold();
    move(steps);
    if (e.target.closest('.serviceCard')) {
      cards[index(target)].querySelector('a').focus({ preventScroll: true });
    }
  });
  /* Tab: the focused card comes to the middle. Focus from a
     press on a card is left to the click handler above. */
  on(list, 'focusin', (e) => {
    if (drag || performance.now() - lastPointer < 700) return;
    const card = e.target.closest('.serviceCard');
    hold();
    goTo(cards.indexOf(card));
    if (e.target.matches(':focus-visible')) card.scrollIntoView({ block: 'center' });
  });

  on(root, 'pointerenter', (e) => { hover = e.pointerType === 'mouse'; });
  on(root, 'pointerleave', () => { hover = false; });

  draw();

  return {
    root,
    advance() {
      if (hover || drag || performance.now() < holdUntil || root.querySelector(':focus-visible')) return;
      move(direction);
    },
    destroy() {
      abort.abort();
      cancelAnimationFrame(frame);
    },
  };
}

/* Homepage only: the movement for the service carousels */
export default function ServiceCarousels({ children }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia(CAROUSEL).matches) return undefined;
    const reduced = window.matchMedia(REDUCED);
    const carousels = [...rootRef.current.querySelectorAll('.serviceCarousel')].map((root, i) =>
      createCarousel(root, i % 2 ? -1 : 1, reduced));

    /* Only the group in the middle of the screen moves by itself */
    const timer = setInterval(() => {
      if (reduced.matches || document.hidden) return;
      const middle = window.innerHeight / 2;
      carousels.find(({ root }) => {
        const box = root.getBoundingClientRect();
        return box.top < middle && box.bottom > middle;
      })?.advance();
    }, AUTO_MS);

    return () => {
      clearInterval(timer);
      carousels.forEach((carousel) => carousel.destroy());
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
