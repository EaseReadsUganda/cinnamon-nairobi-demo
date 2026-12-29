import React, { useState } from 'react';
import { Utensils } from 'lucide-react';

interface CinnamonLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const CinnamonLogo: React.FC<CinnamonLogoProps> = ({ size = 'md', className = '' }) => {
  const emblemClass =
    size === 'sm'
      ? 'h-8 w-8'
      : size === 'lg'
        ? 'h-12 w-12'
        : 'h-6 w-6 sm:h-8 sm:w-8 md:h-10 md:w-10';
  const wordmarkClass =
    size === 'sm'
      ? 'text-[18px] tracking-[0.2em]'
      : size === 'lg'
        ? 'text-[26px] tracking-[0.22em]'
        : 'text-[13px] tracking-[0.11em] sm:text-[17px] sm:tracking-[0.16em] md:text-[22px] md:tracking-[0.2em]';
  const subtitleClass =
    size === 'md'
      ? 'text-[8px] tracking-[0.07em] sm:text-[9px] sm:tracking-[0.11em] md:text-[10px] md:tracking-[0.14em]'
      : 'text-[10px] tracking-[0.14em]';

  return (
    <span className={`inline-flex items-center gap-1 sm:gap-2 select-none ${className}`}>
      {/* Ornate Botanical Sunburst Crest */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${emblemClass} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cinnamonGoldGrad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F4E2B3" />
            <stop offset="50%" stopColor="#D5B16A" />
            <stop offset="100%" stopColor="#A87E35" />
          </linearGradient>
        </defs>
        <path
          d="M36 16C26 16 19 23.2 19 32C19 40.8 26 48 36 48"
          stroke="url(#cinnamonGoldGrad)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M35 21C28.8 21 24 25.9 24 32C24 38.1 28.8 43 35 43"
          stroke="url(#cinnamonGoldGrad)"
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.75"
        />
        <path d="M32 6C30.2 10.5 31.2 13.5 33 15.2C34.8 13.5 35.8 10.5 34 6C33.5 5 32.5 5 32 6Z" fill="url(#cinnamonGoldGrad)" />
        <path d="M20 9.5C20.5 14 22.8 16.5 25.2 17.5C26 15.2 25.2 12 22.4 8.8C21.5 8 20.2 8.4 20 9.5Z" fill="url(#cinnamonGoldGrad)" />
        <path d="M10.5 17.5C13 21.2 16 22.4 18.6 22.4C18.4 20 16.5 17.2 12.6 15.8C11.4 15.4 10 16.3 10.5 17.5Z" fill="url(#cinnamonGoldGrad)" />
        <path d="M5.5 29.8C9.8 31.8 13 31.4 15.4 30.2C14.2 28 11.2 26.6 6.8 27.6C5.6 27.8 4.8 29.2 5.5 29.8Z" fill="url(#cinnamonGoldGrad)" />
        <path d="M6.8 39.8C11.2 40.2 14.2 38.6 15.6 36.4C13.4 35.2 10 35.2 6 37.6C5 38.2 5.6 39.6 6.8 39.8Z" fill="url(#cinnamonGoldGrad)" />
        <path d="M12.2 49.2C16.2 47.8 18.4 45.2 19 42.6C16.4 42.4 13.2 43.8 10.8 47.4C10.2 48.4 11 49.6 12.2 49.2Z" fill="url(#cinnamonGoldGrad)" />
        <path d="M21.8 56.2C25 53.6 26.2 50.4 25.6 47.8C23.2 48.6 20.6 51.2 19.8 55.2C19.6 56.4 20.8 57 21.8 56.2Z" fill="url(#cinnamonGoldGrad)" />
        <path d="M33 58.5C34.8 54.4 34.4 51.2 32.8 49.2C31 51 30.2 54.2 31.4 58.2C31.8 59.2 32.6 59.4 33 58.5Z" fill="url(#cinnamonGoldGrad)" />
        <circle cx="27.5" cy="11.5" r="1.4" fill="#F4E2B3" />
        <circle cx="15.5" cy="13.5" r="1.3" fill="#F4E2B3" />
        <circle cx="9.2" cy="23.2" r="1.3" fill="#F4E2B3" />
        <circle cx="9.2" cy="43.2" r="1.3" fill="#F4E2B3" />
        <circle cx="16.5" cy="52" r="1.3" fill="#F4E2B3" />
        <circle cx="27.5" cy="54.2" r="1.4" fill="#F4E2B3" />
      </svg>

      <span className="flex flex-col items-start leading-none">
        <span
          className={`font-serif font-normal bg-gradient-to-b from-[#F5E4B8] via-[#D8B46C] to-[#AD8339] bg-clip-text text-transparent ${wordmarkClass}`}
        >
          CINNAMON
        </span>
        <span className={`font-serif italic text-[#D5B16A]/80 mt-0.5 pl-0.5 whitespace-nowrap ${subtitleClass}`}>
          The Flavor of India
        </span>
      </span>
    </span>
  );
};

interface DishImageProps {
  src: string;
  alt: string;
  crop?: 'full' | 'left' | 'right';
  className?: string;
  imgClassName?: string;
}

export const DishImage: React.FC<DishImageProps> = ({
  src,
  alt,
  crop = 'full',
  className = '',
  imgClassName = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#101C3A] via-[#0B142C] to-[#1A2440] text-[#D5B16A]/70 p-4 text-center ${className}`}
      >
        <Utensils className="h-6 w-6 mb-2 opacity-60" />
        <span className="font-serif text-sm text-[#F4E2B3]/80">{alt}</span>
      </div>
    );
  }

  if (crop === 'left' || crop === 'right') {
    return (
      <div className={`relative overflow-hidden bg-[#0B142C] ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={`h-full w-[200%] max-w-none object-cover ${
            crop === 'left' ? 'translate-x-0 object-left' : '-translate-x-1/2 object-right'
          } ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0B142C] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
};
