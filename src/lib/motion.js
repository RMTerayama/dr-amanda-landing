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

export { gsap, ScrollTrigger, useGSAP };
