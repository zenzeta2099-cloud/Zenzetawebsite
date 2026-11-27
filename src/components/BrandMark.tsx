import React, { useState } from 'react';

interface BrandMarkProps {
  className?: string;
  alt?: string;
}

const LOGO_SRC = '/assets/aistudio/a_clean_high_resolution_graphic_transparency_logo_a90823fa.png';

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'h-8 w-auto',
  alt = 'ZenZeta Technology logo',
}) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <svg
        viewBox="0 0 44 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label={alt}
      >
        <defs>
          <linearGradient id="zz-silver" x1="0" y1="0" x2="44" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="50%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
          <linearGradient id="zz-blue" x1="12" y1="2" x2="38" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        <path d="M4 5H27L12 22H26L22 27H2L17 10H3L4 5Z" fill="url(#zz-silver)" />
        <path d="M17 5H41L25 22H40L36 27H15L31 10H16L17 5Z" fill="url(#zz-blue)" fillOpacity="0.92" />
      </svg>
    );
  }

  return (
    <img
      src={LOGO_SRC}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`${className} object-contain select-none`}
    />
  );
};
