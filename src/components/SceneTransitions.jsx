import { gsap, prefersReducedMotion, useGSAP } from '../lib/motion';

// Pares [cena que sai, cena que entra]. A que entra sobe por cima com os cantos
// arredondados se achatando; a que sai fica para trás, recua e escurece.
const PAIRS = [
  ['#diferenciais [data-stage-content]', '#quem-sou-eu'],
  ['#avaliacoes > div', '#testimonials'],
  ['#testimonials > div', '#duvidas'],
  ['#localizacao > div', 'footer'],
];

const SceneTransitions = () => {
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const isMobile = window.innerWidth < 768;
    const radius = isMobile ? 28 : 56;

    PAIRS.forEach(([outSel, inSel]) => {
      const out = document.querySelector(outSel);
      const incoming = document.querySelector(inSel);
      if (!out || !incoming) return;

      incoming.style.position = 'relative';
      incoming.style.zIndex = '2';
      // Sobrepõe a borda da cena anterior para os cantos revelarem a cor dela.
      incoming.style.marginTop = `-${radius}px`;
      incoming.classList.add('scene-in');

      gsap.fromTo(
        incoming,
        { borderTopLeftRadius: radius, borderTopRightRadius: radius },
        {
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
          ease: 'none',
          scrollTrigger: { trigger: incoming, start: 'top bottom', end: 'top top', scrub: true },
        }
      );

      gsap.fromTo(
        out,
        { yPercent: 0, scale: 1, autoAlpha: 1 },
        {
          yPercent: isMobile ? 8 : 18,
          scale: 0.94,
          autoAlpha: 0.15,
          ease: 'none',
          transformOrigin: '50% 100%',
          immediateRender: false,
          scrollTrigger: { trigger: incoming, start: 'top bottom', end: 'top top', scrub: true },
        }
      );
    });
  });

  return null;
};

export default SceneTransitions;
