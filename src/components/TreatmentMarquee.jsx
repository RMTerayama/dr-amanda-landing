import React, { useRef } from 'react';
import { treatmentCategories } from '../data/site';
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from '../lib/motion';

const titles = treatmentCategories.map((category) => category.title);

const Row = ({ direction, italic }) => (
  <div data-row={direction} className="flex w-max whitespace-nowrap will-change-transform">
    {[0, 1].map((copy) => (
      <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1 ? 'true' : undefined}>
        {titles.map((title) => (
          <span key={title} className="flex items-center">
            <span
              className={[
                'px-6 text-5xl leading-none tracking-tight md:px-10 md:text-8xl',
                italic ? 'font-serif italic text-brand-600' : 'font-light text-neutral-950',
              ].join(' ')}
            >
              {title}
            </span>
            <span className="h-2 w-2 rounded-full bg-brand-600/40" />
          </span>
        ))}
      </div>
    ))}
  </div>
);

// Faixa contínua com as especialidades; acelera com a velocidade do scroll e inverte ao subir.
const TreatmentMarquee = () => {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const loops = ['left', 'right'].map((direction) => {
        const row = ref.current.querySelector(`[data-row="${direction}"]`);
        const from = direction === 'left' ? 0 : -50;
        return gsap.fromTo(row, { xPercent: from }, { xPercent: from - 50 * (direction === 'left' ? 1 : -1), duration: 40, ease: 'none', repeat: -1 });
      });

      let direction = 1;
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          direction = self.direction;
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 300, 6);
          loops.forEach((loop) => {
            gsap.to(loop, { timeScale: boost * direction, duration: 0.2, overwrite: true });
            gsap.to(loop, { timeScale: direction, duration: 1.2, delay: 0.2, ease: 'power2.out' });
          });
        },
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} aria-label="Especialidades" className="overflow-hidden bg-[#F6F0E9] py-10 md:py-16">
      <div className="space-y-4 md:space-y-6">
        <Row direction="left" />
        <Row direction="right" italic />
      </div>
    </section>
  );
};

export default TreatmentMarquee;
