export type SessionKey = 'women' | 'men';

export type GroupKey =
  | 'women-all'
  | 'women-dresses'
  | 'women-tops'
  | 'men-all'
  | 'men-outerwear'
  | 'men-tops'
  | 'random-mix';

export type HookStyleGroup =
  | 'evening-dresses'
  | 'resort-dresses'
  | 'streetwear'
  | 'tailoring';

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
  session: SessionKey;
  categoryKey: Exclude<GroupKey, 'women-all' | 'men-all' | 'random-mix'>;
  hookGroup: HookStyleGroup;
  category: string;
  price: number;
  originalPrice?: number;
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
    key: 'women-all',
    session: 'women',
    label: 'All Women',
    eyebrowLeft: "WOMEN'S COLLECTION",
    eyebrowRight: 'STUDIO CURATED EDIT',
    tagline: 'Scroll horizontally to inspect every front, side & back silhouette directly on the rail.',
    ctaLabel: 'Shop Women Catalog',
  },
  {
    key: 'women-dresses',
    session: 'women',
    label: 'Dresses & Tunics',
    eyebrowLeft: 'WOMEN',
    eyebrowRight: 'DRESSES & TUNICS',
    tagline: 'Embroidered tunics, ruched knits & smocked tiered sundresses.',
    ctaLabel: 'Explore Dresses',
  },
  {
    key: 'women-tops',
    session: 'women',
    label: 'Shirts & Blazers',
    eyebrowLeft: 'WOMEN',
    eyebrowRight: 'BLOUSES & TAILORING',
    tagline: 'Satin piping shirts, dotted wrap blouses, cowl tops & tailored blazers.',
    ctaLabel: 'Explore Shirts & Blazers',
  },
  {
    key: 'men-all',
    session: 'men',
    label: 'All Men',
    eyebrowLeft: "MEN'S COLLECTION",
    eyebrowRight: 'STUDIO CURATED EDIT',
    tagline: 'Scroll horizontally across every men’s jacket, fleece, overshirt & knitwear silhouette.',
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
    key: 'random-mix',
    session: 'all',
    label: 'Random Mix',
    eyebrowLeft: 'ALL GROUPS',
    eyebrowRight: "CURATED RANDOM EDIT",
    tagline: 'A mixed studio rail blending Women’s and Men’s highlights in one continuous loop.',
    ctaLabel: 'Shop Full Studio',
  },
];

function buildPair(
  id: string,
  primaryName: string,
  primaryHex: string,
  altName: string,
  altHex: string
): ColorVariant[] {
  const v = '?v=hd5';
  return [
    {
      name: primaryName,
      hex: primaryHex,
      previewFront: `/garments/${id}-preview-front.webp${v}`,
      previewSide: `/garments/${id}-preview-side.webp${v}`,
      previewBack: `/garments/${id}-preview-back.webp${v}`,
    },
    {
      name: altName,
      hex: altHex,
      previewFront: `/garments/${id}-alt-preview-front.webp${v}`,
      previewSide: `/garments/${id}-alt-preview-side.webp${v}`,
      previewBack: `/garments/${id}-alt-preview-back.webp${v}`,
    },
  ];
}

export const GARMENTS: GarmentItem[] = [
  // ==========================================
  // WOMEN'S COLLECTION (8 STUDIO PIECES)
  // ==========================================
  {
    id: 'w-teal-tunic',
    name: 'Embroidered Keyhole Linen Tunic',
    session: 'women',
    categoryKey: 'women-dresses',
    hookGroup: 'resort-dresses',
    category: 'Embroidered Tunic',
    price: 148,
    fabric: '100% Washed European Linen with Metallic Embroidery',
    fitNote: 'Relaxed A-line drape with artisan split-neck embroidery and side hem slits.',
    colorName: 'Deep Peacock Teal',
    swatchHex: '#135570',
    frontImage: '/garments/w-teal-tunic-front.webp',
    sideImage: '/garments/w-teal-tunic-side.webp',
    backImage: '/garments/w-teal-tunic-back.webp',
    previewFront: '/garments/w-teal-tunic-preview-front.webp',
    previewSide: '/garments/w-teal-tunic-preview-side.webp',
    previewBack: '/garments/w-teal-tunic-preview-back.webp',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.06,
    colors: buildPair('w-teal-tunic', 'Peacock Teal', '#135570', 'Mulberry Plum', '#753864'),
  },
  {
    id: 'w-plum-dress',
    name: 'Ruched Jersey Tank Mini Dress',
    session: 'women',
    categoryKey: 'women-dresses',
    hookGroup: 'evening-dresses',
    category: 'Bodycon Mini Dress',
    price: 124,
    fabric: 'Soft Modal-Cotton Stretch Rib',
    fitNote: 'Sculpting side-ruched waist with scoop neckline and clean tank straps.',
    colorName: 'Deep Aubergine',
    swatchHex: '#4f2036',
    frontImage: '/garments/w-plum-dress-front.webp',
    sideImage: '/garments/w-plum-dress-side.webp',
    backImage: '/garments/w-plum-dress-back.webp',
    previewFront: '/garments/w-plum-dress-preview-front.webp',
    previewSide: '/garments/w-plum-dress-preview-side.webp',
    previewBack: '/garments/w-plum-dress-preview-back.webp',
    sizes: ['XS', 'S', 'M', 'L'],
    frontWidthFactor: 0.96,
    colors: buildPair('w-plum-dress', 'Aubergine Plum', '#4f2036', 'Forest Moss', '#355442'),
  },
  {
    id: 'w-rose-shirt',
    name: 'Piped Silk Revere Lounge Shirt',
    session: 'women',
    categoryKey: 'women-tops',
    hookGroup: 'tailoring',
    category: 'Silk Lounge Shirt',
    price: 165,
    fabric: '19-Momme Mulberry Silk Satin',
    fitNote: 'Fluid notch-lapel silhouette accented with contrast ivory piping.',
    colorName: 'Dusty Rosewater',
    swatchHex: '#ad7a79',
    frontImage: '/garments/w-rose-shirt-front.webp',
    sideImage: '/garments/w-rose-shirt-side.webp',
    backImage: '/garments/w-rose-shirt-back.webp',
    previewFront: '/garments/w-rose-shirt-preview-front.webp',
    previewSide: '/garments/w-rose-shirt-preview-side.webp',
    previewBack: '/garments/w-rose-shirt-preview-back.webp',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.06,
    colors: buildPair('w-rose-shirt', 'Rosewater', '#ad7a79', 'Seafoam Sage', '#6b9485'),
  },
  {
    id: 'w-sage-sundress',
    name: 'Smocked Botanical Tiered Sundress',
    session: 'women',
    categoryKey: 'women-dresses',
    hookGroup: 'resort-dresses',
    category: 'Tiered Sundress',
    price: 158,
    fabric: 'Organic Voile Cotton with Elastane Smocking',
    fitNote: 'Flutter ruffle straps, textured bodice smocking and airy three-tier skirt.',
    colorName: 'Eucalyptus Floral',
    swatchHex: '#7d8e77',
    frontImage: '/garments/w-sage-sundress-front.webp',
    sideImage: '/garments/w-sage-sundress-side.webp',
    backImage: '/garments/w-sage-sundress-back.webp',
    previewFront: '/garments/w-sage-sundress-preview-front.webp',
    previewSide: '/garments/w-sage-sundress-preview-side.webp',
    previewBack: '/garments/w-sage-sundress-preview-back.webp',
    sizes: ['XS', 'S', 'M', 'L'],
    frontWidthFactor: 1.02,
    colors: buildPair('w-sage-sundress', 'Eucalyptus Floral', '#7d8e77', 'Periwinkle Mist', '#6f7fa3'),
  },
  {
    id: 'w-cream-wrap',
    name: 'Swiss-Dot Tie-Waist Wrap Blouse',
    session: 'women',
    categoryKey: 'women-tops',
    hookGroup: 'resort-dresses',
    category: 'Wrap Blouse',
    price: 138,
    fabric: 'Jacquard-Dotted Cotton Viscose',
    fitNote: 'True surplice V-neck with side self-tie ribbon and buttoned cuffs.',
    colorName: 'Warm Ecru Dot',
    swatchHex: '#dbd0bd',
    frontImage: '/garments/w-cream-wrap-front.webp',
    sideImage: '/garments/w-cream-wrap-side.webp',
    backImage: '/garments/w-cream-wrap-back.webp',
    previewFront: '/garments/w-cream-wrap-preview-front.webp',
    previewSide: '/garments/w-cream-wrap-preview-side.webp',
    previewBack: '/garments/w-cream-wrap-preview-back.webp',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.05,
    colors: buildPair('w-cream-wrap', 'Warm Ecru', '#dbd0bd', 'Pale Celadon', '#cfe0d6'),
  },
  {
    id: 'w-terracotta-blazer',
    name: 'Single-Breasted Tailored Wool Blazer',
    session: 'women',
    categoryKey: 'women-tops',
    hookGroup: 'tailoring',
    category: 'Tailored Blazer',
    price: 268,
    fabric: 'Italian Brushed Wool-Crepe (Lined)',
    fitNote: 'Soft-structured shoulders, single horn button closure and flap pockets.',
    colorName: 'Burnished Terracotta',
    swatchHex: '#9d5343',
    frontImage: '/garments/w-terracotta-blazer-front.webp',
    sideImage: '/garments/w-terracotta-blazer-side.webp',
    backImage: '/garments/w-terracotta-blazer-back.webp',
    previewFront: '/garments/w-terracotta-blazer-preview-front.webp',
    previewSide: '/garments/w-terracotta-blazer-preview-side.webp',
    previewBack: '/garments/w-terracotta-blazer-preview-back.webp',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.08,
    colors: buildPair('w-terracotta-blazer', 'Terracotta', '#9d5343', 'Deep Pine', '#3b6652'),
  },
  {
    id: 'w-mustard-sundress',
    name: 'Button-Front Harvest Floral Dress',
    session: 'women',
    categoryKey: 'women-dresses',
    hookGroup: 'resort-dresses',
    category: 'Day Sundress',
    price: 142,
    fabric: 'Breathable Printed Linen-Rayon Blend',
    fitNote: 'Sweetheart bust seams, tortoiseshell buttons and gently gathered waist.',
    colorName: 'Saffron Mustard',
    swatchHex: '#bd8f37',
    frontImage: '/garments/w-mustard-sundress-front.webp',
    sideImage: '/garments/w-mustard-sundress-side.webp',
    backImage: '/garments/w-mustard-sundress-back.webp',
    previewFront: '/garments/w-mustard-sundress-preview-front.webp',
    previewSide: '/garments/w-mustard-sundress-preview-side.webp',
    previewBack: '/garments/w-mustard-sundress-preview-back.webp',
    sizes: ['XS', 'S', 'M', 'L'],
    frontWidthFactor: 1.02,
    colors: buildPair('w-mustard-sundress', 'Saffron Mustard', '#bd8f37', 'Dusk Indigo', '#4d749c'),
  },
  {
    id: 'w-navy-cowl',
    name: 'Draped Cowl-Neck Chiffon Blouse',
    session: 'women',
    categoryKey: 'women-tops',
    hookGroup: 'evening-dresses',
    category: 'Evening Blouse',
    price: 154,
    fabric: 'Double-Layered Silk Georgette',
    fitNote: 'Fluid cowl neckline with subtle metallic trim at three-quarter cuffs.',
    colorName: 'Midnight Ink',
    swatchHex: '#1b2642',
    frontImage: '/garments/w-navy-cowl-front.webp',
    sideImage: '/garments/w-navy-cowl-side.webp',
    backImage: '/garments/w-navy-cowl-back.webp',
    previewFront: '/garments/w-navy-cowl-preview-front.webp',
    previewSide: '/garments/w-navy-cowl-preview-side.webp',
    previewBack: '/garments/w-navy-cowl-preview-back.webp',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.05,
    colors: buildPair('w-navy-cowl', 'Midnight Ink', '#1b2642', 'Bordeaux Claret', '#5b2234'),
  },

  // ==========================================
  // MEN'S COLLECTION (8 STUDIO PIECES)
  // ==========================================
  {
    id: 'm-heather-hoodie',
    name: 'Graphic Statement Fleece Hoodie',
    session: 'men',
    categoryKey: 'men-tops',
    hookGroup: 'streetwear',
    category: 'Heavyweight Hoodie',
    price: 145,
    fabric: '460gsm Loopback French Terry Cotton',
    fitNote: 'Boxy studio shoulder fit with double-lined hood and kangaroo pocket.',
    colorName: 'Heather Ash',
    swatchHex: '#9fa2a7',
    frontImage: '/garments/m-heather-hoodie-front.webp',
    sideImage: '/garments/m-heather-hoodie-side.webp',
    backImage: '/garments/m-heather-hoodie-back.webp',
    previewFront: '/garments/m-heather-hoodie-preview-front.webp',
    previewSide: '/garments/m-heather-hoodie-preview-side.webp',
    previewBack: '/garments/m-heather-hoodie-preview-back.webp',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    frontWidthFactor: 1.08,
    colors: buildPair('m-heather-hoodie', 'Heather Ash', '#9fa2a7', 'Warm Stone', '#b0aca2'),
  },
  {
    id: 'm-tartan-flannel',
    name: 'Brushed Black-Watch Tartan Shirt',
    session: 'men',
    categoryKey: 'men-tops',
    hookGroup: 'tailoring',
    category: 'Tartan Flannel Shirt',
    price: 128,
    fabric: '100% Double-Brushed Cotton Flannel',
    fitNote: 'Twin flap chest pockets, curved Shirttail hem and horn buttons.',
    colorName: 'Black-Watch Tartan',
    swatchHex: '#1f4448',
    frontImage: '/garments/m-tartan-flannel-front.webp',
    sideImage: '/garments/m-tartan-flannel-side.webp',
    backImage: '/garments/m-tartan-flannel-back.webp',
    previewFront: '/garments/m-tartan-flannel-preview-front.webp',
    previewSide: '/garments/m-tartan-flannel-preview-side.webp',
    previewBack: '/garments/m-tartan-flannel-preview-back.webp',
    sizes: ['S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.06,
    colors: buildPair('m-tartan-flannel', 'Forest Tartan', '#1f4448', 'Highland Plum', '#4f2848'),
  },
  {
    id: 'm-varsity-jacket',
    name: 'Studio Chenille Crest Varsity Jacket',
    session: 'men',
    categoryKey: 'men-outerwear',
    hookGroup: 'streetwear',
    category: 'Varsity Jacket',
    price: 320,
    fabric: '24oz Melton Wool Body & Full-Grain Cream Sleeves',
    fitNote: 'Snap-front closure, striped rib trim and embroidered FashionView back.',
    colorName: 'Collegiate Navy / Bone',
    swatchHex: '#1d2740',
    frontImage: '/garments/m-varsity-jacket-front.webp',
    sideImage: '/garments/m-varsity-jacket-side.webp',
    backImage: '/garments/m-varsity-jacket-back.webp',
    previewFront: '/garments/m-varsity-jacket-preview-front.webp',
    previewSide: '/garments/m-varsity-jacket-preview-side.webp',
    previewBack: '/garments/m-varsity-jacket-preview-back.webp',
    sizes: ['S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.08,
    colors: buildPair('m-varsity-jacket', 'Collegiate Navy', '#1d2740', 'Deep Garnet', '#4c1d2b'),
  },
  {
    id: 'm-sage-crewneck',
    name: 'FashionView Pigment-Dyed Crewneck',
    session: 'men',
    categoryKey: 'men-tops',
    hookGroup: 'streetwear',
    category: 'Washed Crewneck',
    price: 118,
    fabric: '420gsm Garnet-Washed Combed Cotton',
    fitNote: 'Tonal embroidered chest script with dropped shoulders and bound ribs.',
    colorName: 'Faded Lichen Green',
    swatchHex: '#6c8070',
    frontImage: '/garments/m-sage-crewneck-front.webp',
    sideImage: '/garments/m-sage-crewneck-side.webp',
    backImage: '/garments/m-sage-crewneck-back.webp',
    previewFront: '/garments/m-sage-crewneck-preview-front.webp',
    previewSide: '/garments/m-sage-crewneck-preview-side.webp',
    previewBack: '/garments/m-sage-crewneck-preview-back.webp',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    frontWidthFactor: 1.07,
    colors: buildPair('m-sage-crewneck', 'Lichen Green', '#6c8070', 'Washed Slate', '#5d6b82'),
  },
  {
    id: 'm-khaki-field',
    name: 'Four-Pocket Cotton Twill Field Jacket',
    session: 'men',
    categoryKey: 'men-outerwear',
    hookGroup: 'tailoring',
    category: 'Field Jacket',
    price: 245,
    fabric: 'Waxed Organic Cavalry Cotton Twill',
    fitNote: 'Concealed zip placket, bellows cargo pockets and internal waist drawcord.',
    colorName: 'Sahara Khaki',
    swatchHex: '#9d8968',
    frontImage: '/garments/m-khaki-field-front.webp',
    sideImage: '/garments/m-khaki-field-side.webp',
    backImage: '/garments/m-khaki-field-back.webp',
    previewFront: '/garments/m-khaki-field-preview-front.webp',
    previewSide: '/garments/m-khaki-field-preview-side.webp',
    previewBack: '/garments/m-khaki-field-preview-back.webp',
    sizes: ['S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.08,
    colors: buildPair('m-khaki-field', 'Sahara Khaki', '#9d8968', 'Slate Cadet', '#5d7387'),
  },
  {
    id: 'm-colorblock-windbreaker',
    name: 'Chevron Paneled Nylon Track Jacket',
    session: 'men',
    categoryKey: 'men-outerwear',
    hookGroup: 'streetwear',
    category: 'Track Windbreaker',
    price: 175,
    fabric: 'Water-Repellent Crinkle Taslan Nylon',
    fitNote: 'Mock neck stand collar, cut-and-sew chevron yoke and elasticated cuffs.',
    colorName: 'Oxblood / Navy / Chalk',
    swatchHex: '#63222d',
    frontImage: '/garments/m-colorblock-windbreaker-front.webp',
    sideImage: '/garments/m-colorblock-windbreaker-side.webp',
    backImage: '/garments/m-colorblock-windbreaker-back.webp',
    previewFront: '/garments/m-colorblock-windbreaker-preview-front.webp',
    previewSide: '/garments/m-colorblock-windbreaker-preview-side.webp',
    previewBack: '/garments/m-colorblock-windbreaker-preview-back.webp',
    sizes: ['S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.06,
    colors: buildPair('m-colorblock-windbreaker', 'Oxblood / Navy', '#63222d', 'Pine / Cobalt', '#2b594b'),
  },
  {
    id: 'm-rust-knit-polo',
    name: 'Long-Sleeve Waffle Marl Knit Polo',
    session: 'men',
    categoryKey: 'men-tops',
    hookGroup: 'tailoring',
    category: 'Knit Polo Sweater',
    price: 135,
    fabric: 'Marled Cotton-Merino Waffle Knit',
    fitNote: 'Clean open johnny collar with structured contrast rib placket and cuffs.',
    colorName: 'Sienna Biscuit',
    swatchHex: '#935542',
    frontImage: '/garments/m-rust-knit-polo-front.webp',
    sideImage: '/garments/m-rust-knit-polo-side.webp',
    backImage: '/garments/m-rust-knit-polo-back.webp',
    previewFront: '/garments/m-rust-knit-polo-preview-front.webp',
    previewSide: '/garments/m-rust-knit-polo-preview-side.webp',
    previewBack: '/garments/m-rust-knit-polo-preview-back.webp',
    sizes: ['S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.05,
    colors: buildPair('m-rust-knit-polo', 'Sienna Biscuit', '#935542', 'Harbor Steel', '#4a6b7d'),
  },
  {
    id: 'm-indigo-denim',
    name: 'Heritage Whiskered Type-III Denim Jacket',
    session: 'men',
    categoryKey: 'men-outerwear',
    hookGroup: 'tailoring',
    category: 'Trucker Denim Jacket',
    price: 195,
    fabric: '13.5oz Rope-Dyed Redcast Selvedge Denim',
    fitNote: 'Classic knife-pleated front, brass shank buttons and adjustable back tabs.',
    colorName: 'Mid-Wash Indigo',
    swatchHex: '#335375',
    frontImage: '/garments/m-indigo-denim-front.webp',
    sideImage: '/garments/m-indigo-denim-side.webp',
    backImage: '/garments/m-indigo-denim-back.webp',
    previewFront: '/garments/m-indigo-denim-preview-front.webp',
    previewSide: '/garments/m-indigo-denim-preview-side.webp',
    previewBack: '/garments/m-indigo-denim-preview-back.webp',
    sizes: ['S', 'M', 'L', 'XL'],
    frontWidthFactor: 1.08,
    colors: buildPair('m-indigo-denim', 'Mid Indigo', '#335375', 'Smoked plum Wash', '#5c3156'),
  },
];

/**
 * Resolves items cleanly for any session/category key, interleaving Women & Men in random-mix.
 */
export function getCollectionItems(group: GroupKey): GarmentItem[] {
  if (group === 'women-all') {
    return GARMENTS.filter((g) => g.session === 'women');
  }
  if (group === 'men-all') {
    return GARMENTS.filter((g) => g.session === 'men');
  }
  if (group === 'random-mix') {
    const w = GARMENTS.filter((g) => g.session === 'women');
    const m = GARMENTS.filter((g) => g.session === 'men');
    const mixed: GarmentItem[] = [];
    const maxLen = Math.max(w.length, m.length);
    for (let i = 0; i < maxLen; i++) {
      if (w[i]) mixed.push(w[i]);
      if (m[i]) mixed.push(m[i]);
    }
    return mixed;
  }
  return GARMENTS.filter((g) => g.categoryKey === group);
}
