import React, { useRef } from 'react';
import { HeartHandshake, Sparkles } from 'lucide-react';
import amandaCor from '../assets/amanda-cor.webp';
import { siteInfo } from '../data/site';
import { LineReveal, Rise } from '../components/Reveal';
import { gsap, prefersReducedMotion, useGSAP } from '../lib/motion';

const AboutSection = () => {
  const portraitRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // Entra subindo de dentro do marfim e acompanha o scroll com um leve parallax.
      gsap.fromTo(
        '[data-about-img]',
        { yPercent: 14, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: portraitRef.current, start: 'top 85%', once: true } }
      );
      gsap.fromTo(
        portraitRef.current,
        { yPercent: 4 },
        { yPercent: -4, ease: 'none', scrollTrigger: { trigger: portraitRef.current, start: 'top bottom', end: 'bottom top', scrub: true } }
      );
    },
    { scope: portraitRef }
  );

  return (
  <section id="quem-sou-eu" aria-labelledby="about-title" className="bg-[#F6F0E9] px-6 py-24 text-neutral-950 md:px-12 md:py-36">
    <div className="mx-auto grid w-full max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-24">
      <div className="relative mx-auto w-full max-w-md lg:sticky lg:top-24 lg:max-w-none">
        {/* Sem moldura: o fundo branco da foto se funde ao marfim (multiply) e a base dissolve. */}
        <div ref={portraitRef} className="about-portrait relative bg-[#F6F0E9]">
          <img
            data-about-img
            src={amandaCor}
            alt="Dra. Amanda Miyuki em clínica odontológica"
            width="1122"
            height="1402"
            loading="lazy"
            decoding="async"
            className="w-full mix-blend-multiply"
          />
        </div>
        <Rise className="mt-7 flex items-start gap-3" delay={0.3}>
          <Sparkles className="mt-1 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
          <p className="font-serif text-2xl italic leading-snug text-neutral-800">Estética com naturalidade, saúde e função.</p>
        </Rise>
      </div>

      <div className="lg:pt-16">
        <Rise as="span" className="text-label text-brand-600">Quem sou eu</Rise>
        <LineReveal
          as="h2"
          id="about-title"
          text="Olá, eu sou a Amanda Miyuki Terayama."
          className="mt-5 block max-w-3xl font-serif text-[2.6rem] font-medium leading-[1.02] tracking-tight text-neutral-950 md:text-7xl"
        />
        <Rise className="mt-12 max-w-2xl space-y-6 text-base leading-relaxed text-neutral-600 md:text-lg" stagger={0.12} y={30}>
          <p>Sou cirurgiã-dentista formada pela UNESP de Araçatuba desde 2019 e tenho o privilégio de exercer uma profissão que escolhi por verdadeira paixão. Sou casada, mãe do Arthur e cresci em Três Lagoas, cidade onde construí minha história e onde hoje tenho a alegria de cuidar de tantas pessoas.</p>
          <p>Desde o início da faculdade, sempre fui encantada pela anatomia dental. Os detalhes, a harmonia e a beleza de cada sorriso despertaram em mim um interesse que, com o tempo, se transformou em uma paixão pela odontologia estética.</p>
          <p>Acredito que cada paciente carrega uma história única. Por isso, faço questão de receber cada pessoa com atenção, respeito e acolhimento, entendendo seus desejos e expectativas antes de qualquer tratamento.</p>
          <p className="font-serif text-2xl leading-snug text-neutral-900 md:text-3xl">Meu maior propósito é transformar sorrisos de forma natural, preservando a saúde, a função e a individualidade de cada paciente. Nada me realiza mais do que ver alguém voltar a sorrir com confiança e felicidade.</p>
        </Rise>
        <Rise className="mt-12 flex items-center gap-3 border-t border-neutral-300/70 pt-6 text-sm text-neutral-700">
          <HeartHandshake className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
          <span>Cirurgiã-dentista · {siteInfo.cro} · Três Lagoas, MS</span>
        </Rise>
      </div>
    </div>
  </section>
  );
};

export default AboutSection;
