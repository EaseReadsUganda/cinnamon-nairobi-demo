import React from 'react';
import {
  ArrowRight,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  ShoppingBag,
  Star,
  UtensilsCrossed,
} from 'lucide-react';
import { BRANCH_LOCATIONS, CONTACT, IMAGES } from '../data/restaurantData';
import { CinnamonLogo } from './CinnamonLogo';

interface PrivateDiningAndFooterProps {
  onOpenMenu: () => void;
}

export const PrivateDiningAndFooter: React.FC<PrivateDiningAndFooterProps> = ({
  onOpenMenu,
}) => {
  return (
    <>
      {/* SECTION 9: CATERING & EVENTS ENQUIRY (Exact Elevated Sapphire Card Layout) */}
      <section
        id="catering"
        className="cinnamon-starfield relative overflow-hidden pt-20 pb-14 sm:pt-28 sm:pb-20"
      >
        {/* Subtle Concentric Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 bottom-[-580px] -translate-x-1/2 h-[1000px] w-[1440px] rounded-full border border-[#D5B16A]/[0.055]"
        />

        <div className="relative mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="relative overflow-hidden rounded-[22px] border border-white/[0.08] bg-gradient-to-b from-[#111E3D] via-[#0E1A36] to-[#111E3D] shadow-[0_28px_80px_rgba(0,0,0,0.55)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#3A4D7C]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#D5B16A]/10 blur-3xl"
            />

            {/* Top Framed Peeking Dining Room Strip */}
            <div className="mx-auto max-w-[88%] overflow-hidden rounded-b-xl border-x border-b border-[#D5B16A]/15 h-20 sm:h-28">
              <img
                src={IMAGES.heroInterior}
                alt="Warmly lit Indian restaurant tables prepared for celebrations and events"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover object-bottom opacity-85"
              />
            </div>

            {/* Centered Catering & Events Copy */}
            <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 pt-12 pb-16 sm:px-12 sm:pt-16 sm:pb-20 text-center">
              <div className="mb-5 flex items-center gap-3.5">
                <span className="h-[1px] w-7 bg-[#D5B16A]/70" />
                <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.28em] uppercase text-[#D5B16A]">
                  Catering &amp; Events
                </span>
                <span className="h-[1px] w-7 bg-[#D5B16A]/70" />
              </div>

              <h2 className="font-serif text-[40px] sm:text-[54px] lg:text-[60px] font-light leading-[1.08] text-[#FAF7F0]">
                Celebrate with —
                <br />
                <span className="text-[#D5B16A]">The Flavor of India</span>.
              </h2>

              <p className="mt-6 max-w-[530px] text-[15px] sm:text-[16px] font-light leading-[1.75] text-[#A8B4CA]">
                Planning a family celebration, corporate gathering, or private event in Nairobi?
                Write to our team and we will help curate a generous Indian menu for your occasion.
              </p>

              <div className="mt-10">
                <a
                  href={CONTACT.mailtoCatering}
                  className="btn-gold inline-flex h-[48px] items-center gap-2.5 rounded-full px-9 text-[11px] font-semibold tracking-[0.22em] uppercase whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4E2B3]"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: RESERVE & ORDER CARDS */}
      <section
        id="reserve"
        className="cinnamon-starfield relative overflow-hidden pt-16 pb-28 sm:pt-20 sm:pb-36"
      >
        <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#D5B16A]/85" />
              <span className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#D5B16A]">
                Your Table Awaits
              </span>
            </div>

            <h2 className="font-serif text-[40px] sm:text-[54px] lg:text-[60px] font-light leading-[1.08] text-[#FAF7F0]">
              Two ways to enjoy <span className="text-[#D5B16A]">Cinnamon</span>.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Card 1: Reserve a Table */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#D5B16A]/22 bg-gradient-to-br from-[#111E3E] via-[#0D1732] to-[#0A1328] p-8 sm:p-10 lg:p-12 transition-colors duration-300 hover:border-[#D5B16A]/45">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#D5B16A]">
                    01. Dine With Us
                  </span>
                  <UtensilsCrossed className="h-5 w-5 text-[#D5B16A]/75" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-serif text-[34px] sm:text-[40px] font-light leading-tight text-[#FAF7F0]">
                  Reserve a Table
                </h3>

                <p className="mt-4 max-w-md text-[15px] font-light leading-[1.75] text-[#A4B0C7]">
                  Join us for dine-in across our Nairobi branches or along the SGR route. Send us an
                  email with your preferred branch and party details.
                </p>

                <div className="mt-8 space-y-2.5 border-t border-[#D5B16A]/14 pt-6 text-[13px] text-[#B7C1D6]">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-[#D5B16A] shrink-0" aria-hidden="true" />
                    <span>Capital Centre · Junction Mall · Yaya Centre · SGR Nairobi · SGR Mombasa</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#D5B16A] shrink-0" aria-hidden="true" />
                    <span>{CONTACT.email}</span>
                  </div>
                </div>
              </div>

              <div className="mt-9">
                <a
                  href={CONTACT.mailtoReserve}
                  className="btn-gold inline-flex h-[48px] items-center gap-2.5 rounded-full px-8 text-[11px] font-semibold tracking-[0.22em] uppercase whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4E2B3]"
                >
                  <span>Reserve via Email</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Card 2: Order Delivery */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#D5B16A]/18 bg-gradient-to-br from-[#0F1A36] via-[#0B142C] to-[#091124] p-8 sm:p-10 lg:p-12 transition-colors duration-300 hover:border-[#D5B16A]/42">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#D5B16A]">
                    02. Delivery in Nairobi
                  </span>
                  <ShoppingBag className="h-5 w-5 text-[#D5B16A]/75" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-serif text-[34px] sm:text-[40px] font-light leading-tight text-[#FAF7F0]">
                  Order via Glovo &amp; Uber Eats
                </h3>

                <p className="mt-4 max-w-md text-[15px] font-light leading-[1.75] text-[#A4B0C7]">
                  Enjoy butter chicken, fragrant biryani, smoky tandoori, curries, and freshly
                  baked naan delivered to your doorstep through Glovo and Uber Eats.
                </p>

                <div className="mt-8 space-y-2.5 border-t border-[#D5B16A]/14 pt-6 text-[13px] text-[#B7C1D6]">
                  <div className="flex items-center gap-3">
                    <Star className="h-4 w-4 text-[#D5B16A] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">
                      Rated {CONTACT.uberEatsRating} stars across {CONTACT.uberEatsCount} ratings on Uber Eats
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <ShoppingBag className="h-4 w-4 text-[#D5B16A] shrink-0" aria-hidden="true" />
                    <span>Search &ldquo;Cinnamon&rdquo; on Glovo or Uber Eats</span>
                  </div>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenMenu}
                  className="btn-obsidian inline-flex h-[48px] items-center gap-2.5 rounded-full px-8 text-[11px] font-medium tracking-[0.22em] uppercase whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B16A]"
                >
                  <span>Browse Menu</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#E7CA87]" aria-hidden="true" />
                </button>
                <a
                  href={CONTACT.mailtoOrder}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#E7CA87] hover:text-[#FAF7F0] transition-colors whitespace-nowrap"
                >
                  <span>Email Enquiry</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: LUXURY FOOTER WITH GIANT CINNAMON WORDMARK */}
      <footer className="relative overflow-hidden bg-[#050A18] border-t border-[#D5B16A]/16 pt-20">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <CinnamonLogo size="lg" />
              <p className="mt-5 max-w-xs text-[14px] font-light leading-[1.75] text-[#8E9BB5]">
                Cinnamon – The Flavor of India. Indian restaurant serving Nairobi, Kenya and SGR
                travellers.
              </p>
            </div>

            {/* 5 Locations */}
            <div className="lg:col-span-3">
              <h4 className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#D5B16A]">
                Locations
              </h4>
              <ul className="mt-4 space-y-2 text-[14px] font-light text-[#B7C1D6]">
                {BRANCH_LOCATIONS.map((branch) => (
                  <li key={branch.name}>{branch.name}</li>
                ))}
              </ul>
            </div>

            {/* Delivery & Contact */}
            <div className="lg:col-span-3">
              <h4 className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#D5B16A]">
                Delivery &amp; Contact
              </h4>
              <div className="mt-4 space-y-3 text-[14px] font-light text-[#B7C1D6]">
                <p>Delivery via Glovo &amp; Uber Eats</p>
                <p className="text-[13px] text-[#8E9BB5] tabular-nums">
                  {CONTACT.uberEatsRating} ★ · {CONTACT.uberEatsCount} ratings on Uber Eats
                </p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center gap-2 text-[13px] text-[#E7CA87] hover:text-[#FAF7F0] transition-colors break-all"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{CONTACT.email}</span>
                </a>
                <div>
                  <a
                    href={CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[13px] text-[#E7CA87] hover:text-[#FAF7F0] transition-colors"
                  >
                    <Instagram className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{CONTACT.instagramHandle}</span>
                    <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <h4 className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#D5B16A]">
                Explore
              </h4>
              <ul className="mt-4 space-y-2.5 text-[14px] font-light text-[#B7C1D6]">
                <li>
                  <a href="#story" className="hover:text-[#F4E2B3] transition-colors">
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="#signatures" className="hover:text-[#F4E2B3] transition-colors">
                    Signature Dishes
                  </a>
                </li>
                <li>
                  <a href="#cuisine" className="hover:text-[#F4E2B3] transition-colors">
                    The Cuisine
                  </a>
                </li>
                <li>
                  <a href="#locations" className="hover:text-[#F4E2B3] transition-colors">
                    Locations
                  </a>
                </li>
                <li>
                  <a href="#catering" className="hover:text-[#F4E2B3] transition-colors">
                    Catering &amp; Events
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Quiet Legal & Studio Credit Bar */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-[#D5B16A]/14 py-6 text-[12px] text-[#7A86A0] sm:flex-row">
            <p>Cinnamon – The Flavor of India · Nairobi, Kenya</p>
            <p className="text-[#A8B4CA]">{CONTACT.studioCredit}</p>
          </div>
        </div>

        {/* GIANT FULL-BLEED FOOTER WORDMARK */}
        <div className="relative mt-2 select-none overflow-hidden px-2 pb-2 sm:pb-4">
          <p
            aria-label="CINNAMON"
            className="font-serif text-center font-light leading-[0.86] tracking-[0.06em] sm:tracking-[0.1em] uppercase bg-gradient-to-b from-[#E7CA87]/32 via-[#D5B16A]/18 to-[#050A18] bg-clip-text text-transparent"
            style={{ fontSize: 'clamp(2.75rem, 13.4vw, 15.5rem)' }}
          >
            CINNAMON
          </p>
        </div>
      </footer>
    </>
  );
};
