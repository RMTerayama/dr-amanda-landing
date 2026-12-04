import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronsLeftRight } from 'lucide-react';
import WhatsAppButton from '../components/WhatsAppButton';
import { LineReveal, Rise, Unveil } from '../components/Reveal';
import { buildWhatsAppUrl, featuredTreatments } from '../data/site';
import { gsap } from '../lib/motion';

const SplitSlider = ({
  beforeImg,
  afterImg,
  title,
  beforeObjectPosition = 'center center',
  afterObjectPosition = 'center center',
}) => {
  const [split, setSplit] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef(null);
  const hintTweenRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !containerRef.current) {
      return undefined;
    }

    const progress = { value: 43 };
    hintTweenRef.current = gsap.to(progress, {
      value: 50,
      duration: 1.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 82%',
        once: true,
      },
      onUpdate: () => setSplit(progress.value),
    });

    return () => {
      hintTweenRef.current?.scrollTrigger?.kill();
      hintTweenRef.current?.kill();
    };
  }, []);

  const calcSplit = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.min(95, Math.max(5, pct)));
  }, []);

  const onMouseDown = (event) => {
    event.preventDefault();
    hintTweenRef.current?.kill();
    setDragging(true);
    const onMove = (moveEvent) => calcSplit(moveEvent.clientX);
    const onUp = () => {
      setDragging(false);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const onTouchStart = () => {
    hintTweenRef.current?.kill();
    setDragging(true);
    const onMove = (moveEvent) => calcSplit(moveEvent.touches[0].clientX);
    const onEnd = () => {
      setDragging(false);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onEnd);
    };
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onEnd);
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSplit((current) => Math.max(5, current - 5));
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSplit((current) => Math.min(95, current + 5));
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full select-none overflow-hidden"
      style={{ cursor: dragging ? 'ew-resize' : 'default' }}
    >
      <img
        src={afterImg}
        alt={`Depois do tratamento ${title}`}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: afterObjectPosition }}
      />
      <img
        src={beforeImg}
        alt={`Antes do tratamento ${title}`}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          clipPath: `inset(0 ${100 - split}% 0 0)`,
          objectPosition: beforeObjectPosition,
        }}
      />

      <div
        className="absolute bottom-0 top-0 w-[2px] bg-white/90 shadow-[0_0_12px_rgba(0,0,0,0.25)]"
        style={{ left: `${split}%`, transform: 'translateX(-50%)' }}
      />

      <div
        className="absolute top-1/2 z-30 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#5700B0]"
        style={{ left: `${split}%` }}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        onKeyDown={onKeyDown}
        role="slider"
        tabIndex={0}
        aria-label={`Comparar antes e depois de ${title}`}
        aria-valuemin={5}
        aria-valuemax={95}
        aria-valuenow={Math.round(split)}
      >
        <div className="flex h-10 w-10 cursor-ew-resize items-center justify-center rounded-full border border-white/70 bg-white shadow-[0_8px_26px_rgba(0,0,0,0.2)] ring-4 ring-white/25 transition-transform duration-150 hover:scale-110 active:scale-95">
          <ChevronsLeftRight className="h-4 w-4 text-[#5700B0]" aria-hidden="true" />
        </div>
      </div>

      <span className="absolute left-4 top-4 z-20 rounded-full bg-white/85 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-neutral-700 backdrop-blur-sm">
        Antes
      </span>
      <span className="absolute right-4 top-4 z-20 rounded-full bg-[#5700B0] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-sm">
        Depois
      </span>
      <span className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full bg-black/55 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
        Arraste para comparar
      </span>
    </div>
  );
};

const FeaturedTreatmentRow = ({ service, index }) => {
  const hasVisual = Boolean(service.beforeImg && service.afterImg);
  const reversed = index % 2 === 1;

  return (
    <article className="grid gap-10 border-t border-neutral-300/70 py-14 md:py-20 lg:grid-cols-2 lg:items-center lg:gap-20">
      <Unveil
        from={reversed ? 'right' : 'left'}
        className={[
          'relative aspect-[4/3] overflow-hidden rounded-[2px] bg-neutral-200',
          reversed ? 'lg:order-2' : '',
        ].join(' ')}
      >
        {hasVisual ? (
          <SplitSlider
            beforeImg={service.beforeImg}
            afterImg={service.afterImg}
            title={service.title}
            beforeObjectPosition={service.beforeObjectPosition || service.objectPosition}
            afterObjectPosition={service.afterObjectPosition || service.objectPosition}
          />
        ) : (
          <img
            src={service.image}
            alt={service.imageAlt || service.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
            style={{ objectPosition: service.objectPosition || 'center center' }}
          />
        )}
      </Unveil>

      <div className={reversed ? 'lg:order-1' : ''}>
        <Rise className="flex items-baseline gap-5">
          <span className="font-serif text-6xl italic leading-none text-brand-600/30 md:text-7xl">0{index + 1}</span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-neutral-500">
            {service.eyebrow}
          </span>
        </Rise>
        <LineReveal
          as="h3"
          text={service.title}
          className="mt-6 block max-w-xl text-3xl font-light leading-[1.08] tracking-tight text-neutral-950 md:text-5xl"
        />
        <Rise y={24} delay={0.1}>
          <p className="mt-6 max-w-lg text-sm font-light leading-relaxed text-neutral-600 md:text-base">
            {service.description}
          </p>
          {service.points && (
            <ul className="mt-8 max-w-lg divide-y divide-neutral-300/70 border-y border-neutral-300/70">
              {service.points.map((point) => (
                <li key={point} className="flex items-center gap-3 py-3 text-sm font-light text-neutral-800">
                  <Check className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
          <a
            href={buildWhatsAppUrl(
              `Olá, Dra. Amanda! Gostaria de saber se ${service.title} é indicado para o meu caso.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-600 transition-colors duration-300 hover:text-black"
          >
            Tirar dúvidas pelo WhatsApp
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </Rise>
      </div>
    </article>
  );
};

const ServicesSection = () => (
  <section id="services" className="relative bg-[#F6F0E9] px-6 py-24 text-black md:px-12 md:py-32">
    <div className="mx-auto w-full max-w-[1400px]">
      <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">
        <div>
          <Rise as="span" className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.24em] text-neutral-500">
            Tratamentos principais
          </Rise>
          <LineReveal
            as="h2"
            text="Tratamentos para melhorar estética, conforto e confiança ao sorrir."
            className="block max-w-4xl text-4xl font-light leading-[1.05] tracking-tight text-neutral-950 md:text-6xl lg:text-7xl"
          />
        </div>
        <Rise as="p" className="max-w-md text-sm font-light leading-relaxed text-neutral-600 lg:text-right" delay={0.15}>
          Se você busca clarear os dentes, corrigir formato, tratar desgaste,
          bruxismo ou recuperar função, a avaliação ajuda a indicar o caminho
          mais seguro para o seu caso.
        </Rise>
      </div>

      <div>
        {featuredTreatments.map((service, index) => (
          <FeaturedTreatmentRow key={service.title} service={service} index={index} />
        ))}
      </div>

      <Rise className="flex flex-col items-start justify-between gap-6 border-t border-neutral-300/70 pt-10 md:flex-row md:items-center">
        <p className="max-w-2xl text-sm font-light leading-relaxed text-neutral-600">
          Não sabe exatamente qual tratamento precisa? Veja a lista completa ou
          fale pelo WhatsApp para explicar sua necessidade inicial antes da
          avaliação.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="/tratamentos"
            className="inline-flex items-center justify-center gap-3 rounded-full border border-black/15 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-black transition-colors duration-500 hover:border-[#5700B0] hover:text-[#5700B0]"
          >
            Ver lista completa
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <WhatsAppButton
            variant="purple"
            message="Olá, Dra. Amanda! Gostaria de agendar uma avaliação e entender qual tratamento é indicado para mim."
          >
            Agendar avaliação
          </WhatsAppButton>
        </div>
      </Rise>
    </div>
  </section>
);

export default ServicesSection;

