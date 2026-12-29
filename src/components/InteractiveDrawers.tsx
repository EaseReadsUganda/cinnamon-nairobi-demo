import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Instagram,
  Mail,
  X,
} from 'lucide-react';
import {
  CONTACT,
  GALLERY_ITEMS,
  GalleryItem,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
} from '../data/restaurantData';
import { CinnamonLogo, DishImage } from './CinnamonLogo';

/* -------------------------------------------------------------------------- */
/* 1. SLIDE-OVER NAVIGATION DRAWER                                            */
/* -------------------------------------------------------------------------- */

interface NavigationDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenMenu: () => void;
}

const NAV_CHAPTERS = [
  { num: '01', label: 'Our Story', href: '#story' },
  { num: '02', label: 'Signature Dishes', href: '#signatures' },
  { num: '03', label: 'The Cuisine', href: '#cuisine' },
  { num: '04', label: 'The Experience', href: '#gallery' },
  { num: '05', label: 'Locations & Rating', href: '#locations' },
  { num: '06', label: 'Catering & Events', href: '#catering' },
  { num: '07', label: 'Reserve & Order', href: '#reserve' },
];

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  open,
  onClose,
  onOpenMenu,
}) => {
  if (!open) return null;

  const handleSectionJump = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.body.style.overflow = '';
    onClose();
    window.requestAnimationFrame(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
    >
      <div
        className="fixed inset-0 bg-[#040814]/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col justify-between border-r border-[#D5B16A]/18 bg-[#081024] p-7 sm:p-10 shadow-2xl overflow-y-auto">
        <div>
          <div className="flex items-center justify-between border-b border-[#D5B16A]/15 pb-6">
            <CinnamonLogo size="sm" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D5B16A]/25 text-[#F4E2B3] transition-colors hover:bg-[#D5B16A]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B16A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="mt-8 space-y-1">
            {NAV_CHAPTERS.map((chapter) => (
              <a
                key={chapter.href}
                href={chapter.href}
                onClick={(e) => handleSectionJump(e, chapter.href)}
                className="group flex items-baseline gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-[#101D3D]/70"
              >
                <span className="text-[11px] font-medium tracking-[0.2em] text-[#D5B16A]/80 tabular-nums">
                  {chapter.num}
                </span>
                <span className="font-serif text-[28px] font-light text-[#FAF7F0] transition-colors group-hover:text-[#F4E2B3]">
                  {chapter.label}
                </span>
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-[#D5B16A]/15 pt-7">
          <div className="flex flex-col gap-3">
            <a
              href={CONTACT.mailtoReserve}
              onClick={onClose}
              className="btn-gold inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-full text-[11px] font-semibold tracking-[0.22em] uppercase"
            >
              <span>Reserve via Email</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenMenu();
              }}
              className="btn-obsidian inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-full text-[11px] font-medium tracking-[0.22em] uppercase"
            >
              <span>Browse Menu Categories</span>
            </button>
          </div>

          <div className="mt-6 space-y-2 text-[12px] font-light leading-relaxed text-[#8E9BB5]">
            <p>Nairobi, Kenya · 5 Locations</p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex items-center gap-1.5 text-[#E7CA87] hover:text-[#FAF7F0]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{CONTACT.email}</span>
              </a>
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#E7CA87] hover:text-[#FAF7F0]"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{CONTACT.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. INTERACTIVE MENU DRAWER (Zero Invented Prices)                          */
/* -------------------------------------------------------------------------- */

interface MenuDrawerProps {
  open: boolean;
  initialCategory: MenuCategoryId;
  onClose: () => void;
}

export const MenuDrawer: React.FC<MenuDrawerProps> = ({
  open,
  initialCategory,
  onClose,
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>(initialCategory);

  useEffect(() => {
    if (open) {
      setActiveCategory(initialCategory);
    }
  }, [open, initialCategory]);

  if (!open) return null;

  const filteredItems = MENU_ITEMS.filter((i) => i.category === activeCategory);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Cinnamon menu categories"
    >
      <div
        className="fixed inset-0 bg-[#040814]/82 backdrop-blur-sm"
        onClick={onClose}
      />

      <aside className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[#D5B16A]/20 bg-[#081024] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#D5B16A]/15 px-6 py-5 sm:px-8">
          <div>
            <span className="text-[10px] font-medium tracking-[0.28em] uppercase text-[#D5B16A]">
              Cinnamon · The Flavor of India
            </span>
            <h2 className="font-serif text-[28px] sm:text-[32px] font-light leading-none text-[#FAF7F0] mt-1">
              Menu Highlights
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu drawer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D5B16A]/25 text-[#F4E2B3] transition-colors hover:bg-[#D5B16A]/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto border-b border-[#D5B16A]/12 px-6 py-3.5 sm:px-8">
          {MENU_CATEGORIES.map((cat) => {
            const active = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`h-[36px] shrink-0 rounded-full px-4 text-[11px] font-medium tracking-[0.14em] uppercase whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#D5B16A] text-[#081024]'
                    : 'border border-white/10 bg-[#0D1833] text-[#B7C1D6] hover:border-[#D5B16A]/35 hover:text-[#FAF7F0]'
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Dish List (No Invented Prices) */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          <div className="divide-y divide-[#D5B16A]/12">
            {filteredItems.map((dish) => (
              <div key={dish.id} className="py-5 first:pt-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-[24px] font-normal text-[#FAF7F0]">
                    {dish.name}
                  </h3>
                  {dish.dietary && (
                    <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#D5B16A]">
                      {dish.dietary}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-[12px] text-[#8E9BB5]">{dish.subtitle}</p>
                <p className="mt-2 text-[14px] font-light leading-relaxed text-[#A8B4CA]">
                  {dish.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Drawer Footer: Glovo / Uber Eats & Email Enquiry */}
        <div className="border-t border-[#D5B16A]/18 bg-[#0B152E] px-6 py-5 sm:px-8">
          <p className="text-[12px] font-light text-[#A8B4CA] mb-3.5">
            Available for dine-in across our 5 locations and delivery via{' '}
            <span className="text-[#F4E2B3]">Glovo</span> &amp;{' '}
            <span className="text-[#F4E2B3]">Uber Eats</span> ({CONTACT.uberEatsRating} ★ ·{' '}
            {CONTACT.uberEatsCount} ratings).
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={CONTACT.mailtoReserve}
              className="btn-gold inline-flex h-[44px] flex-1 items-center justify-center gap-2 rounded-full px-5 text-[11px] font-semibold tracking-[0.2em] uppercase whitespace-nowrap"
            >
              <span>Enquire / Reserve</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#locations"
              onClick={(e) => {
                e.preventDefault();
                document.body.style.overflow = '';
                onClose();
                window.requestAnimationFrame(() => {
                  document.querySelector('#locations')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                });
              }}
              className="btn-obsidian inline-flex h-[44px] items-center justify-center gap-2 rounded-full px-5 text-[11px] font-medium tracking-[0.2em] uppercase whitespace-nowrap"
            >
              <span>5 Locations</span>
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. GALLERY LIGHTBOX MODAL                                                  */
/* -------------------------------------------------------------------------- */

interface GalleryLightboxProps {
  item: GalleryItem | null;
  onSelect: (item: GalleryItem | null) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({ item, onSelect }) => {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      const idx = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
      if (e.key === 'Escape') onSelect(null);
      if (e.key === 'ArrowRight') {
        onSelect(GALLERY_ITEMS[(idx + 1) % GALLERY_ITEMS.length]);
      }
      if (e.key === 'ArrowLeft') {
        onSelect(GALLERY_ITEMS[(idx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onSelect]);

  if (!item) return null;

  const idx = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
  const prevItem = GALLERY_ITEMS[(idx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length];
  const nextItem = GALLERY_ITEMS[(idx + 1) % GALLERY_ITEMS.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div
        className="fixed inset-0 bg-[#040814]/92 backdrop-blur-md"
        onClick={() => onSelect(null)}
      />

      <div className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#D5B16A]/25 bg-[#0A1328] shadow-2xl">
        <button
          type="button"
          onClick={() => onSelect(null)}
          aria-label="Close gallery lightbox"
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#070E20]/75 text-[#FAF7F0] backdrop-blur-sm hover:border-[#D5B16A]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-[16/10] w-full bg-[#060B1A]">
          <DishImage
            src={item.image}
            alt={item.title}
            crop={item.crop}
            className="h-full w-full"
          />

          <button
            type="button"
            onClick={() => onSelect(prevItem)}
            aria-label="Previous image"
            className="absolute left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#070E20]/70 text-[#F4E2B3] backdrop-blur-sm hover:border-[#D5B16A]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => onSelect(nextItem)}
            aria-label="Next image"
            className="absolute right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#070E20]/70 text-[#F4E2B3] backdrop-blur-sm hover:border-[#D5B16A]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col justify-between gap-2 p-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <span className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#D5B16A]">
              {item.category}
            </span>
            <h3 className="mt-1 font-serif text-[26px] font-light text-[#FAF7F0]">
              {item.title}
            </h3>
            <p className="mt-1 text-[14px] font-light text-[#9EAAC2]">{item.caption}</p>
          </div>
          <span className="text-[12px] text-[#7A86A0] tabular-nums shrink-0">
            {idx + 1} / {GALLERY_ITEMS.length}
          </span>
        </div>
      </div>
    </div>
  );
};
