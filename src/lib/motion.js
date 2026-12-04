import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(useGSAP, ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export const ease = [0.22, 1, 0.36, 1];

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis = null;

export const getLenis = () => lenis;

export const startSmoothScroll = () => {
  if (lenis || prefersReducedMotion()) return () => {};

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  const tick = (time) => lenis?.raf(time * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  document.documentElement.classList.add('lenis-on');

  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
    document.documentElement.classList.remove('lenis-on');
  };
};

export const scrollToTarget = (target, { immediate = false } = {}) => {
  // O recuo do cabeçalho já vem do scroll-margin-top das seções (index.css).
  if (lenis) {
    lenis.scrollTo(target, { immediate });
    return;
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, left: 0 });
  } else {
    target.scrollIntoView({ block: 'start' });
  }
};

// Botões marcados com data-magnetic seguem levemente o cursor (só em mouse/trackpad).
export const startMagnetic = () => {
  if (prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return () => {};
  const onMove = (event) => {
    const el = event.target.closest?.('[data-magnetic]');
    document.querySelectorAll('[data-magnetic][data-pulled]').forEach((other) => {
      if (other !== el) {
        other.removeAttribute('data-pulled');
        gsap.to(other, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' });
      }
    });
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);
    el.setAttribute('data-pulled', '');
    gsap.to(el, { x: x * 0.28, y: y * 0.4, duration: 0.5, ease: 'power3.out' });
  };
  window.addEventListener('pointermove', onMove, { passive: true });
  return () => window.removeEventListener('pointermove', onMove);
};

export { gsap, ScrollTrigger, useGSAP };
