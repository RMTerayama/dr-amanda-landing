import React, { useRef } from 'react';
import { gsap, prefersReducedMotion, useGSAP } from '../lib/motion';

/**
 * Revela o texto palavra por palavra, cada uma subindo de dentro de uma máscara.
 * O texto continua íntegro para leitores de tela (aria-label no contêiner).
 */
export const LineReveal = ({ as = 'span', text, className = '', delay = 0, start = 'top 88%', immediate = false, ...rest }) => {
  const ref = useRef(null);
  const Tag = as;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const words = ref.current.querySelectorAll('[data-w]');
      gsap.from(words, {
        yPercent: 115,
        rotate: 2,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.035,
        delay,
        scrollTrigger: immediate ? undefined : { trigger: ref.current, start, once: true },
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className} aria-label={text} {...rest}>
      {text.split(' ').map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-top -mb-[0.12em]">
          <span data-w className="inline-block will-change-transform">
            {word}
            {' '}
          </span>
        </span>
      ))}
    </Tag>
  );
};

/**
 * Palavras acendem conforme o scroll avança e apagam ao voltar (scrub).
 */
export const ScrubWords = ({ as = 'p', text, className = '', dim = 0.16 }) => {
  const ref = useRef(null);
  const Tag = as;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const words = ref.current.querySelectorAll('[data-w]');
      gsap.fromTo(
        words,
        { opacity: dim },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: ref.current, start: 'top 82%', end: 'bottom 45%', scrub: true },
        }
      );
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((word, index) => (
        <span key={`${word}-${index}`} data-w aria-hidden="true">
          {word}{' '}
        </span>
      ))}
    </Tag>
  );
};

/**
 * Bloco que sobe e aparece ao entrar na tela.
 */
export const Rise = ({ as = 'div', children, className = '', delay = 0, y = 40, stagger = 0, ...rest }) => {
  const ref = useRef(null);
  const Tag = as;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const targets = stagger ? ref.current.children : ref.current;
      gsap.from(targets, {
        autoAlpha: 0,
        y,
        duration: 1.1,
        ease: 'expo.out',
        delay,
        stagger,
        scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
};

/**
 * Imagem que se abre por máscara (clip-path) e desliza em parallax com o scroll.
 */
export const MaskedImage = ({ src, alt, className = '', imgClassName = '', from = 'bottom', parallax = 10, ...imgProps }) => {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const clip = {
        bottom: 'inset(100% 0% 0% 0%)',
        left: 'inset(0% 100% 0% 0%)',
        right: 'inset(0% 0% 0% 100%)',
        center: 'inset(18% 18% 18% 18%)',
      }[from];
      gsap.fromTo(
        ref.current,
        { clipPath: clip },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.6,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
        }
      );
      const img = ref.current.querySelector('img');
      gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } });
      if (parallax) {
        gsap.fromTo(
          img,
          { yPercent: -parallax / 2 },
          {
            yPercent: parallax / 2,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      }
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        className={`absolute left-0 top-[-10%] h-[120%] w-full object-cover ${imgClassName}`}
        {...imgProps}
      />
    </div>
  );
};

/**
 * Abre qualquer bloco (ex.: o comparador antes/depois) por uma cortina vertical.
 */
export const Unveil = ({ children, className = '', from = 'bottom' }) => {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const clip = from === 'left' ? 'inset(0% 100% 0% 0%)' : from === 'right' ? 'inset(0% 0% 0% 100%)' : 'inset(100% 0% 0% 0%)';
      gsap.fromTo(
        ref.current,
        { clipPath: clip },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.5,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
        }
      );
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
