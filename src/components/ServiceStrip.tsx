import React from 'react';
import {
  Compass,
  Disc,
  Droplets,
  Settings,
  Snowflake,
  CircleDot,
  Wrench,
} from 'lucide-react';
import { SERVICES } from '../data/f1Content';

const STRIP_ICONS: Record<string, React.ReactNode> = {
  'manutencao-automotiva': <Wrench className="w-4 h-4 text-[#C5C7CC]" />,
  freios: <Disc className="w-4 h-4 text-[#C5C7CC]" />,
  'troca-de-oleo': <Droplets className="w-4 h-4 text-[#C5C7CC]" />,
  pneus: <CircleDot className="w-4 h-4 text-[#C5C7CC]" />,
  'alinhamento-balanceamento': <Compass className="w-4 h-4 text-[#C5C7CC]" />,
  'ar-condicionado': <Snowflake className="w-4 h-4 text-[#C5C7CC]" />,
  'servicos-gerais': <Settings className="w-4 h-4 text-[#C5C7CC]" />,
};

export const ServiceStrip: React.FC = () => {
  const repeatedItems = [...SERVICES, ...SERVICES];

  return (
    <section
      aria-label="Faixa de serviços F1 AUTO CENTER"
      className="relative overflow-hidden bg-gradient-to-b from-[#050505] via-[#120709] to-[#050505] py-7"
    >
      {/* Subtle racing red horizon glow in center — zero borders */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-14 bg-gradient-to-r from-transparent via-[#ED101B]/12 to-transparent blur-xl"
      />

      <div className="relative flex w-max animate-f1-marquee">
        {repeatedItems.map((service, idx) => (
          <a
            key={`${service.id}-${idx}`}
            href={`#servico-${service.id}`}
            className="group inline-flex items-center gap-3.5 px-6 py-2 whitespace-nowrap shrink-0 transition-opacity hover:opacity-100 opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED101B] rounded"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-sm bg-gradient-to-br from-[#232428] to-[#111113] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] group-hover:scale-110 transition-transform duration-200">
              {STRIP_ICONS[service.id]}
            </span>

            <span className="font-display text-base sm:text-lg font-bold tracking-wider uppercase text-white group-hover:text-[#ED101B] transition-colors">
              {service.stripLabel}
            </span>

            {/* Red slanted racing separator */}
            <span
              aria-hidden="true"
              className="ml-4 inline-block w-[3px] h-5 bg-[#ED101B] -skew-x-[22deg]"
            />
          </a>
        ))}
      </div>
    </section>
  );
};
