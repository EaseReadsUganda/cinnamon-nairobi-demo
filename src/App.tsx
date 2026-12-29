/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CuisineAndSocialProof } from './components/CuisineAndSocialProof';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  GalleryLightbox,
  MenuDrawer,
  NavigationDrawer,
} from './components/InteractiveDrawers';
import { PrivateDiningAndFooter } from './components/PrivateDiningAndFooter';
import { StoryAndSignatures } from './components/StoryAndSignatures';
import { GalleryItem, MenuCategoryId } from './data/restaurantData';

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuCategory, setMenuCategory] = useState<MenuCategoryId>('curries');
  const [activeGalleryItem, setActiveGalleryItem] = useState<GalleryItem | null>(null);

  const anyModalOpen = navOpen || menuOpen || activeGalleryItem !== null;

  useEffect(() => {
    document.body.style.overflow = anyModalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [anyModalOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setNavOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenMenuCategory = (category: MenuCategoryId) => {
    setMenuCategory(category);
    setMenuOpen(true);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#070E20] text-[#F5F1E8]">
      <Header onOpenNav={() => setNavOpen(true)} />

      <main>
        <HeroSection onOpenMenu={() => handleOpenMenuCategory('curries')} />

        <StoryAndSignatures onOpenMenuCategory={handleOpenMenuCategory} />

        <CuisineAndSocialProof
          onSelectCategory={handleOpenMenuCategory}
          onSelectGalleryItem={(item) => setActiveGalleryItem(item)}
        />

        <PrivateDiningAndFooter
          onOpenMenu={() => handleOpenMenuCategory('curries')}
        />
      </main>

      <NavigationDrawer
        open={navOpen}
        onClose={() => setNavOpen(false)}
        onOpenMenu={() => handleOpenMenuCategory('curries')}
      />

      <MenuDrawer
        open={menuOpen}
        initialCategory={menuCategory}
        onClose={() => setMenuOpen(false)}
      />

      <GalleryLightbox
        item={activeGalleryItem}
        onSelect={(item) => setActiveGalleryItem(item)}
      />
    </div>
  );
}
