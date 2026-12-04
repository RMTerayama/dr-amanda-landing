import React, { useRef } from 'react';
import { ArrowRight, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import WhatsAppButton from '../components/WhatsAppButton';
import drAmandaImg from '../assets/DrAmandaHero.webp';
import { siteInfo } from '../data/site';
import { gsap, prefersReducedMotion, useGSAP } from '../lib/motion';

const titleLines = [
  { text: 'Excelência em Estética' },
  { text: 'do Sorriso e' },
  { text: 'Reabilitação Oral', accent: true },
];

const HeroSection = () => {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 });
      tl.fromTo('[data-hero-frame]', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0 0)' }, { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 0 0)', duration: 1.8, ease: 'expo.inOut' }, 0)
        .from('[data-hero-img]', { scale: 1.35, duration: 2.4 }, 0.1)
        .from('[data-hero-line]', { yPercent: 110, duration: 1.3, stagger: 0.09 }, 0.45)
        .from('[data-hero-fade]', { autoAlpha: 0, y: 24, duration: 1.1, stagger: 0.08 }, 0.95)
        .from('[data-hero-rule]', { scaleX: 0, duration: 1.4, ease: 'expo.inOut' }, 0.9)
        .fromTo('[data-hero-arch]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.4, ease: 'expo.inOut' }, 0.5);

      // Saída cinematográfica: o retrato se afasta e escurece, o texto sobe mais rápido (profundidade).
      const exit = gsap.timeline({
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      exit
        .to('[data-hero-img]', { yPercent: 12, ease: 'none' }, 0)
        .to('[data-hero-frame]', { scale: 0.9, autoAlpha: 0.35, ease: 'none' }, 0)
        .to('[data-hero-arch-wrap]', { scale: 1.12, autoAlpha: 0, ease: 'none' }, 0)
        .to('[data-hero-copy]', { yPercent: -18, autoAlpha: 0, ease: 'none' }, 0);
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      id="hero"
      data-nav="dark"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#08070B] px-5 pb-16 pt-28 text-white sm:px-6 md:px-12 md:pt-32"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] min-w-0 gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div data-hero-copy className="min-w-0">
          <div data-hero-fade className="mb-8 inline-flex max-w-full items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/55">
            <MapPin className="h-4 w-4 shrink-0 text-[#CDB8F5]" aria-hidden="true" />
            <span className="truncate">Terrace Business Center | Centro</span>
          </div>

          <h1 className="text-[2.5rem] font-light leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-[5.4rem]">
            {titleLines.map((line) => (
              <span key={line.text} className="block overflow-hidden pb-[0.08em]">
                <span
                  data-hero-line
                  className={['block', line.accent ? 'font-serif italic text-[#CDB8F5]' : ''].join(' ')}
                >
                  {line.text}
                </span>
              </span>
            ))}
          </h1>

          <p data-hero-fade className="mt-8 max-w-xl text-sm font-light leading-relaxed text-white/60 md:text-base">
            Agende uma avaliação com a Dra. Amanda Miyuki para entender, com
            documentação e planejamento, o melhor caminho para clarear, restaurar,
            proteger ou reabilitar o seu sorriso.
          </p>

          <div data-hero-fade className="mt-10 grid gap-3 sm:flex sm:flex-row">
            <WhatsAppButton
              className="w-full sm:w-auto"
              magnetic
              variant="light"
              message="Olá, Dra. Amanda! Gostaria de agendar uma avaliação odontológica em Três Lagoas."
            >
              Agendar avaliação
            </WhatsAppButton>
            <a
              href="/tratamentos"
              className="group inline-flex w-full min-w-0 items-center justify-center gap-3 rounded-full border border-white/20 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-500 hover:border-[#CDB8F5] hover:text-[#CDB8F5] sm:w-auto sm:px-6 sm:tracking-[0.2em]"
            >
              Ver tratamentos
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-12 max-w-2xl">
            <div data-hero-rule className="h-px origin-left bg-white/15" />
            <dl data-hero-fade className="grid gap-5 pt-6 text-xs font-light leading-relaxed text-white/55 sm:grid-cols-2">
              <div className="flex gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#CDB8F5]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold uppercase tracking-[0.18em] text-white">{siteInfo.cro}</dt>
                  <dd className="mt-1">{siteInfo.professionalName}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#CDB8F5]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold uppercase tracking-[0.18em] text-white">Foco clínico</dt>
                  <dd className="mt-1">Estética, função, bruxismo e reabilitação</dd>
                </div>
              </div>
            </dl>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[460px]">
          <svg
            data-hero-arch-wrap
            className="pointer-events-none absolute -inset-x-4 -top-4 aspect-[4/5] w-[calc(100%+2rem)] overflow-visible"
            viewBox="0 0 100 125"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              data-hero-arch
              d="M0 125 V50 A50 50 0 0 1 100 50 V125"
              fill="none"
              stroke="#CDB8F5"
              strokeOpacity="0.6"
              strokeWidth="0.3"
              pathLength="1"
              strokeDasharray="1"
            />
          </svg>
          <div
            data-hero-frame
            className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-white"
            style={{ clipPath: 'inset(0% 0% 0% 0% round 999px 999px 0 0)' }}
          >
            <img
              data-hero-img
              src={drAmandaImg}
              alt="Dra. Amanda Miyuki em clínica odontológica"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div data-hero-fade className="mt-6 border-l border-[#CDB8F5]/60 pl-5">
            <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.24em] text-white/40">
              Avaliação com planejamento
            </span>
            <p className="max-w-sm text-sm font-light leading-relaxed text-white/75">
              Antes de indicar um tratamento, a consulta avalia estética, mordida,
              saúde bucal e seus objetivos.
            </p>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-1/2 hidden h-16 w-px -translate-x-1/2 overflow-hidden bg-white/10 md:block" aria-hidden="true">
        <div className="hero-scroll-cue h-1/2 w-px bg-[#CDB8F5]" />
      </div>
    </section>
  );
};

export default HeroSection;
