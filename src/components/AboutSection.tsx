import React, { useState } from 'react';
import { ArrowRight, Wrench } from 'lucide-react';
import { RevealBlock } from './RevealBlock';

export const AboutSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#050505] via-[#0E0D0F] to-[#050505] py-20 sm:py-28"
    >
      {/* Subtle crimson racing ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-[#ED101B]/14 blur-[140px]"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Edge-dissolved workshop photograph (no square border) */}
          <RevealBlock className="lg:col-span-7 relative min-h-[300px] sm:min-h-[420px] lg:min-h-[460px] overflow-hidden">
            {!imgError ? (
              <img
                src="/src/assets/images/f1_workshop_about_1797272403192.jpg"
                alt="Interior da oficina automotiva F1 AUTO CENTER com iluminação vermelha e veículo em manutenção"
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => setImgError(true)}
                className="w-full h-full lg:h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#171717] via-[#0B0B0D] to-[#050505] flex flex-col items-center justify-center p-8 text-center">
                <Wrench className="w-10 h-10 text-[#ED101B] mb-3" />
                <span className="font-display text-xl font-bold uppercase text-white">
                  F1 AUTO CENTER — Estrutura Automotiva
                </span>
              </div>
            )}

            {/* Multi-directional edge dissolve so photo melts into background without borders */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08080A] via-transparent to-[#0D0C0E]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/80"
            />
          </RevealBlock>

          {/* Right: Editorial Copy */}
          <RevealBlock
            delayMs={100}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <p className="mb-3 flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#C5C7CC]">
              <span className="inline-block w-6 h-[2px] bg-[#ED101B]" aria-hidden="true" />
              <span>Sobre a F1 AUTO CENTER</span>
            </p>

            <h2
              id="sobre-heading"
              className="font-display font-extrabold italic uppercase tracking-tight leading-[1.02] text-white text-[clamp(2rem,3.6vw,3.15rem)] [text-wrap:balance]"
            >
              PERFORMANCE, CUIDADO E{' '}
              <span className="text-[#ED101B]">CONFIANÇA</span> EM CADA DETALHE.
            </h2>

            <div className="mt-6 space-y-4 text-base text-[#D1D5DB] leading-relaxed">
              <p>
                Na F1 AUTO CENTER, seu veículo recebe a atenção que merece. Trabalhamos com
                soluções automotivas para cuidar da manutenção, segurança e desempenho do seu
                carro.
              </p>
              <p>
                Oferecemos diferentes serviços em um só lugar, proporcionando praticidade e mais
                tranquilidade para quem precisa manter seu veículo em excelentes condições.
              </p>
              <p className="font-semibold text-white">
                Atendemos Ibaiti e toda a região.
              </p>
            </div>

            <div className="mt-8">
              <a
                href="#servicos"
                className="group inline-flex items-center gap-3 font-display text-base font-bold tracking-wider uppercase text-white hover:text-[#ED101B] transition-colors whitespace-nowrap"
              >
                <span>Ver todos os serviços</span>
                <ArrowRight className="w-4 h-4 text-[#ED101B] group-hover:translate-x-1 transition-transform duration-200" />
              </a>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
};
