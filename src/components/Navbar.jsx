import React, { useEffect, useRef, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { CalendarCheck, Menu, X } from 'lucide-react';
import logoImg from '../assets/logo.webp';
import { buildWhatsAppUrl } from '../data/site';

const smoothCurve = [0.22, 1, 0.36, 1];

const navLinks = [
  { label: 'Início', href: '/' },
  { label: 'Quem sou eu', href: '/#quem-sou-eu' },
  { label: 'Tratamentos', href: '/#services' },
  { label: 'Avaliações', href: '/#avaliacoes' },
  { label: 'Localização', href: '/#localizacao' },
  { label: 'Contato', href: '/contato' },
];

// Seção visível -> link do menu que fica marcado.
const SECTION_TO_LINK = {
  hero: '/',
  diferenciais: '/',
  'quem-sou-eu': '/#quem-sou-eu',
  services: '/#services',
  avaliacoes: '/#avaliacoes',
  testimonials: '/#avaliacoes',
  localizacao: '/#localizacao',
};

const Navbar = ({ currentPath = '/' }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [section, setSection] = useState('');
  const menuButtonRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    // A barra troca de tom conforme a seção que passa por baixo dela (escura ou clara).
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 32);
      const under = document
        .elementsFromPoint(window.innerWidth / 2, 40)
        .find((el) => !headerRef.current?.contains(el));
      setDark(Boolean(under?.closest('[data-nav="dark"]')));
      const probe = window.innerHeight * 0.45;
      let current = '';
      document.querySelectorAll('main section[id]').forEach((el) => {
        if (el.getBoundingClientRect().top <= probe) current = el.id;
      });
      setSection(SECTION_TO_LINK[current] ?? 'nenhum');
    };
    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    const late = window.setTimeout(update, 400);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.clearTimeout(late);
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [currentPath]);

  const onDark = dark && !menuOpen;
  const isActive = (href) =>
    currentPath === '/' ? href === (section || '/') : currentPath === href;

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <Motion.header
      ref={headerRef}
      className="fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-4 md:px-6 md:pt-5"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: smoothCurve, delay: 0.1 }}
    >
      <nav
        className="relative flex w-full max-w-[1400px] items-center justify-between rounded-full px-4 py-3 transition-all duration-700 md:px-6"
        style={{
          background:
            scrolled || menuOpen
              ? onDark
                ? 'rgba(14,11,18,0.55)'
                : 'rgba(255,255,255,0.82)'
              : 'rgba(255,255,255,0)',
          backdropFilter: scrolled || menuOpen ? 'blur(20px)' : 'blur(0px)',
          boxShadow:
            scrolled || menuOpen
              ? onDark
                ? '0 0 0 1px rgba(255,255,255,0.08)'
                : '0 4px 30px rgba(0,0,0,0.05), 0 0 0 1px rgba(0,0,0,0.05)'
              : 'none',
        }}
        aria-label="Navegação principal"
      >
        <a href="/" className="flex shrink-0 items-center" aria-label="Ir para o início">
          <img
            src={logoImg}
            alt="Dra. Amanda Miyuki - Odontologia Estética"
            decoding="async"
            className="h-10 w-auto object-contain md:h-12"
          />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);

            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={[
                    'text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300',
                    onDark
                      ? active
                        ? 'text-white'
                        : 'text-white/55 hover:text-white'
                      : active
                        ? 'text-black'
                        : 'text-neutral-500 hover:text-black',
                  ].join(' ')}
                  aria-current={active ? 'page' : undefined}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={buildWhatsAppUrl('Olá, Dra. Amanda! Gostaria de agendar uma avaliação odontológica.')}
            target="_blank"
            rel="noopener noreferrer"
            className={[
              'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] transition-all duration-500',
              onDark ? 'bg-white text-black hover:bg-[#CDB8F5]' : 'bg-black text-white hover:bg-[#5700B0]',
            ].join(' ')}
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Agendar
          </a>
        </div>

        <button
          type="button"
          className={[
            'inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 md:hidden',
            onDark
              ? 'border-white/15 bg-white/10 text-white'
              : 'border-black/10 bg-white/70 text-black hover:border-[#5700B0] hover:text-[#5700B0]',
          ].join(' ')}
          ref={menuButtonRef}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {menuOpen && (
          <div id="menu-mobile" className="absolute left-0 right-0 top-[calc(100%+10px)] rounded-lg border border-black/5 bg-white p-3 shadow-[0_20px_60px_rgba(0,0,0,0.08)] md:hidden">
            <ul className="grid gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);

                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={[
                        'block rounded-lg px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300',
                        active
                          ? 'bg-[#5700B0]/10 text-[#5700B0]'
                          : 'text-neutral-600 hover:bg-neutral-50 hover:text-black',
                      ].join(' ')}
                      aria-current={active ? 'page' : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href={buildWhatsAppUrl('Olá, Dra. Amanda! Gostaria de agendar uma avaliação odontológica.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-black px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-500 hover:bg-[#5700B0]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Agendar pelo WhatsApp
            </a>
          </div>
        )}
      </nav>
    </Motion.header>
  );
};

export default Navbar;

