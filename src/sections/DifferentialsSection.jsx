import React, { useEffect, useRef, useState } from 'react';
import { BadgeCheck, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react';
import { differentials } from '../data/site';
import { gsap, prefersReducedMotion, useGSAP } from '../lib/motion';

const iconSet = [BadgeCheck, Sparkles, ShieldCheck, HeartHandshake];
const FRAME_COUNT = 160;
const CANVAS_MASK = 'radial-gradient(ellipse 50% 50% at 50% 50%, #000 62%, transparent 100%)';
const CHAPTER_AT = (i) => 1.5 + i * 2;
const frameUrl = (set, index) => `/camadas/${set}/${String(index).padStart(3, '0')}.webp`;

// Ordem de carregamento do grosso para o fino: o scrub já funciona com
// poucos quadros e vai ganhando suavidade conforme o resto chega.
const loadOrder = () => {
  const order = [];
  const seen = new Set();
  [32, 8, 2, 1].forEach((step) => {
    for (let i = 0; i < FRAME_COUNT; i += step) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
  });
  if (!seen.has(FRAME_COUNT - 1)) order.splice(1, 0, FRAME_COUNT - 1);
  return order;
};

const Intro = ({ className = '' }) => (
  <div className={className}>
    <span className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#CDB8F5]/70">
      Diferenciais da clínica
    </span>
    <h2 className="max-w-xl text-[2.1rem] font-light leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
      O que muda antes de indicar qualquer{' '}
      <span className="font-serif italic text-[#CDB8F5]">procedimento.</span>
    </h2>
    <p className="mt-6 max-w-md text-sm font-light leading-relaxed text-white/60 md:text-base">
      Menos promessa pronta, mais leitura clínica: a consulta organiza
      queixa, função, estética e prioridades para evitar escolhas
      apressadas.
    </p>
  </div>
);

const Chapter = ({ item, index, className = '' }) => {
  const Icon = iconSet[index] || BadgeCheck;
  return (
    <article className={className}>
      <div className="flex items-baseline gap-5">
        <span className="font-serif text-6xl italic leading-none text-[#CDB8F5]/35 md:text-8xl">
          0{index + 1}
        </span>
        <Icon className="h-5 w-5 shrink-0 text-[#CDB8F5]" aria-hidden="true" />
      </div>
      <h3 className="mt-6 max-w-md text-3xl font-light leading-[1.05] tracking-tight text-white md:text-5xl">
        {item.title}
      </h3>
      <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-white/65 md:text-lg">
        {item.description}
      </p>
    </article>
  );
};

const StaticDifferentials = () => (
  <section id="diferenciais" data-nav="dark" className="bg-[#08070B] px-6 py-24 md:px-12">
    <div className="mx-auto grid w-full max-w-[1400px] gap-14 lg:grid-cols-[1fr_0.8fr] lg:items-center">
      <div>
        <Intro />
        <div className="mt-14 grid gap-12">
          {differentials.map((item, index) => (
            <Chapter key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
      <img src={frameUrl('d', FRAME_COUNT - 1)} alt="" aria-hidden="true" className="mx-auto w-full max-w-md" />
    </div>
  </section>
);

const LayerSequence = () => {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const framesRef = useRef([]);
  const currentRef = useRef(0);

  // Carrega a sequência de quadros e mantém o canvas nítido em qualquer tela.
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const set = window.innerWidth < 768 ? 'm' : 'd';
    const frames = new Array(FRAME_COUNT).fill(null);
    framesRef.current = frames;
    let cancelled = false;

    const nearestLoaded = (index) => {
      for (let d = 0; d < FRAME_COUNT; d += 1) {
        if (frames[index - d]) return frames[index - d];
        if (frames[index + d]) return frames[index + d];
      }
      return null;
    };

    const draw = () => {
      const img = nearestLoaded(currentRef.current);
      if (!img) return;
      const { width, height } = canvas;
      const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.fillStyle = '#08070B';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);
    };
    canvas.drawFrame = (index) => {
      currentRef.current = index;
      draw();
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      draw();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const queue = loadOrder();
    let cursor = 0;
    const pump = () => {
      if (cancelled || cursor >= queue.length) return;
      const index = queue[cursor];
      cursor += 1;
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (cancelled) return;
        frames[index] = img;
        if (Math.abs(index - currentRef.current) < 6) draw();
        pump();
      };
      img.onerror = pump;
      img.src = frameUrl(set, index);
    };
    // Seis downloads em paralelo para não competir demais com o resto da página.
    for (let i = 0; i < 6; i += 1) pump();

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  useGSAP(
    () => {
      const isMobile = window.innerWidth < 1024;
      const chapters = gsap.utils.toArray('[data-chapter]');
      const ticks = gsap.utils.toArray('[data-tick]');
      const playhead = { frame: 0 };

      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * (isMobile ? 3.4 : 4.2)}`,
          pin: stageRef.current,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          const t = tl.time();
          ticks.forEach((tick, i) => tick.toggleAttribute('data-active', t >= CHAPTER_AT(i)));
        },
      });

      tl.to(
        playhead,
        {
          frame: FRAME_COUNT - 1,
          ease: 'none',
          duration: 8.4,
          onUpdate: () => {
            canvasRef.current?.drawFrame?.(Math.round(playhead.frame));
          },
        },
        0.8
      );
      tl.fromTo('[data-canvas]', { scale: 1.12 }, { scale: 1, ease: 'none', duration: 9.2 }, 0);
      tl.fromTo('[data-progress]', { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 8.4 }, 0.8);
      tl.to('[data-intro]', { autoAlpha: 0, y: -40, duration: 0.6, ease: 'power2.in' }, 0.8);

      chapters.forEach((chapter, i) => {
        const at = CHAPTER_AT(i);
        tl.fromTo(chapter, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.7 }, at);
        if (i < chapters.length - 1) {
          tl.to(chapter, { autoAlpha: 0, y: -50, duration: 0.5, ease: 'power2.in' }, at + 1.6);
        }
      });
      tl.to({}, { duration: 0.6 });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="diferenciais" data-nav="dark" className="relative bg-[#08070B] text-white">
      <div ref={stageRef} className="relative h-[100svh] w-full overflow-hidden">
        <div data-stage-content className="mx-auto grid h-full w-full max-w-[1400px] grid-rows-[1fr_auto] px-6 pt-20 md:px-12 lg:grid-cols-[1fr_1fr] lg:grid-rows-1 lg:pt-0">
          <div className="relative order-2 min-h-[38svh] lg:order-1 lg:min-h-0">
            <div data-intro className="absolute inset-0 flex items-start lg:items-center">
              <Intro className="w-full" />
            </div>
            {differentials.map((item, index) => (
              <div key={item.title} data-chapter className="invisible absolute inset-0 flex items-start opacity-0 lg:items-center">
                <Chapter item={item} index={index} className="w-full" />
              </div>
            ))}
          </div>

          <div className="relative order-1 -mx-6 lg:order-2 lg:mx-0">
            <canvas
              ref={canvasRef}
              data-canvas
              aria-hidden="true"
              className="h-full w-full"
              style={{ WebkitMaskImage: CANVAS_MASK, maskImage: CANVAS_MASK }}
            />
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-6 left-6 right-6 flex items-center gap-4 md:bottom-10 md:left-12 md:right-12">
          <div className="flex gap-3 text-[10px] font-semibold tracking-[0.2em] text-white/30">
            {differentials.map((item, index) => (
              <span key={item.title} data-tick className="transition-colors duration-500 data-[active]:text-[#CDB8F5]">
                0{index + 1}
              </span>
            ))}
          </div>
          <div className="h-px flex-1 bg-white/10">
            <div data-progress className="h-px origin-left scale-x-0 bg-[#CDB8F5]" />
          </div>
        </div>
      </div>
    </section>
  );
};

const DifferentialsSection = () => {
  const [reduced] = useState(prefersReducedMotion);
  return reduced ? <StaticDifferentials /> : <LayerSequence />;
};

export default DifferentialsSection;
