import React, { useEffect, useRef } from 'react';
import { ArrowDown, MessageCircle } from 'lucide-react';
import { HERO_SLIDES } from '../data/f1Content';
import { buildWhatsAppUrl } from '../utils/f1Logic';

export const HeroSlider: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const heroVideo = HERO_SLIDES[0];

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.play().catch(() => {
      // Autoplay fallback handled smoothly by poster frame
    });
  }, []);

  return (
    <section
      id="hero"
      aria-label="F1 AUTO CENTER — Apresentação"
      className="relative min-h-[92vh] sm:min-h-[96vh] w-full overflow-hidden bg-[#050505]"
    >
      {/* Single Full-Screen Hero Video — clearly visible and unobstructed */}
      <div className="absolute inset-0 h-full w-full overflow-hidden bg-[#050505]">
        <video
          ref={videoRef}
          src={heroVideo.mediaSrc}
          poster={heroVideo.posterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label={heroVideo.mediaAlt}
          className="h-full w-full object-cover object-center sm:object-[center_35%]"
        />
      </div>

      {/* Light top gradient only for fixed navbar readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#050505]/70 to-transparent"
      />

      {/* Bottom gradient dissolve into #050505 + local text contrast scrim — keeps upper/mid video vivid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#050505] via-[#050505]/72 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(5,5,5,0.78)_0%,rgba(5,5,5,0.34)_48%,transparent_75%)]"
      />

      {/* Writing & Actions anchored cleanly at lower-left so the video facade stays fully apparent */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-36 pb-14 sm:pb-16 min-h-[92vh] sm:min-h-[96vh] flex flex-col justify-end">
        <div className="max-w-3xl">
          <p className="mb-3 flex items-center gap-2.5 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#C5C7CC] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            <span className="inline-block w-6 h-[2px] bg-[#ED101B]" aria-hidden="true" />
            <span>{heroVideo.eyebrow}</span>
          </p>

          <h1 className="font-display font-extrabold italic uppercase tracking-tight leading-[0.96] text-white text-[clamp(2.35rem,5vw,4.5rem)] [text-wrap:balance] drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
            {heroVideo.headlineTop}{' '}
            <span className="text-[#ED101B]">{heroVideo.headlineHighlight}</span>
          </h1>

          <p className="mt-4 max-w-xl text-base sm:text-lg text-[#F3F4F6] leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            {heroVideo.description}
          </p>

          <p className="mt-1.5 text-sm font-medium text-[#C5C7CC] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
            Atendemos Ibaiti e toda a região.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#ED101B] hover:bg-[#c90b15] text-white font-display text-base sm:text-lg font-bold tracking-wider uppercase rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 shadow-[0_12px_36px_-8px_rgba(237,16,27,0.75)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MessageCircle className="w-5 h-5" />
              <span>SOLICITAR ORÇAMENTO</span>
            </a>

            <a
              href="#servicos"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#050505]/65 hover:bg-[#050505]/85 text-white font-display text-base sm:text-lg font-bold tracking-wider uppercase rounded-sm backdrop-blur-md transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED101B]"
            >
              <span>CONHEÇA NOSSOS SERVIÇOS</span>
              <ArrowDown className="w-4 h-4 text-[#ED101B]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
