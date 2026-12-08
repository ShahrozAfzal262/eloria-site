// All products of the store. Add a new object here to add a new product.
// `cutout: true` = photo has a white background (it blends into the card).

const products = [
  {
    id: 'pearl-bridal-gown',
    name: 'Pearl Bridal Gown',
    category: 'Dresses',
    price: 349,
    oldPrice: 420,
    image: '/images/e7.jpg',
    heroImage: '/images/e7-cutout.webp', // photo without background, used in the hero
    rating: 4.9,
    reviews: 128,
    colors: ['#f7f3ee', '#efe4d2'],
    sizes: ['XS', 'S', 'M', 'L'],
    badge: 'Bridal',
    description:
      'A luminous bridal gown hand-embellished with pearls and sequins, featuring a sculpted V-neck bodice, a flowing high-slit skirt and a soft sweeping train.',
    fabric: 'Embellished tulle over satin lining. Professional dry clean only.',
  },
  {
    id: 'rust-pintuck-kurti',
    name: 'Rust Pintuck Kurti',
    category: 'Casual',
    price: 65,
    oldPrice: 89,
    image: '/images/e4.avif',
    cutout: true,
    rating: 4.8,
    reviews: 312,
    colors: ['#d2541f', '#efe3d3'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'Best Seller',
    description:
      'A breezy cotton kurti with fine pintuck detailing at the yoke, three-quarter sleeves and side slits. Pair it with cream trousers for an effortless everyday look.',
    fabric: '100% cotton. Machine wash cold, dry in shade, warm iron.',
  },
  {
    id: 'sage-embroidered-suit',
    name: 'Sage Embroidered Suit',
    category: 'Formals',
    price: 189,
    oldPrice: 229,
    image: '/images/e2.jfif',
    rating: 4.9,
    reviews: 186,
    colors: ['#8a9a7b', '#c9b48a'],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'New',
    description:
      'A three-piece festive suit in shimmering sage jacquard with an embroidered neckline and hem, matching trousers and a flowing printed dupatta.',
    fabric: 'Jacquard shirt and trousers, chiffon dupatta. Dry clean only.',
  },
  {
    id: 'mint-lace-kurta-set',
    name: 'Mint Lace Kurta Set',
    category: 'Formals',
    price: 169,
    image: '/images/e1.jfif',
    rating: 4.7,
    reviews: 142,
    colors: ['#b9d3c2'],
    sizes: ['XS', 'S', 'M', 'L'],
    badge: 'New',
    description:
      'A long mint kurta with delicate lace borders, pearl buttons along the placket and tonal thread embroidery. Comes with a matching dupatta.',
    fabric: 'Lawn cotton with lace trims. Gentle hand wash, dry in shade.',
  },
  {
    id: 'ivory-satin-slip-dress',
    name: 'Ivory Satin Slip Dress',
    category: 'Dresses',
    price: 129,
    image: '/images/e6.jfif',
    rating: 4.8,
    reviews: 264,
    colors: ['#f4efe6', '#1c1917'],
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'A fluid satin midi dress with a folded off-shoulder neckline, thin straps and a sculpted fit. Made for evenings that deserve something special.',
    fabric: 'Satin (95% polyester, 5% elastane). Dry clean recommended.',
  },
  {
    id: 'sand-tie-neck-kurti',
    name: 'Sand Tie-Neck Kurti',
    category: 'Kurtis',
    price: 59,
    oldPrice: 75,
    image: '/images/e3.avif',
    cutout: true,
    rating: 4.6,
    reviews: 98,
    colors: ['#d8c1a4', '#1c1917'],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'A straight-cut kurti in a warm sand tone with a tasselled tie neck and subtle self-stripe texture. Easy to style for work or weekends.',
    fabric: 'Cotton blend. Machine wash cold, warm iron.',
  },
]

export const categories = ['All', 'Dresses', 'Kurtis', 'Formals', 'Casual']

export const getProduct = (id) => products.find((p) => p.id === id)

export const formatPrice = (n) => `$${n.toFixed(2)}`

export default products
