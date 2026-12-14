import React, { useState } from 'react';

interface F1LogoProps {
  compact?: boolean;
  showTagline?: boolean;
  className?: string;
}

const OFFICIAL_LOGO_SRC =
  '/assets/aistudio/WhatsApp_Image_2026-12-14_at_12.47.58_96a85051.jpeg';

export const F1Logo: React.FC<F1LogoProps> = ({
  compact = false,
  showTagline = false,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  if (compact) {
    return (
      <span className={`inline-flex items-center gap-3 select-none ${className}`}>
        {!imgError ? (
          <span className="relative inline-block h-11 w-28 overflow-hidden rounded-sm shrink-0">
            <img
              src={OFFICIAL_LOGO_SRC}
              alt="Logo F1 AUTO CENTER"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 shadow-[inset_0_0_10px_3px_#050505]"
            />
          </span>
        ) : (
          <span className="font-display text-lg font-extrabold italic tracking-wider text-[#ED101B]">
            F1
          </span>
        )}
        <span className="font-display text-lg sm:text-xl font-extrabold italic tracking-wider text-white whitespace-nowrap">
          F1 <span className="text-[#ED101B]">AUTO</span>{' '}
          <span className="text-[#C5C7CC]">CENTER</span>
        </span>
      </span>
    );
  }

  return (
    <div className={`inline-flex flex-col items-start select-none ${className}`}>
      {!imgError ? (
        <div className="relative w-52 sm:w-64 aspect-square overflow-hidden">
          <img
            src={OFFICIAL_LOGO_SRC}
            alt="Logo oficial F1 AUTO CENTER"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center"
          />
          {/* Seamless edge dissolve into dark canvas — zero borders */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 shadow-[inset_0_0_28px_14px_#030304]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#030304] to-transparent"
          />
        </div>
      ) : (
        <span className="font-display text-3xl font-extrabold italic tracking-wider text-white">
          F1 <span className="text-[#ED101B]">AUTO CENTER</span>
        </span>
      )}

      {showTagline && (
        <p className="mt-2 font-display text-xs sm:text-sm font-bold italic tracking-[0.18em] text-[#C5C7CC] uppercase">
          SEU CARRO SEMPRE EM{' '}
          <span className="text-[#ED101B]">BOAS MÃOS</span>
        </p>
      )}
    </div>
  );
};
