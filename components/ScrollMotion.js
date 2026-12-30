'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/* The blocks of a page open like a fan: the cards of a row lie together in the middle and spread out
   to their places; a block that stands alone grows and becomes sharp.
   Everything is visible without this script: it only hides what is still
   below the screen, and it does nothing for visitors who asked for less motion. */
const BLOCKS = [
  '.fadeIn', '.serviceSceneHeader', '.serviceCarousel', '.servicesAll', '.sectionTitle', '.prpSectionHeader',
  '.prpFilterBar', '.prpCard', '.hoursInner', '.serviceGroupTitle', '.serviceCard', '.serviceDetails',
  '.serviceImageWrap', '.serviceSection', '.serviceFaq > h2', '.serviceFaqItem', '.finalContactBox',
  '.servicePraxisImg', '.otherServicesSection > h2', '.otherServiceCard', '.mainVisualCard', '.textSection',
  '.sectionHeading', '.faqCard', '.guideTitle', '.teaser', '.newsList > li', '.cityRow', '.articleText > *',
  '.doctorProfileCard', '.colleaguesSection > h2', '.colleagueCard', '.doctorCtaBox', '.footerGrid > *',
].join(', ');

/* How far the middle of the row is away, in pixels */
function wayToMiddle(el, box) {
  const row = el.parentElement.getBoundingClientRect();
  return Math.round((row.left + row.width / 2 - box.left - box.width / 2) * 0.6);
}

function open(el, way) {
  const blur = window.innerWidth > 760 ? 'blur(6px)' : 'blur(0)';
  el.animate(
    [
      { opacity: 0, transform: `translateX(${way}px) scale(.86)`, filter: blur },
      { opacity: 1, filter: 'blur(0)', offset: 0.55 },
      { opacity: 1, transform: 'none', filter: 'blur(0)' },
    ],
    { duration: 1300, easing: 'cubic-bezier(.25, .7, .25, 1)', fill: 'backwards' },
  );
}

export default function ScrollMotion() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;

    const waiting = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
        observer.unobserve(target);
        delete target.dataset.waiting;
        open(target, waiting.get(target));
        waiting.delete(target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    document.querySelectorAll(BLOCKS).forEach((el) => {
      const box = el.getBoundingClientRect();
      // Not what is already on the screen, not what is hidden, not a block inside another one
      if (box.top < window.innerHeight || !box.width || el.parentElement.closest('[data-waiting]')) return;
      waiting.set(el, wayToMiddle(el, box));
      el.dataset.waiting = '';
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      waiting.forEach((_, el) => delete el.dataset.waiting);
    };
  }, [path]);

  return null;
}
