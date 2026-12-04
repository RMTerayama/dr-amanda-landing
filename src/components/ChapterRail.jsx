import React, { useEffect, useRef, useState } from 'react';
import { scrollToTarget } from '../lib/motion';

// Fio condutor da página: mostra em que capítulo o visitante está e o quanto já percorreu.
const chapters = [
  { id: 'hero', label: 'Início' },
  { id: 'diferenciais', label: 'Diferenciais da clínica' },
  { id: 'quem-sou-eu', label: 'Quem sou eu' },
  { id: 'services', label: 'Tratamentos' },
  { id: 'avaliacoes', label: 'Avaliações' },
  { id: 'testimonials', label: 'Como funciona a avaliação' },
  { id: 'duvidas', label: 'Dúvidas frequentes' },
  { id: 'localizacao', label: 'Localização' },
];

const ChapterRail = () => {
  const [active, setActive] = useState(0);
  const [flash, setFlash] = useState(false);
  const barRef = useRef(null);
  const mobileBarRef = useRef(null);
  const lastRef = useRef(-1);
  const flashTimer = useRef(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleY(${progress})`;
      if (mobileBarRef.current) mobileBarRef.current.style.transform = `scaleX(${progress})`;
      const probe = window.innerHeight * 0.45;
      let current = 0;
      chapters.forEach((chapter, index) => {
        const el = document.getElementById(chapter.id);
        if (el && el.getBoundingClientRect().top <= probe) current = index;
      });
      if (current !== lastRef.current) {
        lastRef.current = current;
        setActive(current);
        // O nome do capítulo aparece por um instante e some para não cobrir o conteúdo.
        setFlash(true);
        window.clearTimeout(flashTimer.current);
        flashTimer.current = window.setTimeout(() => setFlash(false), 1600);
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(flashTimer.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] lg:hidden" aria-hidden="true">
        <div ref={mobileBarRef} className="h-full origin-left scale-x-0 bg-[#B79CF0]" />
      </div>

      <nav
        aria-label="Capítulos da página"
        className="chapter-rail fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 mix-blend-difference lg:block"
      >
        <div className="absolute bottom-0 right-[5px] top-0 w-px bg-white/25" aria-hidden="true">
          <div ref={barRef} className="h-full w-px origin-top scale-y-0 bg-white" />
        </div>
        <ol className="relative flex flex-col items-end gap-5">
          {chapters.map((chapter, index) => {
            const isActive = index === active;
            return (
              <li key={chapter.id} className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById(chapter.id);
                    if (el) scrollToTarget(el);
                  }}
                  className="group flex items-center justify-end gap-3 text-white"
                  aria-current={isActive ? 'step' : undefined}
                >
                  <span
                    className={[
                      'whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.22em] transition-all duration-500',
                      isActive && flash
                        ? 'translate-x-0 opacity-100'
                        : 'translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-80 group-focus-visible:opacity-80',
                    ].join(' ')}
                  >
                    {chapter.label}
                  </span>
                  <span
                    className={[
                      'block h-[11px] w-[11px] rounded-full border border-white transition-all duration-500',
                      isActive ? 'scale-100 bg-white' : 'scale-[0.55] bg-transparent group-hover:scale-75',
                    ].join(' ')}
                  />
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
};

export default ChapterRail;
