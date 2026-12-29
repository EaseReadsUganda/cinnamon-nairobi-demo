import React from 'react';
import { ArrowRight, ExternalLink, MapPin, Maximize2, Star } from 'lucide-react';
import {
  BRANCH_LOCATIONS,
  CONTACT,
  GALLERY_ITEMS,
  GalleryItem,
  IMAGES,
  MENU_CATEGORIES,
  MenuCategoryId,
  VERIFIED_HIGHLIGHTS,
} from '../data/restaurantData';
import { DishImage } from './CinnamonLogo';

interface CuisineAndSocialProofProps {
  onSelectCategory: (category: MenuCategoryId) => void;
  onSelectGalleryItem: (item: GalleryItem) => void;
}

export const CuisineAndSocialProof: React.FC<CuisineAndSocialProofProps> = ({
  onSelectCategory,
  onSelectGalleryItem,
}) => {
  return (
    <>
      {/* SECTION 5: THE CUISINE (Exact 6-Column Reference Layout) */}
      <section
        id="cuisine"
        className="cinnamon-starfield relative overflow-hidden pt-24 pb-24 sm:pt-32 sm:pb-28"
      >
        {/* Faint Architectural Concentric Arcs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 bottom-[-540px] -translate-x-1/2 h-[980px] w-[1400px] rounded-full border border-[#D5B16A]/[0.055]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 bottom-[-460px] -translate-x-1/2 h-[820px] w-[1160px] rounded-full border border-[#D5B16A]/[0.045]"
        />

        <div className="relative mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-12">
          {/* Eyebrow + Serif Headline + Intro */}
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#D5B16A]/85" />
              <span className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#D5B16A]">
                The Cuisine
              </span>
            </div>

            <h2 className="font-serif text-[40px] sm:text-[54px] lg:text-[60px] font-light leading-[1.08] text-[#FAF7F0]">
              Explore the menu,{' '}
              <span className="text-[#D5B16A]">course by course</span>.
            </h2>

            <p className="mt-6 max-w-[560px] text-[15px] sm:text-[16px] font-light leading-[1.75] text-[#A8B4CA]">
              From smoky tandoori grills and butter chicken to fragrant biryani, warm naan,
              vegetarian curries, and refreshing drinks.
            </p>
          </div>

          {/* 6-Column Horizontal Course Grid */}
          <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-6">
            {MENU_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className="group flex flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B16A] rounded-2xl p-1 transition-transform duration-200 hover:-translate-y-1.5"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition-colors duration-300 group-hover:border-[#D5B16A]/55">
                  <DishImage
                    src={category.image}
                    alt={category.title}
                    crop={category.crop}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.07]"
                  />
                </div>

                <h3 className="mt-5 font-serif text-[21px] sm:text-[22px] font-normal leading-tight text-[#FAF7F0] transition-colors group-hover:text-[#F4E2B3]">
                  {category.title}
                </h3>

                <p className="mt-2 max-w-[190px] text-[12px] font-light leading-[1.55] text-[#8E9BB5]">
                  {category.description}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => onSelectCategory('curries')}
              className="btn-obsidian inline-flex h-[46px] items-center gap-2.5 rounded-full px-8 text-[11px] font-medium tracking-[0.22em] uppercase whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B16A]"
            >
              <span>Browse Menu Categories</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#E7CA87]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Atmospheric Full-Bleed Culinary Interlude Band */}
      <div className="relative h-[240px] sm:h-[320px] w-full overflow-hidden border-y border-[#D5B16A]/18 bg-[#060B1A]">
        <img
          src={IMAGES.tandooriGrills}
          alt="Cinnamon table spread featuring tandoori skewers and fresh chutneys"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070E20]/90 via-[#070E20]/45 to-[#070E20]/90" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#DFC286]">
            The Flavor of India
          </span>
          <p className="mt-3 max-w-2xl font-serif text-[28px] sm:text-[38px] font-light italic leading-snug text-[#FAF7F0]">
            &ldquo;Rich curries, smoky tandoori, fragrant biryani, and warm naan — made to be shared.&rdquo;
          </p>
        </div>
      </div>

      {/* SECTION 6: VERIFIED RATING & REACH HIGHLIGHTS (Real Facts Only) */}
      <section
        id="rating"
        className="relative bg-[#070E20] py-20 sm:py-24 border-b border-[#D5B16A]/12"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-2 gap-y-10 gap-x-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#D5B16A]/18">
            {VERIFIED_HIGHLIGHTS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center text-center lg:px-8"
              >
                <span className="font-serif text-[44px] sm:text-[54px] font-light leading-none text-[#E7CA87] tabular-nums">
                  {stat.value}
                </span>
                <span className="mt-3 text-[13px] font-medium tracking-[0.14em] uppercase text-[#FAF7F0]">
                  {stat.label}
                </span>
                <span className="mt-1.5 max-w-[230px] text-[12px] font-light leading-relaxed text-[#8E9BB5]">
                  {stat.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: ATMOSPHERIC GALLERY */}
      <section
        id="gallery"
        className="cinnamon-starfield relative py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#D5B16A]/85" />
                <span className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#D5B16A]">
                  The Experience
                </span>
              </div>
              <h2 className="font-serif text-[38px] sm:text-[52px] font-light leading-[1.08] text-[#FAF7F0]">
                A closer look at <span className="text-[#D5B16A]">Cinnamon</span>.
              </h2>
            </div>
            <p className="max-w-sm text-[14px] font-light leading-relaxed text-[#9EAAC2]">
              Warm hospitality, vibrant Indian dishes, and welcoming spaces across Nairobi. Select
              any frame to view closer.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4 md:auto-rows-[220px]">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectGalleryItem(item)}
                className={`group relative overflow-hidden rounded-2xl border border-[#D5B16A]/15 bg-[#0C1630] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B16A] min-h-[220px] ${item.span}`}
              >
                <DishImage
                  src={item.image}
                  alt={item.title}
                  crop={item.crop}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.06]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070E20]/88 via-[#070E20]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#070E20]/65 text-[#F4E2B3] opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </div>

                <div className="absolute bottom-0 inset-x-0 p-5">
                  <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#DFC286]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-serif text-[22px] font-normal text-[#FAF7F0]">
                    {item.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: FIVE LOCATIONS & UBER EATS / GLOVO DELIVERY (Replaces fabricated reviews) */}
      <section
        id="locations"
        className="relative bg-[#070E20] py-24 sm:py-28 border-t border-[#D5B16A]/10"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#D5B16A]/85" />
                <span className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#D5B16A]">
                  Our Locations &amp; Rating
                </span>
              </div>
              <h2 className="font-serif text-[38px] sm:text-[50px] font-light leading-[1.08] text-[#FAF7F0]">
                Five branches across{' '}
                <span className="text-[#D5B16A]">Nairobi &amp; SGR</span>.
              </h2>
            </div>

            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start md:self-auto text-[11px] font-medium tracking-[0.22em] uppercase text-[#E7CA87] transition-colors hover:text-[#FAF7F0] whitespace-nowrap"
            >
              <span>Follow {CONTACT.instagramHandle}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* 5 Real Branch Cards */}
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {BRANCH_LOCATIONS.map((branch) => (
              <div
                key={branch.name}
                className="flex flex-col justify-between rounded-2xl border border-[#D5B16A]/16 bg-[#0C1732]/78 p-6 transition-colors duration-200 hover:border-[#D5B16A]/42"
              >
                <div>
                  <div className="flex items-center justify-between text-[#D5B16A]">
                    <span className="text-[11px] font-medium tracking-[0.2em] tabular-nums">
                      {branch.number}
                    </span>
                    <MapPin className="h-4 w-4 opacity-80" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-serif text-[25px] font-normal leading-tight text-[#FAF7F0]">
                    {branch.name}
                  </h3>
                  <p className="mt-1.5 text-[12px] tracking-[0.06em] text-[#DFC286]">
                    {branch.area}
                  </p>
                  <p className="mt-3 text-[13px] font-light leading-relaxed text-[#9EAAC2]">
                    {branch.note}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#D5B16A]/14 pt-4">
                  <a
                    href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(
                      `Enquiry — Cinnamon ${branch.name}`
                    )}`}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#E7CA87] transition-colors hover:text-[#FAF7F0]"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Verified Uber Eats Rating & Delivery Info Strip */}
          <div className="mt-8 flex flex-col justify-between gap-6 rounded-2xl border border-[#D5B16A]/18 bg-gradient-to-r from-[#0E1A36] via-[#0B152E] to-[#0E1A36] p-7 sm:p-9 lg:flex-row lg:items-center">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex items-center gap-2 text-[#E7CA87]">
                <Star className="h-5 w-5 fill-current" aria-hidden="true" />
                <span className="font-serif text-[38px] font-light leading-none tabular-nums">
                  {CONTACT.uberEatsRating}
                </span>
              </div>
              <div className="sm:border-l sm:border-[#D5B16A]/18 sm:pl-6">
                <p className="font-serif text-[22px] sm:text-[24px] font-normal text-[#FAF7F0]">
                  Rated {CONTACT.uberEatsRating} stars from {CONTACT.uberEatsCount} ratings on Uber Eats
                </p>
                <p className="mt-1 text-[14px] font-light text-[#9EAAC2]">
                  Order Cinnamon across Nairobi for delivery via{' '}
                  <span className="text-[#F4E2B3]">Glovo</span> and{' '}
                  <span className="text-[#F4E2B3]">Uber Eats</span>.
                </p>
              </div>
            </div>

            <a
              href={CONTACT.mailtoOrder}
              className="btn-obsidian inline-flex h-[44px] shrink-0 items-center justify-center gap-2 rounded-full px-6 text-[11px] font-medium tracking-[0.2em] uppercase whitespace-nowrap"
            >
              <span>Email Our Team</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#E7CA87]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
