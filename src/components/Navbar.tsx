import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/f1Content';
import { buildWhatsAppUrl } from '../utils/f1Logic';
import { F1Logo } from './F1Logo';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleMobileNav = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-gradient-to-b from-[#050505]/95 via-[#050505]/85 to-transparent backdrop-blur-md py-3'
            : 'bg-gradient-to-b from-[#050505]/85 via-[#050505]/40 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark only */}
          <a
            href="#hero"
            aria-label="F1 AUTO CENTER — Voltar ao início"
            className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED101B] rounded"
          >
            <F1Logo compact />
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#C5C7CC]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-white transition-colors duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED101B] rounded"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#ED101B] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary action + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-white bg-[#ED101B] hover:bg-[#c90b15] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 shadow-[0_6px_24px_-6px_rgba(237,16,27,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Solicitar Orçamento
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:text-[#ED101B] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED101B]"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#050505]/98 via-[#0B0607]/98 to-[#050505] backdrop-blur-xl"
          onClick={handleMobileNav}
        />

        <nav
          aria-label="Menu mobile"
          className={`relative z-10 h-full flex flex-col justify-between px-7 pt-24 pb-10 transition-transform duration-300 ${
            mobileOpen ? 'translate-y-0' : '-translate-y-4'
          }`}
        >
          <div className="flex flex-col gap-6">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileNav}
                className="flex items-baseline gap-4 font-display text-3xl font-bold tracking-wide text-white hover:text-[#ED101B] transition-colors"
              >
                <span className="font-telemetry text-xs text-[#ED101B]">
                  0{idx + 1}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-4 pt-8 bg-gradient-to-t from-[#120708]/80 to-transparent -mx-7 px-7 pb-4">
            <p className="text-sm text-[#C5C7CC]">
              Avenida Alice Pereira Goulart · Ibaiti – PR
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleMobileNav}
              className="inline-flex items-center justify-center w-full py-4 px-6 bg-[#ED101B] hover:bg-[#c90b15] text-white font-display text-lg font-bold tracking-wider uppercase rounded-sm transition-colors"
            >
              Solicitar Orçamento no WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </>
  );
};
