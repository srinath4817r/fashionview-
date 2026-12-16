export type SessionKey = 'home' | 'women' | 'men' | 'kids';

export type GroupKey =
  | 'home-mix'
  | 'home-offers'
  | 'home-limited'
  | 'women-all'
  | 'women-dresses'
  | 'women-tops'
  | 'men-all'
  | 'men-outerwear'
  | 'men-tops'
  | 'kids-all'
  | 'kids-girls'
  | 'kids-boys'
  | 'random-mix';

export type HookStyleGroup =
  | 'evening-dresses'
  | 'resort-dresses'
  | 'streetwear'
  | 'tailoring';

export interface HomePromoBadge {
  text: string;
  tone: 'limited' | 'low-stock' | 'lowest' | 'offer';
}

export interface ColorVariant {
  name: string;
  hex: string;
  previewFront: string;
  previewSide: string;
  previewBack: string;
}

export interface GarmentItem {
  id: string;
  name: string;
  session: Exclude<SessionKey, 'home'>;
  categoryKey: Exclude<
    GroupKey,
    'home-mix' | 'home-offers' | 'home-limited' | 'women-all' | 'men-all' | 'kids-all' | 'random-mix'
  >;
  hookGroup: HookStyleGroup;
  category: string;
  /** Price in Indian Rupees (INR) */
  price: number;
  originalPrice?: number;
  homeBadge?: HomePromoBadge;
  fabric: string;
  fitNote: string;
  colorName: string;
  swatchHex: string;
  frontImage: string;
  sideImage: string;
  backImage: string;
  previewFront: string;
  previewSide: string;
  previewBack: string;
  sizes: string[];
  frontWidthFactor?: number;
  colors: ColorVariant[];
}

export interface CollectionMeta {
  key: GroupKey;
  session: SessionKey | 'all';
  label: string;
  eyebrowLeft: string;
  eyebrowRight: string;
  tagline: string;
  ctaLabel: string;
}

export const COLLECTIONS: CollectionMeta[] = [
  {
    key: 'home-mix',
    session: 'home',
    label: 'Featured Mix',
    eyebrowLeft: 'HOME · ALL COLLECTIONS',
    eyebrowRight: 'LIMITED, FEW IN STOCK & OFFERS',
    tagline: 'Scroll the mixed studio rail across Women, Men & Kids — spot Limited Drops, Few In Stock & Lowest ₹ Deals.',
    ctaLabel: 'Browse Full Catalog (36)',
  },
  {
    key: 'home-offers',
    session: 'home',
    label: 'Offers & Lowest ₹',
    eyebrowLeft: 'HOME · VALUE EDIT',
    eyebrowRight: 'LOWEST PRICE & SEASONAL OFFERS',
    tagline: 'Special INR markdowns and lowest-price boutique silhouettes across Women, Men & Kids.',
    ctaLabel: 'Shop All Offers',
  },
  {
    key: 'home-limited',
    session: 'home',
    label: 'Limited & Few Left',
    eyebrowLeft: 'HOME · SMALL BATCH',
    eyebrowRight: 'LIMITED EDITION & LOW STOCK',
    tagline: 'Limited-run atelier pieces and fast-moving sizes — tap any hanging garment to preview 360°.',
    ctaLabel: 'Explore Catalog',
  },
  {
    key: 'women-all',
    session: 'women',
    label: 'All Women',
    eyebrowLeft: "WOMEN'S COLLECTION",
    eyebrowRight: '4K STUDIO CURATED EDIT',
    tagline: 'Scroll horizontally to inspect every front, side & back silhouette directly on the rail.',
    ctaLabel: 'Shop Women Catalog',
  },
  {
    key: 'women-dresses',
    session: 'women',
    label: 'Dresses & Tunics',
    eyebrowLeft: 'WOMEN',
    eyebrowRight: 'DRESSES & TUNICS',
    tagline: 'Embroidered linen tunics, ruched knits & smocked tiered sundresses.',
    ctaLabel: 'Explore Dresses',
  },
  {
    key: 'women-tops',
    session: 'women',
    label: 'Shirts & Blazers',
    eyebrowLeft: 'WOMEN',
    eyebrowRight: 'BLOUSES & TAILORING',
    tagline: 'Satin piping shirts, Swiss-dot wrap blouses, cowl tops & tailored blazers.',
    ctaLabel: 'Explore Shirts & Blazers',
  },
  {
    key: 'men-all',
    session: 'men',
    label: 'All Men',
    eyebrowLeft: "MEN'S COLLECTION",
    eyebrowRight: '4K STUDIO CURATED EDIT',
    tagline: 'Scroll horizontally across every men’s jacket, fleece, overshirt & knitwear piece.',
    ctaLabel: 'Shop Men Catalog',
  },
  {
    key: 'men-outerwear',
    session: 'men',
    label: 'Jackets & Overshirts',
    eyebrowLeft: 'MEN',
    eyebrowRight: 'OUTERWEAR EDIT',
    tagline: 'Varsity wool-leather, utility field coats, colorblock track & indigo denim jackets.',
    ctaLabel: 'Explore Jackets',
  },
  {
    key: 'men-tops',
    session: 'men',
    label: 'Hoodies & Knitwear',
    eyebrowLeft: 'MEN',
    eyebrowRight: 'FLEECE, FLANNEL & KNITS',
    tagline: 'Heavyweight fleece, brushed tartan flannel, washed crewnecks & waffle polos.',
    ctaLabel: 'Explore Tops',
  },
  {
    key: 'kids-all',
    session: 'kids',
    label: 'All Kids (20)',
    eyebrowLeft: 'KIDS STUDIO',
    eyebrowRight: 'BOYS & GIRLS CURATED EDIT',
    tagline: 'Explore 20 playful boutique styles for Boys & Girls in soft child-friendly fabrics.',
    ctaLabel: 'Shop Kids Catalog',
  },
  {
    key: 'kids-girls',
    session: 'kids',
    label: 'Girls (10)',
    eyebrowLeft: 'KIDS · GIRLS',
    eyebrowRight: 'DRESSES, KNITS & FESTIVE',
    tagline: 'Tulle party frocks, smocked florals, pastel cable cardigans & linen pinafores.',
    ctaLabel: 'Explore Girls Collection',
  },
  {
    key: 'kids-boys',
    session: 'kids',
    label: 'Boys (10)',
    eyebrowLeft: 'KIDS · BOYS',
    eyebrowRight: 'JACKETS, SHIRTS & KNITS',
    tagline: 'Mini varsity bombers, tartan flannels, safari overshirts & heritage denim.',
    ctaLabel: 'Explore Boys Collection',
  },
  {
    key: 'random-mix',
    session: 'all',
    label: 'Random Mix',
    eyebrowLeft: 'ALL GROUPS',
    eyebrowRight: 'CURATED RANDOM EDIT',
    tagline: 'A mixed studio rail blending Women’s, Men’s, Girls & Boys highlights in one seamless loop.',
    ctaLabel: 'Shop Full Studio',
  },
];

const V = '?v=hd8';

function buildPair(
  id: string,
  primaryName: string,
  primaryHex: string,
  altName: string,
  altHex: string
): ColorVariant[] {
  return [
    {
      name: primaryName,
      hex: primaryHex,
      previewFront: `/garments/${id}-preview-front.webp${V}`,
      previewSide: `/garments/${id}-preview-side.webp${V}`,
      previewBack: `/garments/${id}-preview-back.webp${V}`,
    },
    {
      name: altName,
      hex: altHex,
      previewFront: `/garments/${id}-alt-preview-front.webp${V}`,
      previewSide: `/garments/${id}-alt-preview-side.webp${V}`,
      previewBack: `/garments/${id}-alt-preview-back.webp${V}`,
    },
  ];
}

function makeGarment(
  cfg: Omit<
    GarmentItem,
    'frontImage' | 'sideImage' | 'backImage' | 'previewFront' | 'previewSide' | 'previewBack' | 'colors'
  > & { altColorName: string; altSwatchHex: string }
): GarmentItem {
  const { id, altColorName, altSwatchHex, ...rest } = cfg;
  return {
    id,
    ...rest,
    frontImage: `/garments/${id}-front.webp${V}`,
    sideImage: `/garments/${id}-side.webp${V}`,
    backImage: `/garments/${id}-back.webp${V}`,
    previewFront: `/garments/${id}-preview-front.webp${V}`,
    previewSide: `/garments/${id}-preview-side.webp${V}`,
    previewBack: `/garments/${id}-preview-back.webp${V}`,
    colors: buildPair(id, cfg.colorName, cfg.swatchHex, altColorName, altSwatchHex),
  };
}

export const GARMENTS: GarmentItem[] = [
  // ==========================================
  // WOMEN'S COLLECTION (8 STUDIO PIECES)
  // ==========================================
  makeGarment({
    id: 'w-teal-tunic',
    name: 'Embroidered Keyhole Linen Tunic',
    session: 'women',
    categoryKey: 'women-dresses',
    hookGroup: 'resort-dresses',
    category: 'Embroidered Tunic',
    price: 2499,
    fabric: '100% Washed European Linen with Metallic Embroidery',
    fitNote: 'Relaxed A-line drape with artisan split-neck embroidery and side hem slits.',
    colorName: 'Deep Peacock Teal',
    swatchHex: '#135570',
    altColorName: 'Mulberry Plum',
    altSwatchHex: '#753864',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.06,
  }),
  makeGarment({
    id: 'w-plum-dress',
    name: 'Ruched Jersey Tank Mini Dress',
    session: 'women',
    categoryKey: 'women-dresses',
    hookGroup: 'evening-dresses',
    category: 'Bodycon Mini Dress',
    price: 1999,
    originalPrice: 2599,
    homeBadge: { text: '-23% OFFER', tone: 'offer' },
    fabric: 'Soft Modal-Cotton Stretch Rib',
    fitNote: 'Sculpting side-ruched waist with scoop neckline and clean tank straps.',
    colorName: 'Deep Aubergine',
    swatchHex: '#4f2036',
    altColorName: 'Forest Moss',
    altSwatchHex: '#355442',
    sizes: ['XS', 'S', 'M', 'L'],
    frontWidthFactor: 0.96,
  }),
  makeGarment({
    id: 'w-rose-shirt',
    name: 'Piped Silk Revere Lounge Shirt',
    session: 'women',
    categoryKey: 'women-tops',
    hookGroup: 'tailoring',
    category: 'Silk Lounge Shirt',
    price: 2799,
    fabric: '19-Momme Mulberry Silk Satin',
    fitNote: 'Fluid notch-lapel silhouette accented with contrast ivory piping.',
    colorName: 'Dusty Rosewater',
    swatchHex: '#ad7a79',
    altColorName: 'Seafoam Sage',
    altSwatchHex: '#6b9485',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.06,
  }),
  makeGarment({
    id: 'w-sage-sundress',
    name: 'Smocked Botanical Tiered Sundress',
    session: 'women',
    categoryKey: 'women-dresses',
    hookGroup: 'resort-dresses',
    category: 'Tiered Sundress',
    price: 2699,
    homeBadge: { text: 'FEW IN STOCK', tone: 'low-stock' },
    fabric: 'Organic Voile Cotton with Elastane Smocking',
    fitNote: 'Flutter ruffle straps, textured bodice smocking and airy three-tier skirt.',
    colorName: 'Eucalyptus Floral',
    swatchHex: '#7d8e77',
    altColorName: 'Periwinkle Mist',
    altSwatchHex: '#6f7fa3',
    sizes: ['XS', 'S', 'M', 'L'],
    frontWidthFactor: 1.02,
  }),
  makeGarment({
    id: 'w-cream-wrap',
    name: 'Swiss-Dot Tie-Waist Wrap Blouse',
    session: 'women',
    categoryKey: 'women-tops',
    hookGroup: 'resort-dresses',
    category: 'Wrap Blouse',
    price: 2299,
    fabric: 'Jacquard-Dotted Cotton Viscose',
    fitNote: 'True surplice V-neck with side self-tie ribbon and buttoned cuffs.',
    colorName: 'Warm Ecru Dot',
    swatchHex: '#dbd0bd',
    altColorName: 'Pale Celadon',
    altSwatchHex: '#cfe0d6',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.05,
  }),
  makeGarment({
    id: 'w-terracotta-blazer',
    name: 'Single-Breasted Tailored Wool Blazer',
    session: 'women',
    categoryKey: 'women-tops',
    hookGroup: 'tailoring',
    category: 'Tailored Blazer',
    price: 4499,
    homeBadge: { text: 'LIMITED', tone: 'limited' },
    fabric: 'Italian Brushed Wool-Crepe (Lined)',
    fitNote: 'Soft-structured shoulders, single horn button closure and flap pockets.',
    colorName: 'Burnished Terracotta',
    swatchHex: '#9d5343',
    altColorName: 'Deep Pine',
    altSwatchHex: '#3b6652',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.08,
  }),
  makeGarment({
    id: 'w-mustard-sundress',
    name: 'Button-Front Harvest Floral Dress',
    session: 'women',
    categoryKey: 'women-dresses',
    hookGroup: 'resort-dresses',
    category: 'Day Sundress',
    price: 2399,
    originalPrice: 2899,
    homeBadge: { text: '-17% OFFER', tone: 'offer' },
    fabric: 'Breathable Printed Linen-Rayon Blend',
    fitNote: 'Sweetheart seams, tortoiseshell buttons and gently gathered waist.',
    colorName: 'Saffron Mustard',
    swatchHex: '#bd8f37',
    altColorName: 'Dusk Indigo',
    altSwatchHex: '#4d749c',
    sizes: ['XS', 'S', 'M', 'L'],
    frontWidthFactor: 1.02,
  }),
  makeGarment({
    id: 'w-navy-cowl',
    name: 'Draped Cowl-Neck Chiffon Blouse',
    session: 'women',
    categoryKey: 'women-tops',
    hookGroup: 'evening-dresses',
    category: 'Evening Blouse',
    price: 2599,
    fabric: 'Double-Layered Silk Georgette',
    fitNote: 'Fluid cowl neckline with subtle metallic trim at three-quarter cuffs.',
    colorName: 'Midnight Ink',
    swatchHex: '#1b2642',
    altColorName: 'Bordeaux Claret',
    altSwatchHex: '#5b2234',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.05,
  }),

  // ==========================================
  // MEN'S COLLECTION (8 STUDIO PIECES)
  // ==========================================
  makeGarment({
    id: 'm-heather-hoodie',
    name: 'Graphic Statement Fleece Hoodie',
    session: 'men',
    categoryKey: 'men-tops',
    hookGroup: 'streetwear',
    category: 'Heavyweight Hoodie',
    price: 2499,
    originalPrice: 2999,
    homeBadge: { text: 'LOWEST ₹', tone: 'lowest' },
    fabric: '460gsm Loopback French Terry Cotton',
    fitNote: 'Boxy studio shoulder fit with double-lined hood and kangaroo pocket.',
    colorName: 'Heather Ash',
    swatchHex: '#9fa2a7',
    altColorName: 'Warm Stone',
    altSwatchHex: '#b0aca2',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    frontWidthFactor: 1.08,
  }),
  makeGarment({
    id: 'm-tartan-flannel',
    name: 'Brushed Black-Watch Tartan Shirt',
    session: 'men',
    categoryKey: 'men-tops',
    hookGroup: 'tailoring',
    category: 'Tartan Flannel Shirt',
    price: 2199,
    fabric: '100% Double-Brushed Cotton Flannel',
    fitNote: 'Twin flap chest pockets, curved shirttail hem and horn buttons.',
    colorName: 'Black-Watch Tartan',
    swatchHex: '#1f4448',
    altColorName: 'Highland Plum',
    altSwatchHex: '#4f2848',
    sizes: ['S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.06,
  }),
  makeGarment({
    id: 'm-varsity-jacket',
    name: 'Studio Chenille Crest Varsity Jacket',
    session: 'men',
    categoryKey: 'men-outerwear',
    hookGroup: 'streetwear',
    category: 'Varsity Jacket',
    price: 5499,
    homeBadge: { text: 'LIMITED EDITION', tone: 'limited' },
    fabric: '24oz Melton Wool Body & Full-Grain Cream Sleeves',
    fitNote: 'Snap-front closure, striped rib trim and embroidered FashionView back.',
    colorName: 'Collegiate Navy / Bone',
    swatchHex: '#1d2740',
    altColorName: 'Deep Garnet',
    altSwatchHex: '#4c1d2b',
    sizes: ['S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.08,
  }),
  makeGarment({
    id: 'm-sage-crewneck',
    name: 'FashionView Pigment-Dyed Crewneck',
    session: 'men',
    categoryKey: 'men-tops',
    hookGroup: 'streetwear',
    category: 'Washed Crewneck',
    price: 1999,
    originalPrice: 2499,
    homeBadge: { text: 'LOWEST PRICE', tone: 'lowest' },
    fabric: '420gsm Garnet-Washed Combed Cotton',
    fitNote: 'Tonal embroidered chest script with dropped shoulders and bound ribs.',
    colorName: 'Faded Lichen Green',
    swatchHex: '#6c8070',
    altColorName: 'Washed Slate',
    altSwatchHex: '#5d6b82',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    frontWidthFactor: 1.07,
  }),
  makeGarment({
    id: 'm-khaki-field',
    name: 'Four-Pocket Cotton Twill Field Jacket',
    session: 'men',
    categoryKey: 'men-outerwear',
    hookGroup: 'tailoring',
    category: 'Field Jacket',
    price: 4199,
    fabric: 'Waxed Organic Cavalry Cotton Twill',
    fitNote: 'Concealed zip placket, bellows cargo pockets and internal waist drawcord.',
    colorName: 'Sahara Khaki',
    swatchHex: '#9d8968',
    altColorName: 'Slate Cadet',
    altSwatchHex: '#5d7387',
    sizes: ['S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.08,
  }),
  makeGarment({
    id: 'm-colorblock-windbreaker',
    name: 'Chevron Paneled Nylon Track Jacket',
    session: 'men',
    categoryKey: 'men-outerwear',
    hookGroup: 'streetwear',
    category: 'Track Windbreaker',
    price: 2999,
    fabric: 'Water-Repellent Crinkle Taslan Nylon',
    fitNote: 'Mock neck stand collar, cut-and-sew chevron yoke and elasticated cuffs.',
    colorName: 'Oxblood / Navy / Chalk',
    swatchHex: '#63222d',
    altColorName: 'Pine / Cobalt',
    altSwatchHex: '#2b594b',
    sizes: ['S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.06,
  }),
  makeGarment({
    id: 'm-rust-knit-polo',
    name: 'Long-Sleeve Waffle Marl Knit Polo',
    session: 'men',
    categoryKey: 'men-tops',
    hookGroup: 'tailoring',
    category: 'Knit Polo Sweater',
    price: 2299,
    fabric: 'Marled Cotton-Merino Waffle Knit',
    fitNote: 'Clean open johnny collar with structured contrast rib placket and cuffs.',
    colorName: 'Sienna Biscuit',
    swatchHex: '#935542',
    altColorName: 'Harbor Steel',
    altSwatchHex: '#4a6b7d',
    sizes: ['S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.05,
  }),
  makeGarment({
    id: 'm-indigo-denim',
    name: 'Heritage Whiskered Type-III Denim Jacket',
    session: 'men',
    categoryKey: 'men-outerwear',
    hookGroup: 'tailoring',
    category: 'Trucker Denim Jacket',
    price: 3499,
    homeBadge: { text: 'ONLY 2 LEFT', tone: 'low-stock' },
    fabric: '13.5oz Rope-Dyed Redcast Selvedge Denim',
    fitNote: 'Classic knife-pleated front, brass shank buttons and adjustable back tabs.',
    colorName: 'Mid-Wash Indigo',
    swatchHex: '#335375',
    altColorName: 'Smoked Plum Wash',
    altSwatchHex: '#5c3156',
    sizes: ['S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.08,
  }),

  // ==========================================
  // KIDS GIRLS COLLECTION (10 STUDIO PIECES)
  // ==========================================
  makeGarment({
    id: 'kg-blush-tulle-frock',
    name: 'Blush Satin & Pearl Tulle Party Frock',
    session: 'kids',
    categoryKey: 'kids-girls',
    hookGroup: 'evening-dresses',
    category: 'Girls Party Dress',
    price: 1899,
    homeBadge: { text: 'FEW LEFT', tone: 'low-stock' },
    fabric: 'Silk-Blend Satin & Layered Soft Butterfly Tulle',
    fitNote: 'Pearl-studded waist ribbon with back bow and gentle cotton lining.',
    colorName: 'Blush Petal',
    swatchHex: '#eabec3',
    altColorName: 'Mint Blossom',
    altSwatchHex: '#a5cfb8',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y'],
    frontWidthFactor: 1.05,
  }),
  makeGarment({
    id: 'kg-sky-smocked-dress',
    name: 'Sky Ditsy Floral Smocked Sundress',
    session: 'kids',
    categoryKey: 'kids-girls',
    hookGroup: 'resort-dresses',
    category: 'Girls Day Dress',
    price: 1499,
    originalPrice: 1899,
    homeBadge: { text: '-21% OFFER', tone: 'offer' },
    fabric: '100% Breathable Mulmul Cotton Print',
    fitNote: 'Stretchy honeycomb smocked bodice with flutter ruffle straps.',
    colorName: 'Pastel Sky Floral',
    swatchHex: '#93b6d4',
    altColorName: 'Lilac Blossom',
    altSwatchHex: '#b29fd6',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y'],
    frontWidthFactor: 1.04,
  }),
  makeGarment({
    id: 'kg-lavender-knit-cardigan',
    name: 'Lavender Scalloped Cable Cardigan',
    session: 'kids',
    categoryKey: 'kids-girls',
    hookGroup: 'tailoring',
    category: 'Girls Knit Cardigan',
    price: 1599,
    fabric: 'Ultra-Soft Combed Cotton Cable Knit',
    fitNote: 'Pearlescent buttons with scalloped trim at collar, placket and hem.',
    colorName: 'Pastel Lavender',
    swatchHex: '#b89ec9',
    altColorName: 'Pistachio Cream',
    altSwatchHex: '#a7c99f',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y'],
    frontWidthFactor: 1.06,
  }),
  makeGarment({
    id: 'kg-mint-linen-jumper',
    name: 'Mint Cotton-Linen Button Pinafore',
    session: 'kids',
    categoryKey: 'kids-girls',
    hookGroup: 'resort-dresses',
    category: 'Girls Pinafore Dress',
    price: 1699,
    fabric: 'Pre-Washed Cotton Linen Slub',
    fitNote: 'Criss-cross shoulder straps, wooden buttons and deep twin front pockets.',
    colorName: 'Fresh Mint Sage',
    swatchHex: '#95b29c',
    altColorName: 'Warm Coral Wash',
    altSwatchHex: '#d48d7e',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y'],
    frontWidthFactor: 1.04,
  }),
  makeGarment({
    id: 'kg-coral-tulle-gown',
    name: 'Rose Coral Satin & Tulle Occasion Dress',
    session: 'kids',
    categoryKey: 'kids-girls',
    hookGroup: 'evening-dresses',
    category: 'Girls Festive Gown',
    price: 2099,
    fabric: 'Matte Satin Bodice & Double Tulle Skirt',
    fitNote: 'Structured festive skirt with satin waist tie and zero-itch cotton lining.',
    colorName: 'Coral Terracotta',
    swatchHex: '#d9786c',
    altColorName: 'Teal Aqua',
    altSwatchHex: '#5ca8a4',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y'],
    frontWidthFactor: 1.05,
  }),
  makeGarment({
    id: 'kg-sunflower-smocked-dress',
    name: 'Marigold Botanical Flutter Sundress',
    session: 'kids',
    categoryKey: 'kids-girls',
    hookGroup: 'resort-dresses',
    category: 'Girls Summer Dress',
    price: 1449,
    fabric: 'Soft Poplin Cotton Floral',
    fitNote: 'Easy pull-on smocked chest crafted for sunny outdoor play.',
    colorName: 'Sunlit Marigold',
    swatchHex: '#d4a346',
    altColorName: 'Powder Blue',
    altSwatchHex: '#84b0d6',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y'],
    frontWidthFactor: 1.04,
  }),
  makeGarment({
    id: 'kg-rose-cable-cardigan',
    name: 'Rosewater Heritage Knit Sweater',
    session: 'kids',
    categoryKey: 'kids-girls',
    hookGroup: 'tailoring',
    category: 'Girls Knitwear',
    price: 1649,
    fabric: 'Fine-Gauge Combed Cotton Yarn',
    fitNote: 'Rich braided cables with delicate pearl button front closure.',
    colorName: 'Rosewater Pink',
    swatchHex: '#c988a0',
    altColorName: 'Sage Knit',
    altSwatchHex: '#84a891',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y'],
    frontWidthFactor: 1.06,
  }),
  makeGarment({
    id: 'kg-chambray-pinafore',
    name: 'Chambray Pocket Bib Overall Dress',
    session: 'kids',
    categoryKey: 'kids-girls',
    hookGroup: 'streetwear',
    category: 'Girls Denim/Chambray',
    price: 1749,
    fabric: 'Soft Enzyme-Washed Indigo Linen Blend',
    fitNote: 'Adjustable cross-back apron straps and roomy pocket skirt.',
    colorName: 'Soft Chambray',
    swatchHex: '#6f8eb0',
    altColorName: 'Olive Sage',
    altSwatchHex: '#7d8c6a',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y'],
    frontWidthFactor: 1.04,
  }),
  makeGarment({
    id: 'kg-emerald-tiered-dress',
    name: 'Emerald Meadow Three-Tiered Frock',
    session: 'kids',
    categoryKey: 'kids-girls',
    hookGroup: 'resort-dresses',
    category: 'Girls Tiered Dress',
    price: 1549,
    fabric: 'Airy Cotton Voile Print',
    fitNote: 'Ruffled shoulder straps and swirly gathered tiers for all-day movement.',
    colorName: 'Meadow Emerald',
    swatchHex: '#4f8567',
    altColorName: 'Berry Mauve',
    altSwatchHex: '#8c5d85',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y'],
    frontWidthFactor: 1.02,
  }),
  makeGarment({
    id: 'kg-ruby-festive-kurti',
    name: 'Ruby Gold-Embroidered Festive Kurti',
    session: 'kids',
    categoryKey: 'kids-girls',
    hookGroup: 'evening-dresses',
    category: 'Girls Ethnic Tunic',
    price: 1849,
    homeBadge: { text: 'LIMITED', tone: 'limited' },
    fabric: 'Pure Chanderi-Linen with Zari Embroidery',
    fitNote: 'Traditional keyhole neckline & side slit cut tailored for Indian festivities.',
    colorName: 'Ruby Maroon',
    swatchHex: '#7d2038',
    altColorName: 'Peacock Teal',
    altSwatchHex: '#135570',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y'],
    frontWidthFactor: 1.06,
  }),

  // ==========================================
  // KIDS BOYS COLLECTION (10 STUDIO PIECES)
  // ==========================================
  makeGarment({
    id: 'kb-forest-tartan-shirt',
    name: 'Boys Heritage Tartan Flannel Shirt',
    session: 'kids',
    categoryKey: 'kids-boys',
    hookGroup: 'tailoring',
    category: 'Boys Casual Shirt',
    price: 1399,
    fabric: '100% Double-Brushed Soft Cotton Twill',
    fitNote: 'Twin buttoned chest pockets built for school events and layering.',
    colorName: 'Forest Tartan',
    swatchHex: '#1f4448',
    altColorName: 'Plum Check',
    altSwatchHex: '#4f2848',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y'],
    frontWidthFactor: 1.06,
  }),
  makeGarment({
    id: 'kb-teal-varsity-bomber',
    name: 'Boys Collegiate Crest Varsity Jacket',
    session: 'kids',
    categoryKey: 'kids-boys',
    hookGroup: 'streetwear',
    category: 'Boys Varsity Jacket',
    price: 2399,
    homeBadge: { text: 'ONLY 3 LEFT', tone: 'low-stock' },
    fabric: 'Brushed Wool-Cotton Fleece & Cream Sleeves',
    fitNote: 'Chenille chest crest with snap buttons and striped athletic ribs.',
    colorName: 'Deep Teal / Cream',
    swatchHex: '#1d4459',
    altColorName: 'Crimson Wine',
    altSwatchHex: '#591d2e',
    sizes: ['4Y', '6Y', '8Y', '10Y', '12Y'],
    frontWidthFactor: 1.08,
  }),
  makeGarment({
    id: 'kb-olive-safari-jacket',
    name: 'Boys Multi-Pocket Trail Field Jacket',
    session: 'kids',
    categoryKey: 'kids-boys',
    hookGroup: 'tailoring',
    category: 'Boys Field Jacket',
    price: 1999,
    fabric: 'Soft Enzyme-Washed Cotton Canvas',
    fitNote: 'Four bellows treasure pockets with snap storm placket.',
    colorName: 'Moss Olive',
    swatchHex: '#5d6b47',
    altColorName: 'Slate Steel',
    altSwatchHex: '#546675',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y'],
    frontWidthFactor: 1.07,
  }),
  makeGarment({
    id: 'kb-indigo-denim-trucker',
    name: 'Boys Heritage Washed Denim Jacket',
    session: 'kids',
    categoryKey: 'kids-boys',
    hookGroup: 'tailoring',
    category: 'Boys Denim Jacket',
    price: 1899,
    fabric: '11oz Stretch-Comfort Selvedge Denim',
    fitNote: 'Easy-snap antique brass buttons and contrast caramel topstitching.',
    colorName: 'Classic Indigo',
    swatchHex: '#335375',
    altColorName: 'Charcoal Wash',
    altSwatchHex: '#464a5e',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y'],
    frontWidthFactor: 1.07,
  }),
  makeGarment({
    id: 'kb-cobalt-track-jacket',
    name: 'Boys Active Chevron Colorblock Jacket',
    session: 'kids',
    categoryKey: 'kids-boys',
    hookGroup: 'streetwear',
    category: 'Boys Windbreaker',
    price: 1699,
    fabric: 'Water-Resistant Crinkle Ripstop Nylon',
    fitNote: 'Light mesh-lined shell with bold contrast chevron panel for playground runs.',
    colorName: 'Cobalt / Plum / Chalk',
    swatchHex: '#3b4a7a',
    altColorName: 'Emerald Track',
    altSwatchHex: '#2f6b56',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y'],
    frontWidthFactor: 1.06,
  }),
  makeGarment({
    id: 'kb-ochre-waffle-polo',
    name: 'Boys Honey Mustard Waffle Knit Polo',
    session: 'kids',
    categoryKey: 'kids-boys',
    hookGroup: 'tailoring',
    category: 'Boys Knit Sweater',
    price: 1499,
    fabric: 'Marled Pure Combed Cotton Waffle Knit',
    fitNote: 'Structured knit collar & rib cuffs comfortable for festive & smart outings.',
    colorName: 'Honey Ochre',
    swatchHex: '#b37a36',
    altColorName: 'Cobalt Marl',
    altSwatchHex: '#43698c',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y'],
    frontWidthFactor: 1.05,
  }),
  makeGarment({
    id: 'kb-burgundy-check-flannel',
    name: 'Boys Maroon & Navy Woven Shirt',
    session: 'kids',
    categoryKey: 'kids-boys',
    hookGroup: 'tailoring',
    category: 'Boys Check Shirt',
    price: 1349,
    fabric: '100% Yarn-Dyed Soft Brushed Cotton',
    fitNote: 'Relaxed button-down cut worn open over tees or buttoned neat.',
    colorName: 'Burgundy Tartan',
    swatchHex: '#5c2a3a',
    altColorName: 'Pine Tartan',
    altSwatchHex: '#1f4448',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y'],
    frontWidthFactor: 1.06,
  }),
  makeGarment({
    id: 'kb-sky-studio-crewneck',
    name: 'Boys Sky Embroidered Script Crewneck',
    session: 'kids',
    categoryKey: 'kids-boys',
    hookGroup: 'streetwear',
    category: 'Boys Sweatshirt',
    price: 1299,
    originalPrice: 1699,
    homeBadge: { text: 'LOWEST ₹1,299', tone: 'lowest' },
    fabric: '360gsm Soft-Loop French Terry',
    fitNote: 'FashionView chest embroidery with snug stretch collar & ribbed cuffs.',
    colorName: 'Powder Sky',
    swatchHex: '#6c8aa6',
    altColorName: 'Sage Mint',
    altSwatchHex: '#6c8070',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y'],
    frontWidthFactor: 1.07,
  }),
  makeGarment({
    id: 'kb-sandstone-cargo-jacket',
    name: 'Boys Sahara Khaki Explorer Coat',
    session: 'kids',
    categoryKey: 'kids-boys',
    hookGroup: 'tailoring',
    category: 'Boys Outerwear',
    price: 1949,
    fabric: 'Washed Midweight Cavalry Twill',
    fitNote: 'Shoulder epaulettes, pocket flaps and smooth concealed zipper.',
    colorName: 'Warm Sandstone',
    swatchHex: '#a38d68',
    altColorName: 'Slate Khaki',
    altSwatchHex: '#5c7285',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y'],
    frontWidthFactor: 1.07,
  }),
  makeGarment({
    id: 'kb-navy-waffle-polo',
    name: 'Boys Midnight Textured Knit Sweater',
    session: 'kids',
    categoryKey: 'kids-boys',
    hookGroup: 'tailoring',
    category: 'Boys Festive Knit',
    price: 1549,
    fabric: 'Soft Merino-Cotton Blend Waffle Knit',
    fitNote: 'Smart knit placket neckline ideal for evening family gatherings.',
    colorName: 'Midnight Blue',
    swatchHex: '#2e446b',
    altColorName: 'Sienna Biscuit',
    altSwatchHex: '#935542',
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y'],
    frontWidthFactor: 1.05,
  }),
];

/**
 * Resolves items cleanly for any session/category key, interleaving Women, Men, Girls & Boys in random-mix.
 */
export function getCollectionItems(group: GroupKey): GarmentItem[] {
  if (group === 'home-mix') {
    const featuredIds = [
      'w-plum-dress',
      'm-varsity-jacket',
      'kg-blush-tulle-frock',
      'kb-sky-studio-crewneck',
      'w-terracotta-blazer',
      'm-indigo-denim',
      'kg-ruby-festive-kurti',
      'kb-teal-varsity-bomber',
      'w-mustard-sundress',
      'm-khaki-field',
      'w-sage-sundress',
      'm-heather-hoodie',
    ];
    return featuredIds
      .map((id) => GARMENTS.find((g) => g.id === id))
      .filter((g): g is GarmentItem => Boolean(g));
  }
  if (group === 'home-offers') {
    return GARMENTS.filter(
      (g) => g.homeBadge && (g.homeBadge.tone === 'offer' || g.homeBadge.tone === 'lowest')
    );
  }
  if (group === 'home-limited') {
    return GARMENTS.filter(
      (g) => g.homeBadge && (g.homeBadge.tone === 'limited' || g.homeBadge.tone === 'low-stock')
    );
  }
  if (group === 'women-all') return GARMENTS.filter((g) => g.session === 'women');
  if (group === 'men-all') return GARMENTS.filter((g) => g.session === 'men');
  if (group === 'kids-all') return GARMENTS.filter((g) => g.session === 'kids');
  if (group === 'random-mix') {
    const w = GARMENTS.filter((g) => g.session === 'women');
    const m = GARMENTS.filter((g) => g.session === 'men');
    const k = GARMENTS.filter((g) => g.session === 'kids');
    const mixed: GarmentItem[] = [];
    const maxLen = Math.max(w.length, m.length, k.length);
    for (let i = 0; i < maxLen; i++) {
      if (w[i]) mixed.push(w[i]);
      if (m[i]) mixed.push(m[i]);
      if (k[i]) mixed.push(k[i]);
    }
    return mixed;
  }
  return GARMENTS.filter((g) => g.categoryKey === group);
}
