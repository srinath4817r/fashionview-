# fashionview-

Interactive, photo-driven 2.5D fashion garment rail and studio showcase built with React, TypeScript, Tailwind CSS, and Framer Motion (zero 3D models).

## Features
- **Women & Men Curated Studio Collections:** Continuous horizontal-scroll garment rails featuring 8 Women's silhouettes (`All Women`, `Dresses & Tunics`, `Shirts & Blazers`), 8 Men's silhouettes (`All Men`, `Jackets & Overshirts`, `Hoodies & Knitwear`), `Random Mix`, and full searchable `Catalog`.
- **2.5D Bowed & U-Shaped Rod Physics:** Bowed desktop and mobile U-shaped hanging rods with organic twine suspension, compact rod clasps, and smooth damped rotation from `Side` to `Front` on hover/tap.
- **Light & Dimly Lit Dark Spotlight Mode:** Toggle between crisp daylight studio and dimly lit charcoal gallery with switchable `Top Beam` downward or `Floor Uplight` beams tracking the active garment.
- **Full-Screen 360° Preview & Liquid Color-Fill:** Drag or rotate across hanger-free `Front`, `Side`, and `Back` views, switch colorway variants with a masked liquid color-fill transition, scale garments proportionally by size (`XS`–`XXL`), and animate selections straight into the responsive `Bag`.

## Security & Excluded Local Paths
- Local workstation preprocessing assets and path scripts (`scripts/`, `raw-assets/`, `node_modules/`, `dist/`, and `.env*`) are excluded in [`.gitignore`](.gitignore) so only clean frontend source and public assets are committed.

## Local Development
```bash
npm install
npm run dev
npm run build
```
