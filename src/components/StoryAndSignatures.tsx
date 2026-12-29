import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CONTACT,
  IMAGES,
  MARQUEE_PHRASES,
  MenuCategoryId,
  SIGNATURE_DISHES,
} from '../data/restaurantData';
import { DishImage } from './CinnamonLogo';

interface StoryAndSignaturesProps {
  onOpenMenuCategory: (category: MenuCategoryId) => void;
}

export const StoryAndSignatures: React.FC<StoryAndSignaturesProps> = ({
  onOpenMenuCategory,
}) => {
  return (
    <>
      {/* SECTION 2: OUR STORY */}
      <section
        id="story"
        className="cinnamon-starfield relative overflow-hidden py-24 sm:py-32 lg:py-36 border-t border-[#D5B16A]/10"
      >
        {/* Subtle Decorative Concentric Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 h-[680px] w-[680px] rounded-full border border-[#D5B16A]/[0.05]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-1/2 -translate-y-1/2 h-[480px] w-[480px] rounded-full border border-[#D5B16A]/[0.06]"
        />

        <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Narrative Left Column */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#D5B16A]/80" />
                <span className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#D5B16A]">
                  Our Story
                </span>
              </div>

              <h2 className="font-serif text-[40px] sm:text-[52px] lg:text-[58px] font-light leading-[1.08] tracking-[0.01em] text-[#FAF7F0]">
                The Flavor of India,{' '}
                <span className="text-[#D5B16A]">served in Nairobi</span>.
              </h2>

              <p className="mt-7 text-[15px] sm:text-[16px] font-light leading-[1.8] text-[#B7C1D6]">
                At <em className="font-serif italic text-[#F4E2B3] text-[18px]">Cinnamon</em>,
                every meal is an invitation to enjoy classic Indian cuisine — from velvety butter
                chicken and aromatic curries to fragrant biryani, smoky tandoori grills, and warm
                naan straight from the clay oven.
              </p>

              <p className="mt-4 text-[15px] sm:text-[16px] font-light leading-[1.8] text-[#9EAAC2]">
                Whether you are gathering with family at Capital Centre, Junction Mall, or Yaya
                Centre, dining along the SGR route in Nairobi and Mombasa, or ordering at home via
                Glovo and Uber Eats, Cinnamon brings vibrant Indian dining closer to your table.
              </p>

              {/* Editorial Craft Notes (unboxed, hairline separated) */}
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#D5B16A]/18 pt-7">
                <div>
                  <p className="font-serif text-[22px] text-[#E7CA87]">Tandoori</p>
                  <p className="mt-1 text-[12px] font-light leading-relaxed text-[#95A2BC]">
                    Smoky clay-oven grills and warm freshly baked naan
                  </p>
                </div>
                <div>
                  <p className="font-serif text-[22px] text-[#E7CA87]">Curries</p>
                  <p className="mt-1 text-[12px] font-light leading-relaxed text-[#95A2BC]">
                    Butter chicken, fragrant biryani, and rich vegetarian dals
                  </p>
                </div>
                <div>
                  <p className="font-serif text-[22px] text-[#E7CA87]">5 Branches</p>
                  <p className="mt-1 text-[12px] font-light leading-relaxed text-[#95A2BC]">
                    Across Nairobi malls plus SGR Nairobi &amp; SGR Mombasa
                  </p>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a
                  href={CONTACT.mailtoReserve}
                  className="btn-gold inline-flex h-[46px] items-center gap-2 rounded-full px-7 text-[11px] font-semibold tracking-[0.2em] uppercase whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4E2B3]"
                >
                  <span>Reserve a Table</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="#locations"
                  className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.18em] uppercase text-[#E7CA87] transition-colors hover:text-[#FAF7F0] whitespace-nowrap"
                >
                  <span>View 5 Locations</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Framed Photography Composition Right Column */}
            <div className="relative lg:col-span-6 flex flex-col">
              <div className="relative flex-1 min-h-[380px] sm:min-h-[480px] rounded-2xl overflow-hidden border border-[#D5B16A]/20 bg-[#0D1833] shadow-[0_24px_64px_rgba(0,0,0,0.5)]">
                <DishImage
                  src={IMAGES.tandooriGrills}
                  alt="Smoky tandoori platter with spiced skewers and fresh mint chutney at Cinnamon"
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070E20]/85 via-transparent to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#DFC286]">
                      The Flavor of India
                    </p>
                    <p className="mt-1 font-serif text-[24px] sm:text-[26px] font-light text-[#FAF7F0]">
                      Aromatic spices, tandoori smoke, and warm naan.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SIGNATURE DISHES (No Prices) */}
      <section
        id="signatures"
        className="relative bg-[#070E20] py-24 sm:py-28 lg:py-32 border-t border-[#D5B16A]/10"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#D5B16A]/80" />
                <span className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#D5B16A]">
                  Signature Dishes
                </span>
              </div>
              <h2 className="font-serif text-[38px] sm:text-[50px] font-light leading-[1.08] text-[#FAF7F0]">
                Indian favourites for the <span className="text-[#D5B16A]">center of the table</span>.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenMenuCategory('curries')}
              className="inline-flex items-center gap-2.5 self-start md:self-auto text-[11px] font-medium tracking-[0.22em] uppercase text-[#E7CA87] transition-colors hover:text-[#FAF7F0] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B16A] rounded px-1 py-1"
            >
              <span>Explore Full Menu</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* 3-Column Signature Dish Cards */}
          <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
            {SIGNATURE_DISHES.map((dish) => (
              <article
                key={dish.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#D5B16A]/15 bg-[#0C1630]/80 transition-all duration-300 hover:-translate-y-1 hover:border-[#D5B16A]/38"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <DishImage
                    src={dish.image || IMAGES.royalCurry}
                    alt={dish.name}
                    crop={dish.crop}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-[12px] text-[#9EAAC2] truncate">{dish.subtitle}</p>

                  <h3 className="mt-2.5 font-serif text-[26px] font-normal leading-snug text-[#FAF7F0]">
                    {dish.name}
                  </h3>

                  <p className="mt-3 flex-1 text-[14px] font-light leading-[1.7] text-[#A4B0C7]">
                    {dish.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#D5B16A]/14 pt-5">
                    <span className="text-[12px] text-[#8E9BB5]">
                      Dine-In · Glovo · Uber Eats
                    </span>

                    <button
                      type="button"
                      onClick={() => onOpenMenuCategory(dish.category)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#D5B16A]/35 px-4 text-[11px] font-medium tracking-[0.16em] uppercase text-[#F4E2B3] whitespace-nowrap transition-colors hover:bg-[#D5B16A]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B16A]"
                    >
                      <span>View Dishes</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: LUSTROUS GOLD MARQUEE */}
      <div
        aria-label="Cinnamon culinary highlights"
        className="relative overflow-hidden border-y border-[#F4E2B3]/40 bg-gradient-to-r from-[#BA9043] via-[#EAD08E] to-[#BA9043] py-4 text-[#081024]"
      >
        <div className="animate-cinnamon-marquee flex items-center">
          {[0, 1].map((dupIndex) => (
            <div key={dupIndex} className="flex shrink-0 items-center" aria-hidden={dupIndex === 1}>
              {MARQUEE_PHRASES.map((phrase) => (
                <div key={`${dupIndex}-${phrase}`} className="flex items-center">
                  <span className="px-7 font-serif text-[17px] sm:text-[19px] font-semibold tracking-[0.22em] uppercase whitespace-nowrap">
                    {phrase}
                  </span>
                  <span className="text-[13px] opacity-75" aria-hidden="true">
                    ✦
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
