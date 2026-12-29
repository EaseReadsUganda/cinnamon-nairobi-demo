import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { CONTACT, IMAGES } from '../data/restaurantData';

interface HeroSectionProps {
  onOpenMenu: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenMenu }) => {
  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#070E20] px-5 sm:px-6 pt-24 pb-28 sm:pb-24"
    >
      {/* Full-Bleed Interior Backdrop Photograph */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={IMAGES.heroInterior}
          alt="Cinnamon Nairobi Indian restaurant dining room with navy velvet banquettes, hanging brass lanterns, and warm ambient lighting"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
        {/* Measured Luxury Vignette Scrim ensuring crisp text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070E20]/72 via-[#070E20]/42 to-[#070E20]/96" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 55% at 50% 48%, rgba(7, 14, 32, 0.25) 0%, rgba(7, 14, 32, 0.72) 100%)',
          }}
        />
      </div>

      {/* Central Hero Content Stack */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        {/* Eyebrow with Flanking Gold Hairlines */}
        <div className="mb-4 sm:mb-5 flex items-center justify-center gap-3 sm:gap-4 max-w-full">
          <span className="h-[1px] w-5 sm:w-10 shrink-0 bg-gradient-to-r from-transparent to-[#D5B16A]" />
          <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.22em] sm:tracking-[0.34em] uppercase text-[#DFC286] whitespace-nowrap">
            The Flavor of India · Nairobi
          </span>
          <span className="h-[1px] w-5 sm:w-10 shrink-0 bg-gradient-to-l from-transparent to-[#D5B16A]" />
        </div>

        {/* Monumental Editorial Serif Wordmark */}
        <h1 className="font-serif text-[56px] sm:text-[92px] lg:text-[118px] font-light leading-[0.95] tracking-[0.02em] text-[#FAF7F0] drop-shadow-[0_6px_32px_rgba(0,0,0,0.55)]">
          Cinnamon
        </h1>

        {/* Refined Subtitle */}
        <p className="mt-5 sm:mt-6 max-w-[560px] text-[14.5px] sm:text-[17px] font-light leading-[1.7] tracking-[0.01em] text-[#D7DCE7]">
          The Flavor of India in Nairobi, Kenya — serving rich butter chicken, fragrant biryani,
          smoky tandoori, aromatic curries, and warm naan across five locations.
        </p>

        {/* Primary Action Row */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onOpenMenu}
            className="btn-obsidian inline-flex h-[46px] sm:h-[48px] items-center justify-center rounded-full px-6 sm:px-8 text-[10.5px] sm:text-[11px] font-medium tracking-[0.2em] sm:tracking-[0.22em] uppercase whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B16A]"
          >
            View Menu
          </button>

          <a
            href={CONTACT.mailtoReserve}
            className="btn-gold inline-flex h-[46px] sm:h-[48px] items-center justify-center gap-2 sm:gap-2.5 rounded-full px-6 sm:px-8 text-[10.5px] sm:text-[11px] font-semibold tracking-[0.2em] sm:tracking-[0.22em] uppercase whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4E2B3]"
          >
            <span>Reserve a Table</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Bottom Center Scroll Cue */}
      <a
        href="#story"
        className="group absolute bottom-7 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-3 text-[#B6C0D4] transition-colors hover:text-[#F4E2B3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B16A] rounded-md px-2 py-1"
      >
        <span className="text-[10px] font-medium tracking-[0.34em] uppercase whitespace-nowrap">
          Discover Cinnamon
        </span>
        <span className="block h-10 w-[1px] bg-gradient-to-b from-[#D5B16A] via-[#D5B16A]/60 to-transparent animate-scroll-hairline" />
      </a>
    </section>
  );
};
