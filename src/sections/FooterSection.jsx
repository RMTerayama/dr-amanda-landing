import React, { useEffect, useRef } from 'react';
import WhatsAppButton from '../components/WhatsAppButton';
import { siteInfo } from '../data/site';
import { LineReveal, Rise } from '../components/Reveal';
import { gsap, prefersReducedMotion, useGSAP } from '../lib/motion';


const FOOTER_MASK = 'radial-gradient(ellipse 50% 50% at 50% 50%, #000 55%, transparent 100%)';

const footerLinks = [
  { label: 'Início', href: '/' },
  { label: 'Tratamentos', href: '/tratamentos' },
  { label: 'Localização', href: '/localizacao' },
  { label: 'Contato', href: '/contato' },
];

const FooterSection = () => {
  const ref = useRef(null);
  const videoRef = useRef(null);

  // O vídeo do dente só roda enquanto o rodapé está na tela (economiza bateria e dados).
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    if (prefersReducedMotion()) {
      video.removeAttribute('autoplay');
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { rootMargin: '200px 0px' });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        '[data-footer-word]',
        { xPercent: 18 },
        { xPercent: -12, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom bottom', scrub: true } }
      );
      // O dente desce do escuro e cresce conforme o rodapé se abre.
      gsap.fromTo(
        '[data-footer-tooth]',
        { yPercent: -18, scale: 0.78, autoAlpha: 0 },
        {
          yPercent: 0,
          scale: 1,
          autoAlpha: 1,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'top 10%', scrub: true },
        }
      );
    },
    { scope: ref }
  );

  return (
    <footer ref={ref} data-nav="dark" className="relative flex min-h-[86vh] w-full flex-col justify-between overflow-hidden bg-[#08070B] text-white">
      <div data-footer-word className="absolute -right-[10%] top-[10%] select-none overflow-hidden font-serif text-[38vw] italic font-light leading-none text-white/[0.04] pointer-events-none">
        Miyuki
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-grow flex-col justify-center px-6 py-20 md:px-12">
        <div
          data-footer-tooth
          className="pointer-events-none mx-auto -mb-4 h-[24vh] max-h-[440px] min-h-[170px] w-auto md:-mb-10 md:h-[40vh]"
          aria-hidden="true"
        >
          <video
            ref={videoRef}
            className="mx-auto h-full w-auto"
            style={{ WebkitMaskImage: FOOTER_MASK, maskImage: FOOTER_MASK }}
            poster="/video/dente-luz.webp"
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
          >
            <source src="/video/dente-luz.webm" type="video/webm" />
            <source src="/video/dente-luz.mp4" type="video/mp4" />
          </video>
        </div>
        <Rise
          className="relative mx-auto max-w-4xl text-center"
        >
          <span className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.24em] text-white/40">
            Agendamento
          </span>
          <LineReveal
            as="h2"
            text="O primeiro passo é entender o que o seu sorriso precisa."
            className="block text-4xl font-light leading-[1.04] tracking-tight sm:text-5xl md:text-7xl"
          />
          <p className="mx-auto mt-7 max-w-2xl text-sm font-light leading-relaxed text-neutral-400 md:text-base">
            Agende uma avaliação em Três Lagoas e receba um plano claro para cuidar
            da estética, função e saúde do seu sorriso.
          </p>

          <WhatsAppButton
            className="mt-10"
            magnetic
            variant="light"
            message="Olá, Dra. Amanda! Gostaria de agendar uma avaliação odontológica."
          >
            Agendar avaliação
          </WhatsAppButton>
        </Rise>
      </div>

      <div className="relative z-10 mt-auto w-full border-t border-white/10">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center justify-between gap-5 px-6 py-8 md:flex-row md:px-12">
          <div className="text-center text-[10px] font-light uppercase tracking-widest text-neutral-500 md:text-left">
            © {new Date().getFullYear()} {siteInfo.clinicName}. {siteInfo.addressLine}. {siteInfo.phoneDisplay}.
            <span className="mt-2 block">
              Desenvolvido por{' '}
              <a
                href="https://nexlanding.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-300 underline underline-offset-4 transition-colors duration-300 hover:text-white"
              >
                NexLanding
              </a>
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-x-7 gap-y-3">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 transition-colors duration-300 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteInfo.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 transition-colors duration-300 hover:text-white"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;

