// Demo catalogue. Prices are in Moroccan dirhams (MAD).
// Product photography is generated studio imagery, embedded via ./images.js.
import { productImages } from './images.js';

const catalogue = [
  {
    id: 'obsidian-hoodie',
    name: 'Obsidian Oversized Hoodie',
    price: 549,
    category: 'Hoodies',
    description:
      'Heavyweight 400 GSM brushed fleece with a dropped shoulder, double-lined hood and tonal chest embroidery. Built for cold nights in the city.',
    sizes: ['S', 'M', 'L', 'XL'],
    gradient: 'linear-gradient(135deg, #111827 0%, #374151 55%, #6b7280 100%)',
    initials: 'OH',
    tag: 'Best seller',
  },
  {
    id: 'concrete-cargo',
    name: 'Concrete Cargo Pants',
    price: 479,
    category: 'Pants',
    description:
      'Relaxed-fit ripstop cargos with six utility pockets, adjustable bungee hems and a washed stone finish that pairs with everything.',
    sizes: ['30', '32', '34', '36'],
    gradient: 'linear-gradient(135deg, #44403c 0%, #78716c 55%, #a8a29e 100%)',
    initials: 'CC',
    tag: 'New',
  },
  {
    id: 'signal-tee',
    name: 'Signal Graphic Tee',
    price: 249,
    category: 'T-Shirts',
    description:
      'Boxy-fit tee in heavy 240 GSM cotton jersey with a screen-printed back graphic and ribbed collar that keeps its shape wash after wash.',
    sizes: ['S', 'M', 'L', 'XL'],
    gradient: 'linear-gradient(135deg, #7c2d12 0%, #c2410c 55%, #f97316 100%)',
    initials: 'SG',
    tag: null,
  },
  {
    id: 'nightshift-jacket',
    name: 'Nightshift Utility Jacket',
    price: 899,
    category: 'Jackets',
    description:
      'Water-resistant shell jacket with taped seams, a two-way zip and reflective details for after-dark visibility.',
    sizes: ['M', 'L', 'XL'],
    gradient: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 55%, #2563eb 100%)',
    initials: 'NU',
    tag: 'Limited',
  },
  {
    id: 'atlas-sweatshirt',
    name: 'Atlas Crewneck Sweatshirt',
    price: 399,
    category: 'Hoodies',
    description:
      'Garment-dyed crewneck in loopback French terry with ribbed side gussets for movement and a relaxed, cropped body.',
    sizes: ['S', 'M', 'L', 'XL'],
    gradient: 'linear-gradient(135deg, #14532d 0%, #166534 55%, #4ade80 100%)',
    initials: 'AC',
    tag: null,
  },
  {
    id: 'static-shorts',
    name: 'Static Mesh Shorts',
    price: 299,
    category: 'Pants',
    description:
      'Above-the-knee mesh shorts with a drawstring waist, side pockets and an all-over tonal print. Summer uniform, sorted.',
    sizes: ['S', 'M', 'L'],
    gradient: 'linear-gradient(135deg, #581c87 0%, #7e22ce 55%, #c084fc 100%)',
    initials: 'SM',
    tag: 'New',
  },
  {
    id: 'basement-tee',
    name: 'Basement Washed Tee',
    price: 229,
    category: 'T-Shirts',
    description:
      'Vintage-washed tee with a faded charcoal tone, single-stitch hems and a small woven label at the side seam.',
    sizes: ['S', 'M', 'L', 'XL'],
    gradient: 'linear-gradient(135deg, #27272a 0%, #52525b 55%, #a1a1aa 100%)',
    initials: 'BW',
    tag: null,
  },
  {
    id: 'monolith-cap',
    name: 'Monolith Five-Panel Cap',
    price: 179,
    category: 'Accessories',
    description:
      'Structured five-panel cap in matte nylon with an adjustable strap and embroidered monogram on the front panel.',
    sizes: ['One size'],
    gradient: 'linear-gradient(135deg, #713f12 0%, #a16207 55%, #eab308 100%)',
    initials: 'M5',
    tag: null,
  },
];

export const products = catalogue.map((p) => ({ ...p, image: productImages[p.id] }));

export const categories = ['All', ...new Set(products.map((p) => p.category))];
