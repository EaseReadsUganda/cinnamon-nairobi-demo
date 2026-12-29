import React, { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { CONTACT } from '../data/restaurantData';
import { CinnamonLogo } from './CinnamonLogo';

interface HeaderProps {
  onOpenNav: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenNav }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-gradient-to-b from-[#17161B]/92 via-[#121626]/90 to-[#0A1226]/86 backdrop-blur-md border-b border-[#D5B16A]/18 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
          : 'bg-gradient-to-b from-[#070E20]/80 via-[#070E20]/35 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-[68px] sm:h-[78px] md:h-[82px] max-w-[1440px] items-center justify-between gap-1.5 sm:gap-4 px-3 sm:px-6 lg:px-12">
        {/* Left Zone: Staggered Gold Hamburger + MENU */}
        <div className="flex shrink-0 sm:flex-1 items-center justify-start">
          <button
            type="button"
            onClick={onOpenNav}
            aria-label="Open navigation menu"
            className="group inline-flex min-h-[44px] items-center gap-1.5 sm:gap-3 rounded-full py-2 pr-1 sm:pr-3 text-[#F5F1E8] transition-colors hover:text-[#F4E2B3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B16A]"
          >
            <span className="flex flex-col gap-[4px] sm:gap-[5px] w-4 sm:w-6" aria-hidden="true">
              <span className="block h-[1.5px] w-4 sm:w-6 bg-gradient-to-r from-[#E7CA87] to-[#BD9449] transition-transform duration-200 group-hover:translate-x-0.5" />
              <span className="block h-[1.5px] w-3 sm:w-4 bg-gradient-to-r from-[#E7CA87] to-[#BD9449] transition-all duration-200 group-hover:w-3.5 sm:group-hover:w-5" />
              <span className="block h-[1.5px] w-2 sm:w-2.5 bg-gradient-to-r from-[#E7CA87] to-[#BD9449] transition-all duration-200 group-hover:w-3 sm:group-hover:w-4" />
            </span>
            <span className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.14em] sm:tracking-[0.26em] uppercase whitespace-nowrap">
              Menu
            </span>
          </button>
        </div>

        {/* Center Zone: Cinnamon Ornate Emblem & Wordmark */}
        <div className="flex shrink-0 items-center justify-center">
          <a
            href="#top"
            aria-label="Cinnamon — Back to top"
            className="rounded-lg py-1 px-0.5 sm:px-2 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B16A]"
          >
            <CinnamonLogo size="md" />
          </a>
        </div>

        {/* Right Zone: ORDER + RESERVE */}
        <div className="flex shrink-0 sm:flex-1 items-center justify-end gap-1.5 sm:gap-2.5 md:gap-3">
          <a
            href="#reserve"
            className="btn-obsidian inline-flex h-[36px] sm:h-[40px] items-center justify-center gap-1 sm:gap-1.5 rounded-full px-2.5 sm:px-4 md:px-5 text-[9.5px] sm:text-[11px] font-medium tracking-[0.12em] sm:tracking-[0.2em] uppercase whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B16A]"
          >
            <span>Order</span>
            <ExternalLink className="hidden sm:inline-block h-3 w-3 opacity-80" aria-hidden="true" />
          </a>

          <a
            href={CONTACT.mailtoReserve}
            className="btn-gold inline-flex h-[36px] sm:h-[40px] items-center justify-center gap-1 sm:gap-1.5 rounded-full px-3 sm:px-5 md:px-6 text-[9.5px] sm:text-[11px] font-semibold tracking-[0.12em] sm:tracking-[0.2em] uppercase whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4E2B3]"
          >
            <span>Reserve</span>
            <ExternalLink className="hidden sm:inline-block h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
};
