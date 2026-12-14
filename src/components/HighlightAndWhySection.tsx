import React, { useState } from 'react';
import { Layers, MapPin, MessageCircle, ShieldCheck, Wrench } from 'lucide-react';
import { WHY_CHOOSE_PILLARS, type PillarItem } from '../data/f1Content';
import { buildWhatsAppUrl } from '../utils/f1Logic';
import { RevealBlock } from './RevealBlock';

const PILLAR_ICONS: Record<PillarItem['iconKey'], React.ReactNode> = {
  services: <Wrench className="w-6 h-6 text-[#ED101B]" />,
  location: <MapPin className="w-6 h-6 text-[#ED101B]" />,
  'all-in-one': <Layers className="w-6 h-6 text-[#ED101B]" />,
  safety: <ShieldCheck className="w-6 h-6 text-[#ED101B]" />,
};

export const HighlightAndWhySection: React.FC = () => {
  const [motionImgError, setMotionImgError] = useState(false);

  return (
    <>
      {/* SEÇÃO DE DESTAQUE — Carro esportivo em movimento */}
      <section
        id="destaque"
        aria-labelledby="destaque-heading"
        className="relative overflow-hidden bg-[#050505] py-28 sm:py-36"
      >
        <div className="absolute inset-0">
          {!motionImgError ? (
            <img
              src="/src/assets/images/f1_sportscar_motion_1797272403109.jpg"
              alt="Carro esportivo em velocidade na pista ao entardecer"
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setMotionImgError(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-r from-[#050505] via-[#1B090C] to-[#050505]" />
          )}

          {/* Measured dark scrims + seamless top & bottom gradient fades (zero borders) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/72 to-[#050505]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#050505] to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#050505] to-transparent"
          />
        </div>

        <RevealBlock className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="mb-3 flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#C5C7CC]">
              <span className="inline-block w-6 h-[2px] bg-[#ED101B]" aria-hidden="true" />
              <span>Manutenção Preventiva</span>
            </p>

            <h2
              id="destaque-heading"
              className="font-display font-extrabold italic uppercase tracking-tight leading-[1.0] text-white text-[clamp(2.2rem,4.4vw,3.8rem)] [text-wrap:balance]"
            >
              NA ESTRADA, SUA SEGURANÇA VEM{' '}
              <span className="text-[#ED101B]">PRIMEIRO.</span>
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[#E5E7EB] leading-relaxed">
              Não espere um pequeno problema se transformar em uma grande preocupação.
              Mantenha a manutenção do seu veículo em dia e conte com a F1 AUTO CENTER.
            </p>

            <div className="mt-8">
              <a
                href={buildWhatsAppUrl('Atendimento Geral / Revisão')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#ED101B] hover:bg-[#c90b15] text-white font-display text-base sm:text-lg font-bold tracking-wider uppercase rounded-sm transition-all duration-200 whitespace-nowrap shadow-[0_12px_34px_-8px_rgba(237,16,27,0.65)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="w-5 h-5" />
                <span>FALE COM NOSSA EQUIPE</span>
              </a>
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* POR QUE ESCOLHER A F1 AUTO CENTER? */}
      <section
        id="diferenciais"
        aria-labelledby="diferenciais-heading"
        className="relative overflow-hidden bg-gradient-to-b from-[#050505] via-[#120709] to-[#050505] py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-[640px] rounded-full bg-[#ED101B]/12 blur-[140px]"
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="mb-3 flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#C5C7CC]">
              <span className="inline-block w-6 h-[2px] bg-[#ED101B]" aria-hidden="true" />
              <span>Diferenciais</span>
            </p>
            <h2
              id="diferenciais-heading"
              className="font-display font-extrabold italic uppercase tracking-tight leading-[1.02] text-white text-[clamp(2rem,3.8vw,3.25rem)] [text-wrap:balance]"
            >
              POR QUE ESCOLHER A{' '}
              <span className="text-[#ED101B]">F1 AUTO CENTER?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
              <RevealBlock
                key={pillar.number}
                delayMs={idx * 75}
                className="group relative p-7 bg-gradient-to-b from-[#17171A]/90 via-[#0E0E10]/90 to-[#070708]/95 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-sm bg-gradient-to-br from-[#232428] to-[#111215] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                    {PILLAR_ICONS[pillar.iconKey]}
                  </span>
                  <span className="font-telemetry text-xs tracking-widest text-[#C5C7CC]/65">
                    {pillar.number}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-white leading-snug">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-sm text-[#C5C7CC] leading-relaxed">
                  {pillar.detail}
                </p>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#ED101B] to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-300"
                />
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
