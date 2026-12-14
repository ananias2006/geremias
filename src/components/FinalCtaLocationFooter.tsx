import React, { useState } from 'react';
import { MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { COMPANY_INFO, NAV_LINKS, SERVICES } from '../data/f1Content';
import { RevealBlock } from './RevealBlock';
import {
  buildWhatsAppUrl,
  MAPS_EMBED_URL,
  MAPS_SHORT_URL,
  WHATSAPP_DISPLAY,
} from '../utils/f1Logic';
import { F1Logo } from './F1Logo';

export const FinalCtaLocationFooter: React.FC = () => {
  const [facadeError, setFacadeError] = useState(false);

  return (
    <>
      {/* 8. CHAMADA FINAL */}
      <section
        id="chamada-final"
        aria-labelledby="chamada-final-heading"
        className="relative overflow-hidden bg-[#050505] py-28 sm:py-36"
      >
        <div className="absolute inset-0">
          {!facadeError && (
            <img
              src="/assets/images/f1-night-poster.jpg"
              alt="Fachada iluminada F1 AUTO CENTER à noite"
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setFacadeError(true)}
              className="h-full w-full object-cover object-center opacity-35"
            />
          )}
          {/* Radial and vertical black dissolves (no hard edges) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(237,16,27,0.16),rgba(5,5,5,0.92)_68%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#050505] to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] to-transparent"
          />
        </div>

        <RevealBlock className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#C5C7CC]">
            <span>F1 AUTO CENTER · Ibaiti e Região</span>
          </p>

          <h2
            id="chamada-final-heading"
            className="font-display font-extrabold italic uppercase tracking-tight leading-[0.98] text-white text-[clamp(2.35rem,5vw,4.35rem)] [text-wrap:balance]"
          >
            SEU CARRO MERECE O MELHOR{' '}
            <span className="text-[#ED101B]">CUIDADO.</span>
          </h2>

          <p className="mt-5 text-base sm:text-xl text-[#E5E7EB] max-w-2xl mx-auto">
            Entre em contato com a F1 AUTO CENTER e solicite seu orçamento.
          </p>

          <div className="mt-9">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-9 py-5 bg-[#ED101B] hover:bg-[#c90b15] text-white font-display text-lg sm:text-xl font-bold tracking-wider uppercase rounded-sm transition-all duration-200 whitespace-nowrap shadow-[0_16px_44px_-8px_rgba(237,16,27,0.75)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MessageCircle className="w-6 h-6" />
              <span>CHAMAR NO WHATSAPP</span>
            </a>
          </div>
        </RevealBlock>
      </section>

      {/* 9. LOCALIZAÇÃO E CONTATO */}
      <section
        id="localizacao"
        aria-labelledby="localizacao-heading"
        className="relative overflow-hidden bg-gradient-to-b from-[#050505] via-[#0B0B0D] to-[#030304] py-20 sm:py-28"
      >
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Contact details */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="mb-3 flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#C5C7CC]">
                <span className="inline-block w-6 h-[2px] bg-[#ED101B]" aria-hidden="true" />
                <span>Localização e Contato</span>
              </p>

              <h2
                id="localizacao-heading"
                className="font-display font-extrabold italic uppercase tracking-tight leading-[1.02] text-white text-[clamp(2rem,3.6vw,3.15rem)] [text-wrap:balance]"
              >
                ENCONTRE A{' '}
                <span className="text-[#ED101B]">F1 AUTO CENTER.</span>
              </h2>

              <dl className="mt-8 space-y-5 text-sm sm:text-base">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-widest text-[#C5C7CC]/75">
                    Empresa
                  </dt>
                  <dd className="mt-1 font-display text-xl font-bold tracking-wide text-white">
                    {COMPANY_INFO.name}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-widest text-[#C5C7CC]/75">
                    Endereço
                  </dt>
                  <dd className="mt-1 flex items-start gap-2.5 text-[#E5E7EB]">
                    <MapPin className="w-5 h-5 text-[#ED101B] shrink-0 mt-0.5" />
                    <span>{COMPANY_INFO.address}</span>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-widest text-[#C5C7CC]/75">
                    Área de atendimento
                  </dt>
                  <dd className="mt-1 text-[#E5E7EB]">{COMPANY_INFO.serviceArea}</dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-widest text-[#C5C7CC]/75">
                    WhatsApp
                  </dt>
                  <dd className="mt-1 flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#ED101B] shrink-0" />
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-telemetry text-lg font-semibold text-white hover:text-[#ED101B] transition-colors"
                    >
                      {WHATSAPP_DISPLAY}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={MAPS_SHORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-white/10 hover:bg-white/18 text-white font-display text-base font-bold tracking-wider uppercase rounded-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED101B]"
                >
                  <Navigation className="w-4 h-4 text-[#ED101B]" />
                  <span>COMO CHEGAR</span>
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#ED101B] hover:bg-[#c90b15] text-white font-display text-base font-bold tracking-wider uppercase rounded-sm transition-colors whitespace-nowrap shadow-[0_10px_28px_-8px_rgba(237,16,27,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>FALAR PELO WHATSAPP</span>
                </a>
              </div>
            </div>

            {/* Interactive Embedded Google Map — edge-blended with zero borders */}
            <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[420px] overflow-hidden bg-[#0E0F12]">
              <iframe
                title="Mapa da localização da F1 AUTO CENTER em Ibaiti - PR"
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180"
              />
              {/* Subtle vignette blending map into obsidian canvas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 shadow-[inset_0_0_48px_20px_#050505]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 10. RODAPÉ PREMIUM */}
      <footer className="relative bg-gradient-to-b from-[#030304] to-[#000000] pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
            {/* Brand column */}
            <div className="md:col-span-4 space-y-4">
              <F1Logo showTagline />
              <p className="text-sm text-[#C5C7CC] max-w-xs leading-relaxed">
                {COMPANY_INFO.tagline} Manutenção automotiva, pneus e serviços gerais em{' '}
                {COMPANY_INFO.shortLocation}.
              </p>
            </div>

            {/* Nav links */}
            <div className="md:col-span-2">
              <h3 className="font-display text-sm font-bold tracking-[0.16em] uppercase text-white mb-4">
                Navegação
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C5C7CC]">
                <li>
                  <a href="#hero" className="hover:text-[#ED101B] transition-colors">
                    Início
                  </a>
                </li>
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-[#ED101B] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services summary */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-bold tracking-[0.16em] uppercase text-white mb-4">
                Serviços
              </h3>
              <ul className="space-y-2 text-sm text-[#C5C7CC]">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href={`#servico-${service.id}`}
                      className="hover:text-white transition-colors"
                    >
                      {service.stripLabel}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct contact */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="font-display text-sm font-bold tracking-[0.16em] uppercase text-white mb-4">
                Atendimento
              </h3>
              <p className="text-sm text-[#C5C7CC]">{COMPANY_INFO.address}</p>
              <p className="text-sm text-[#C5C7CC]">
                Localização: <strong className="text-white">{COMPANY_INFO.shortLocation}</strong>
              </p>
              <p className="text-sm">
                <span className="text-[#C5C7CC]">WhatsApp: </span>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-telemetry font-semibold text-white hover:text-[#ED101B] transition-colors"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </p>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C5C7CC]/75">
            <p>© 2026 F1 AUTO CENTER. Todos os direitos reservados.</p>
            <p>Ibaiti – Paraná · Manutenção Automotiva, Pneus e Serviços Gerais</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA — compact to stay well under mobile 15% sticky cap */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a F1 AUTO CENTER pelo WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-[#050505] font-display text-sm sm:text-base font-extrabold tracking-wider uppercase shadow-[0_12px_32px_rgba(0,0,0,0.65)] transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
};
