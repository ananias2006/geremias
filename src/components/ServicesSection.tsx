import React, { useState } from 'react';
import { MessageCircle, Snowflake, Wrench } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/f1Content';
import { RevealBlock } from './RevealBlock';
import {
  buildWhatsAppUrl,
  filterServicesByCategory,
  type ServiceCategory,
  type ServiceItem,
} from '../utils/f1Logic';

const ClimateTurbineVisual: React.FC = () => (
  <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#17191D] via-[#0B0C0F] to-[#050505] flex items-center justify-center">
    {/* Soft ambient light */}
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(197,199,204,0.16),transparent_60%)]"
    />
    <div
      aria-hidden="true"
      className="absolute -right-8 -top-8 w-44 h-44 rounded-full bg-[#ED101B]/18 blur-3xl"
    />

    <svg
      viewBox="0 0 320 220"
      className="w-full h-full max-w-[300px] p-6 transition-transform duration-500 group-hover:scale-105"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="turbine-silver" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#C5C7CC" />
          <stop offset="100%" stopColor="#4B4E54" />
        </linearGradient>
        <linearGradient id="turbine-red" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ED101B" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#ED101B" />
          <stop offset="100%" stopColor="#C5C7CC" />
        </linearGradient>
      </defs>

      {/* Outer precision bezel */}
      <circle
        cx="160"
        cy="104"
        r="74"
        fill="#0A0B0D"
        stroke="url(#turbine-silver)"
        strokeWidth="3"
      />
      <circle
        cx="160"
        cy="104"
        r="62"
        fill="none"
        stroke="url(#turbine-red)"
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />

      {/* Turbine vanes */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <line
          key={deg}
          x1="160"
          y1="104"
          x2={160 + Math.cos((deg * Math.PI) / 180) * 56}
          y2={104 + Math.sin((deg * Math.PI) / 180) * 56}
          stroke="#C5C7CC"
          strokeOpacity="0.45"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ))}

      {/* Inner metallic hub */}
      <circle
        cx="160"
        cy="104"
        r="24"
        fill="#141519"
        stroke="url(#turbine-silver)"
        strokeWidth="2.5"
      />
      <circle cx="160" cy="104" r="6" fill="#ED101B" />

      {/* Airflow streaks */}
      <path
        d="M 42 82 Q 86 78 104 94"
        fill="none"
        stroke="#C5C7CC"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M 28 104 Q 76 104 96 104"
        fill="none"
        stroke="#ED101B"
        strokeOpacity="0.85"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M 42 126 Q 86 130 104 114"
        fill="none"
        stroke="#C5C7CC"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>

    <Snowflake
      aria-hidden="true"
      className="absolute top-5 right-5 w-5 h-5 text-[#C5C7CC]/60"
    />
  </div>
);

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
  wide?: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index, wide = false }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <RevealBlock
      as="article"
      id={`servico-${service.id}`}
      delayMs={Math.min(index * 55, 280)}
      className={`group relative overflow-hidden bg-gradient-to-b from-[#131417] via-[#0B0B0D] to-[#060607] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
        wide ? 'md:col-span-2 lg:col-span-2' : ''
      }`}
    >
      {/* Visual container */}
      <div className="relative w-full h-56 sm:h-60 overflow-hidden">
        {service.visualType === 'climate-turbine' ? (
          <ClimateTurbineVisual />
        ) : service.image && !imgError ? (
          <img
            src={service.image}
            alt={service.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#1B1C20] via-[#0F1012] to-[#060607] flex flex-col items-center justify-center p-6 text-center">
            <Wrench className="w-8 h-8 text-[#ED101B] mb-2" />
            <span className="font-display text-sm font-bold uppercase tracking-wider text-[#C5C7CC]">
              {service.title}
            </span>
          </div>
        )}

        {/* Seamless dark bottom dissolve into card body */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/30 to-transparent"
        />

        {/* Subtle metallic index in top-left */}
        <span className="absolute top-4 left-5 font-telemetry text-xs font-semibold tracking-widest text-[#C5C7CC] bg-[#050505]/70 backdrop-blur-sm px-2.5 py-1 rounded-sm">
          {service.number}
        </span>
      </div>

      {/* Text & Action */}
      <div className="relative px-6 pb-7 pt-2 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display text-2xl sm:text-[1.65rem] font-extrabold italic uppercase tracking-wide text-white group-hover:text-[#ED101B] transition-colors duration-200">
            {service.number} — {service.title}
          </h3>
          <p className="mt-2.5 text-sm sm:text-[15px] text-[#C5C7CC] leading-relaxed">
            {service.description}
          </p>
        </div>

        <div className="mt-6">
          <a
            href={buildWhatsAppUrl(service.title)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Solicitar atendimento para ${service.title} pelo WhatsApp`}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1B1C20] hover:bg-[#ED101B] text-white text-xs font-bold tracking-wider uppercase rounded-sm transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED101B]"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#ED101B] group-hover:text-white transition-colors" />
            <span>Solicitar pelo WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Bottom hover racing light line — soft gradient glow, not a hard border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#ED101B] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
    </RevealBlock>
  );
};

export const ServicesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const visibleServices = filterServicesByCategory(SERVICES, activeCategory);

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#050505] via-[#0B0B0D] to-[#050505] bg-carbon-weave py-20 sm:py-28"
    >
      {/* Top & bottom seamless gradient masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#050505] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505] to-transparent"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="mb-3 flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#C5C7CC]">
              <span className="inline-block w-6 h-[2px] bg-[#ED101B]" aria-hidden="true" />
              <span>Nossos Serviços</span>
            </p>
            <h2
              id="servicos-heading"
              className="font-display font-extrabold italic uppercase tracking-tight leading-[1.0] text-white text-[clamp(2.1rem,4vw,3.4rem)] [text-wrap:balance]"
            >
              TUDO PARA SEU CARRO EM UM SÓ{' '}
              <span className="text-[#ED101B]">LUGAR.</span>
            </h2>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filtrar serviços por categoria"
            className="flex flex-wrap items-center gap-2 bg-[#111215]/90 p-1.5 rounded-sm"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs font-bold tracking-wider uppercase rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED101B] ${
                    isSelected
                      ? 'bg-[#ED101B] text-white'
                      : 'text-[#C5C7CC] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Grid (asymmetric featured first card when showing all) */}
        <div
          data-testid="services-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visibleServices.map((service, idx) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={idx}
              wide={activeCategory === 'all' && idx === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
