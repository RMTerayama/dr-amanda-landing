import React, { useRef } from 'react';
import { ClipboardCheck, MessageCircle, SearchCheck } from 'lucide-react';
import { LineReveal, Rise } from '../components/Reveal';
import { gsap, prefersReducedMotion, useGSAP } from '../lib/motion';

const steps = [
  {
    title: 'Você conta o que deseja melhorar',
    description:
      'Pelo WhatsApp ou na consulta, você explica se busca estética, dor, bruxismo, restauração, implante ou outro cuidado.',
    label: 'Primeiro contato',
  },
  {
    title: 'A avaliação identifica o caminho',
    description:
      'A Dra. Amanda avalia saúde bucal, mordida, função e objetivos estéticos antes de indicar qualquer procedimento.',
    label: 'Diagnóstico',
  },
  {
    title: 'Você recebe um plano claro',
    description:
      'O tratamento é apresentado por etapas, com orientação sobre prioridades, cuidados e expectativa de resultado.',
    label: 'Plano de cuidado',
  },
];

const iconSet = [MessageCircle, SearchCheck, ClipboardCheck];

const TestimonialsSection = () => {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // A linha do processo se desenha com o scroll e recua ao voltar.
      gsap.fromTo(
        '[data-steps-line]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '[data-steps]', start: 'top 70%', end: 'bottom 60%', scrub: true },
        }
      );
      gsap.utils.toArray('[data-step]').forEach((step) => {
        gsap.fromTo(
          step.querySelector('[data-step-dot]'),
          { backgroundColor: '#08070B', color: 'rgba(255,255,255,0.35)', borderColor: 'rgba(255,255,255,0.15)' },
          {
            backgroundColor: '#CDB8F5',
            color: '#08070B',
            borderColor: '#CDB8F5',
            ease: 'none',
            scrollTrigger: { trigger: step, start: 'top 68%', end: 'top 58%', scrub: true },
          }
        );
        gsap.fromTo(step.querySelector('[data-step-body]'), { autoAlpha: 0.25, x: 30 }, {
          autoAlpha: 1,
          x: 0,
          ease: 'none',
          scrollTrigger: { trigger: step, start: 'top 85%', end: 'top 55%', scrub: true },
        });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="testimonials" data-nav="dark" className="relative w-full overflow-hidden bg-[#08070B] px-6 py-24 text-white md:px-12 md:py-36">
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] gap-16 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <div className="lg:sticky lg:top-32">
          <Rise as="span" className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#CDB8F5]/70 md:text-xs">
            Como funciona a avaliação
          </Rise>
          <LineReveal
            as="h2"
            text="Da primeira mensagem ao plano de tratamento."
            className="block max-w-3xl text-4xl font-light leading-[1.05] tracking-tight md:text-6xl"
          />
          <Rise as="p" className="mt-7 max-w-xl text-sm font-light leading-relaxed text-white/60 md:text-base" delay={0.15}>
            A consulta segue uma ordem simples: entender sua queixa, examinar o que
            influencia o resultado e só então conversar sobre possibilidades reais
            de tratamento.
          </Rise>
        </div>

        <ol data-steps className="relative">
          <span className="absolute bottom-0 left-[19px] top-0 w-px bg-white/10" aria-hidden="true" />
          <span data-steps-line className="absolute bottom-0 left-[19px] top-0 w-px origin-top bg-[#CDB8F5]" aria-hidden="true" />
          {steps.map((step, index) => {
            const Icon = iconSet[index] || MessageCircle;

            return (
              <li key={step.title} data-step className="relative pb-20 pl-16 last:pb-0 md:pl-20">
                <span
                  data-step-dot
                  className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#08070B] text-white/40"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div data-step-body>
                  <span className="mb-4 block text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">
                    0{index + 1} / {step.label}
                  </span>
                  <h3 className="text-3xl font-light leading-tight tracking-tight text-white md:text-5xl">
                    {step.title}
                  </h3>
                  <p className="mt-5 max-w-2xl text-sm font-light leading-relaxed text-white/65 md:text-lg">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default TestimonialsSection;
