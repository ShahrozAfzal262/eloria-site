// All products of the store. Add a new object here to add a new product.
// `cutout: true` = photo has a white background (it blends into the card).
// `heroImage` = photo without background (transparent WebP/PNG) for the hero.

const products = [
  {
    id: 'royal-blue-angrakha',
    name: 'Royal Blue Angrakha',
    category: 'Dresses',
    price: 189,
    oldPrice: 239,
    image: '/images/v9.webp',
    rating: 4.9,
    reviews: 214,
    colors: ['#1f3f8a', '#c9a96a'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'Best Seller',
    description:
      'A flared angrakha frock in royal blue with an overlapping wrap neckline, gold tilla stripes and a broad woven border at the hem. Finished with a sheer matching dupatta.',
    fabric: 'Cotton net frock with chiffon dupatta. Dry clean only.',
  },
  {
    id: 'midnight-embellished-gown',
    name: 'Midnight Embellished Gown',
    category: 'Dresses',
    price: 329,
    oldPrice: 399,
    image: '/images/v5.webp',
    rating: 4.9,
    reviews: 96,
    colors: ['#14324a', '#0f1a26'],
    sizes: ['XS', 'S', 'M', 'L'],
    badge: 'Party Wear',
    description:
      'A floor-length gown in deep midnight teal, hand-embellished with sequins and beads across a voluminous skirt, with sheer embroidered sleeves and a fitted bodice.',
    fabric: 'Embellished net over silk lining. Professional dry clean only.',
  },
  {
    id: 'navy-zari-kurta-set',
    name: 'Navy Zari Kurta Set',
    category: 'Kurtis',
    price: 145,
    oldPrice: 175,
    image: '/images/v6.webp',
    rating: 4.8,
    reviews: 158,
    colors: ['#1b2440', '#c9a96a'],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'New',
    description:
      'A straight navy kurta with gold zari and pearl embroidery along the neckline and cuffs, styled with an embroidered open jacket for a graceful evening look.',
    fabric: 'Raw silk kurta, organza jacket. Dry clean only.',
  },
  {
    id: 'black-embroidered-frock',
    name: 'Black Embroidered Frock',
    category: 'Casual',
    price: 89,
    oldPrice: 115,
    image: '/images/v2.webp',
    rating: 4.7,
    reviews: 241,
    colors: ['#1c1917', '#c2542d'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'A long black frock covered in bold multicolour thread embroidery in rust, teal and mustard, with a gathered waist and full sleeves. Easy to wear, hard to forget.',
    fabric: 'Printed and embroidered lawn. Machine wash cold, dry in shade.',
  },
  {
    id: 'ivory-chikankari-suit',
    name: 'Ivory Chikankari Suit',
    category: 'Kurtis',
    price: 159,
    oldPrice: 199,
    image: '/images/v3.webp',
    heroImage: '/images/v3-cutout.webp',
    rating: 4.9,
    reviews: 312,
    colors: ['#f7f3ee', '#c93a5c'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'Trending',
    description:
      'A soft ivory kurta with rose-pink chikankari embroidery, paired with straight white trousers and a sheer dupatta with a matching embroidered border.',
    fabric: 'Cambric cotton kurta, organza dupatta. Gentle hand wash.',
  },
  {
    id: 'emerald-pleated-maxi',
    name: 'Emerald Pleated Maxi',
    category: 'Casual',
    price: 99,
    image: '/images/v1.webp',
    rating: 4.6,
    reviews: 87,
    colors: ['#1f3a2e', '#d8c1a4'],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'A flowing bottle-green maxi with a V-neck, pintucked yoke and full balloon sleeves. Light, breezy and made for all-day comfort.',
    fabric: 'Viscose crepe. Machine wash cold, warm iron.',
  },
  {
    id: 'navy-chiffon-anarkali',
    name: 'Navy Chiffon Anarkali',
    category: 'Formals',
    price: 219,
    oldPrice: 259,
    image: '/images/v4.webp',
    rating: 4.8,
    reviews: 132,
    colors: ['#1d2257', '#0f1a26'],
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'A floor-length anarkali in deep navy chiffon with a buttoned bodice, sheer sleeves and a soft flowing dupatta. Simple, elegant and timeless.',
    fabric: 'Chiffon with silk lining. Dry clean only.',
  },
  {
    id: 'noir-sequin-dupatta-suit',
    name: 'Noir Sequin Dupatta Suit',
    category: 'Formals',
    price: 249,
    oldPrice: 299,
    image: '/images/v7.webp',
    rating: 4.9,
    reviews: 104,
    colors: ['#141414', '#c9a96a'],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Limited',
    description:
      'A classic black three-piece with a button-down kurta, straight trousers and a net dupatta scattered with gold sequins. Made for weddings and festive nights.',
    fabric: 'Cotton silk kurta and trousers, net dupatta. Dry clean only.',
  },
  {
    id: 'teal-flowing-maxi',
    name: 'Teal Flowing Maxi',
    category: 'Dresses',
    price: 175,
    image: '/images/v8.webp',
    rating: 4.7,
    reviews: 76,
    colors: ['#0e5a7a', '#1c1917'],
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'A vibrant teal maxi with an empire waist, sheer sleeves and a full flared skirt, finished with a matching chiffon dupatta.',
    fabric: 'Chiffon with crepe lining. Dry clean recommended.',
  },
]

export const categories = ['All', 'Dresses', 'Kurtis', 'Formals', 'Casual']

export const getProduct = (id) => products.find((p) => p.id === id)

export const formatPrice = (n) => `$${n.toFixed(2)}`

export default products
