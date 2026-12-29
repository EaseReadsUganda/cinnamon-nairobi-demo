export const CONTACT = {
  brand: 'Cinnamon',
  tagline: 'The Flavor of India',
  city: 'Nairobi, Kenya',
  email: 'cinnamon.nairobi@gmail.com',
  mailtoReserve: 'mailto:cinnamon.nairobi@gmail.com?subject=Table%20Reservation%20%E2%80%94%20Cinnamon%20Nairobi',
  mailtoOrder: 'mailto:cinnamon.nairobi@gmail.com?subject=Order%20Enquiry%20%E2%80%94%20Cinnamon%20Nairobi',
  mailtoCatering: 'mailto:cinnamon.nairobi@gmail.com?subject=Catering%20%26%20Events%20Enquiry%20%E2%80%94%20Cinnamon%20Nairobi',
  instagramHandle: '@cinnamonnairobi',
  instagramUrl: 'https://instagram.com/cinnamonnairobi',
  deliveryPartners: ['Glovo', 'Uber Eats'] as const,
  uberEatsRating: '4.6',
  uberEatsCount: '1,000+',
  studioCredit: 'Demo concept by Logicstac Studio',
} as const;

export const IMAGES = {
  heroInterior: '/src/assets/images/hero_cinnamon_interior_1798553049764.jpg',
  tandooriGrills: '/src/assets/images/dish_tandoori_grills_1798553051358.jpg',
  royalCurry: '/src/assets/images/dish_royal_curry_1798553049793.jpg',
  saffronBiryani: '/src/assets/images/dish_saffron_biryani_1798553052778.jpg',
  startersAndVeg: '/src/assets/images/dish_starters_veg_1798553052678.jpg',
  craftCocktail: '/src/assets/images/cocktail_cinnamon_craft_1798553051692.jpg',
} as const;

export type MenuCategoryId =
  | 'tandoori'
  | 'curries'
  | 'biryani'
  | 'naan-starters'
  | 'vegetarian'
  | 'drinks';

export interface MenuCategory {
  id: MenuCategoryId;
  title: string;
  description: string;
  image: string;
  crop?: 'full' | 'left' | 'right';
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  subtitle: string;
  description: string;
  dietary?: 'Vegetarian';
  signature?: boolean;
  image?: string;
  crop?: 'full' | 'left' | 'right';
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'tandoori',
    title: 'Tandoori & Grills',
    description: 'Smoky, spiced dishes roasted in the clay oven.',
    image: IMAGES.tandooriGrills,
    crop: 'full',
  },
  {
    id: 'curries',
    title: 'Classic Curries',
    description: 'Rich butter chicken and aromatic Indian gravies.',
    image: IMAGES.royalCurry,
    crop: 'full',
  },
  {
    id: 'biryani',
    title: 'Biryani & Rice',
    description: 'Fragrant spiced basmati rice layered with herbs.',
    image: IMAGES.saffronBiryani,
    crop: 'full',
  },
  {
    id: 'naan-starters',
    title: 'Starters & Naan',
    description: 'Crisp samosas, skewers, and warm tandoor-baked naan.',
    image: IMAGES.startersAndVeg,
    crop: 'left',
  },
  {
    id: 'vegetarian',
    title: 'Vegetarian Specials',
    description: 'Comforting lentil dals, paneer, and vegetable curries.',
    image: IMAGES.startersAndVeg,
    crop: 'right',
  },
  {
    id: 'drinks',
    title: 'Drinks & Refreshments',
    description: 'Classic lassis, spiced teas, and refreshing beverages.',
    image: IMAGES.craftCocktail,
    crop: 'full',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Tandoori & Grills
  {
    id: 'tandoori-mixed-grill',
    category: 'tandoori',
    name: 'Tandoori Grill Platter',
    subtitle: 'Clay Oven · Smoky & Spiced',
    description:
      'Marinated meats and skewers roasted over glowing tandoor heat, served with fresh mint chutney and crisp salad.',
    signature: true,
    image: IMAGES.tandooriGrills,
  },
  {
    id: 'chicken-tikka',
    category: 'tandoori',
    name: 'Chicken Tikka',
    subtitle: 'Clay Oven · Classic Marinade',
    description:
      'Boneless chicken marinated in spiced yoghurt and roasted in the tandoor until tender with a delicate char.',
  },
  {
    id: 'tandoori-prawns',
    category: 'tandoori',
    name: 'Tandoori Prawns',
    subtitle: 'Clay Oven · Coastal Spice',
    description:
      'Succulent prawns seasoned with garlic, ginger, and aromatic Indian spices, flame-roasted in the clay oven.',
  },
  {
    id: 'paneer-tikka',
    category: 'tandoori',
    name: 'Paneer Tikka',
    subtitle: 'Clay Oven · Vegetarian',
    description:
      'Cubes of cottage cheese and peppers marinated in spiced yoghurt and grilled in the tandoor.',
    dietary: 'Vegetarian',
  },

  // Classic Curries
  {
    id: 'butter-chicken',
    category: 'curries',
    name: 'Butter Chicken',
    subtitle: 'Signature Curry · Rich & Velvety',
    description:
      'Tender tandoori-roasted chicken simmered in a rich, creamy spiced tomato and butter sauce, ideal with warm naan.',
    signature: true,
    image: IMAGES.royalCurry,
  },
  {
    id: 'chicken-tikka-masala',
    category: 'curries',
    name: 'Chicken Tikka Masala',
    subtitle: 'Traditional Curry · Aromatic Gravy',
    description:
      'Char-grilled chicken folded into a fragrant onion and tomato masala finished with fresh coriander.',
  },
  {
    id: 'lamb-rogan-josh',
    category: 'curries',
    name: 'Lamb Rogan Josh',
    subtitle: 'Traditional Curry · Slow-Cooked',
    description:
      'Tender pieces of lamb cooked gently with warm whole spices, garlic, and rich aromatic curry gravy.',
  },
  {
    id: 'kadai-chicken',
    category: 'curries',
    name: 'Kadai Chicken',
    subtitle: 'Traditional Curry · Fresh Peppers',
    description:
      'Chicken sautéed with bell peppers, crushed coriander seeds, and freshly ground spices in a vibrant tomato base.',
  },

  // Biryani & Rice
  {
    id: 'classic-biryani',
    category: 'biryani',
    name: 'Royal Spiced Biryani',
    subtitle: 'Signature Rice · Fragrant Basmati',
    description:
      'Aromatic long-grain basmati rice layered with whole spices, fresh mint, caramelised onions, and tender spiced meat or vegetables.',
    signature: true,
    image: IMAGES.saffronBiryani,
  },
  {
    id: 'chicken-biryani',
    category: 'biryani',
    name: 'Chicken Biryani',
    subtitle: 'Biryani · Basmati & Herbs',
    description:
      'Fragrant basmati rice steamed with spiced chicken, fresh herbs, and warm aromatics, served with cooling raita.',
  },
  {
    id: 'vegetable-biryani',
    category: 'biryani',
    name: 'Vegetable Biryani',
    subtitle: 'Biryani · Vegetarian',
    description:
      'Seasonal vegetables and aromatic basmati rice cooked together with saffron notes, mint, and whole Indian spices.',
    dietary: 'Vegetarian',
  },
  {
    id: 'jeera-rice',
    category: 'biryani',
    name: 'Jeera Basmati Rice',
    subtitle: 'Accompaniment · Tempered Cumin',
    description:
      'Fluffy long-grain basmati rice lightly tempered with toasted cumin seeds and fresh herbs.',
    dietary: 'Vegetarian',
  },

  // Starters & Naan
  {
    id: 'garlic-butter-naan',
    category: 'naan-starters',
    name: 'Garlic & Butter Naan',
    subtitle: 'Tandoor Bread · Freshly Baked',
    description:
      'Soft, blistered leavened flatbread baked on the clay tandoor wall and brushed with melted butter and roasted garlic.',
    dietary: 'Vegetarian',
    image: IMAGES.startersAndVeg,
    crop: 'left',
  },
  {
    id: 'vegetable-samosas',
    category: 'naan-starters',
    name: 'Crisp Vegetable Samosas',
    subtitle: 'Starter · Golden Pastry',
    description:
      'Flaky golden pastry triangles filled with spiced potatoes, green peas, and roasted cumin, served with chutney.',
    dietary: 'Vegetarian',
  },
  {
    id: 'plain-naan',
    category: 'naan-starters',
    name: 'Classic Tandoori Naan',
    subtitle: 'Tandoor Bread · Soft & Warm',
    description:
      'Traditional hand-stretched flatbread baked fresh to order in the tandoor, crafted for scooping rich curries.',
    dietary: 'Vegetarian',
  },
  {
    id: 'tandoori-roti',
    category: 'naan-starters',
    name: 'Wholewheat Tandoori Roti',
    subtitle: 'Tandoor Bread · Light & Crisp',
    description:
      'Wholesome wholewheat Indian flatbread cooked over live tandoor heat.',
    dietary: 'Vegetarian',
  },

  // Vegetarian Specials
  {
    id: 'dal-makhani',
    category: 'vegetarian',
    name: 'Dal Makhani',
    subtitle: 'Vegetarian Classic · Slow-Simmered',
    description:
      'Whole black lentils cooked gently with tomatoes, butter, and warm spices until rich and velvety.',
    dietary: 'Vegetarian',
    image: IMAGES.startersAndVeg,
    crop: 'right',
  },
  {
    id: 'palak-paneer',
    category: 'vegetarian',
    name: 'Palak Paneer',
    subtitle: 'Vegetarian Classic · Spinach & Paneer',
    description:
      'Soft cubes of Indian cottage cheese simmered in a smooth, fragrant spinach gravy seasoned with garlic and cumin.',
    dietary: 'Vegetarian',
  },
  {
    id: 'paneer-butter-masala',
    category: 'vegetarian',
    name: 'Paneer Butter Masala',
    subtitle: 'Vegetarian Classic · Creamy Tomato',
    description:
      'Cottage cheese folded into a rich spiced tomato and butter curry finished with aromatic fenugreek.',
    dietary: 'Vegetarian',
  },
  {
    id: 'chana-masala',
    category: 'vegetarian',
    name: 'Chana Masala',
    subtitle: 'Vegetarian Classic · Spiced Chickpeas',
    description:
      'Hearty chickpeas simmered with onions, tomatoes, ginger, and fragrant garam masala.',
    dietary: 'Vegetarian',
  },

  // Drinks
  {
    id: 'mango-lassi',
    category: 'drinks',
    name: 'Mango Lassi',
    subtitle: 'House Refreshment · Sweet & Chilled',
    description:
      'Smooth blended yoghurt and ripe mango lightly scented with cardamom.',
    image: IMAGES.craftCocktail,
  },
  {
    id: 'masala-chai',
    category: 'drinks',
    name: 'Spiced Masala Chai',
    subtitle: 'Traditional Tea · Aromatic',
    description:
      'Freshly brewed spiced tea infused with green cardamom, cinnamon, and ginger.',
  },
  {
    id: 'fresh-lime-soda',
    category: 'drinks',
    name: 'Fresh Lime Soda',
    subtitle: 'Refreshing Pour · Sweet or Salted',
    description:
      'Crisp sparkling lime served chilled over ice to complement smoky tandoori and curries.',
  },
  {
    id: 'rose-sharbat',
    category: 'drinks',
    name: 'Chilled Rose & Mint Cooler',
    subtitle: 'House Refreshment · Floral & Crisp',
    description:
      'Lightly fragrant chilled cooler garnished with fresh mint leaves.',
  },
];

export const SIGNATURE_DISHES = MENU_ITEMS.filter(
  (item) =>
    item.id === 'butter-chicken' ||
    item.id === 'classic-biryani' ||
    item.id === 'tandoori-mixed-grill'
);

export const MARQUEE_PHRASES = [
  'BUTTER CHICKEN',
  'FRAGRANT BIRYANI',
  'SMOKY TANDOORI',
  'RICH CURRIES',
  'FRESH NAAN',
  'THE FLAVOR OF INDIA',
  'NAIROBI, KENYA',
];

export interface BranchLocation {
  number: string;
  name: string;
  area: string;
  note: string;
}

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {
    number: '01',
    name: 'Capital Centre',
    area: 'Nairobi, Kenya',
    note: 'Dine-in & takeaway in Nairobi',
  },
  {
    number: '02',
    name: 'Junction Mall',
    area: 'Nairobi, Kenya',
    note: 'Dine-in & takeaway in Nairobi',
  },
  {
    number: '03',
    name: 'Yaya Centre',
    area: 'Nairobi, Kenya',
    note: 'Dine-in & takeaway in Nairobi',
  },
  {
    number: '04',
    name: 'SGR Nairobi',
    area: 'Nairobi, Kenya',
    note: 'Convenient Indian dining for SGR travellers',
  },
  {
    number: '05',
    name: 'SGR Mombasa',
    area: 'Mombasa, Kenya',
    note: 'Serving travellers at the SGR Mombasa terminus',
  },
];

export const VERIFIED_HIGHLIGHTS = [
  {
    value: '4.6 ★',
    label: 'Uber Eats Rating',
    detail: 'Based on 1,000+ verified Uber Eats ratings',
  },
  {
    value: '1,000+',
    label: 'Ratings on Uber Eats',
    detail: 'Trusted across Nairobi for Indian dining',
  },
  {
    value: '5',
    label: 'Locations',
    detail: 'Capital Centre, Junction, Yaya, SGR Nairobi & Mombasa',
  },
  {
    value: '2',
    label: 'Delivery Apps',
    detail: 'Available for delivery via Glovo and Uber Eats',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
  crop?: 'full' | 'left' | 'right';
  span: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'dining-room',
    title: 'Warm Hospitality',
    caption: 'An inviting atmosphere crafted for unhurried meals with family and friends.',
    category: 'Atmosphere',
    image: IMAGES.heroInterior,
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'tandoori-platter',
    title: 'Smoky Tandoori Grills',
    caption: 'Spiced skewers and marinated cuts straight from the clay oven.',
    category: 'Tandoori',
    image: IMAGES.tandooriGrills,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'refreshing-drinks',
    title: 'Refreshing Pairings',
    caption: 'Chilled house refreshments crafted to complement rich Indian spices.',
    category: 'Drinks',
    image: IMAGES.craftCocktail,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'fragrant-biryani',
    title: 'Fragrant Biryani',
    caption: 'Layered basmati rice infused with aromatic spices and fresh herbs.',
    category: 'Biryani & Rice',
    image: IMAGES.saffronBiryani,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'rich-curries',
    title: 'Butter Chicken & Curries',
    caption: 'Velvety, aromatic curries made to be shared with warm tandoori naan.',
    category: 'Curries',
    image: IMAGES.royalCurry,
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'vegetarian-table',
    title: 'Vegetarian Favourites',
    caption: 'Rich dal makhani, palak paneer, and comforting classics for the whole table.',
    category: 'Vegetarian Specials',
    image: IMAGES.startersAndVeg,
    crop: 'right',
    span: 'md:col-span-2 md:row-span-1',
  },
];
