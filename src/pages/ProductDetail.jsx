import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ChevronRight, Star, Heart, Minus, Plus, ShoppingBag, Check,
  Truck, RotateCcw, ShieldCheck, ChevronDown, Ruler, Share2,
} from 'lucide-react'
import products, { getProduct, formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard/ProductCard'
import Reveal from '../components/Reveal/Reveal'
import './ProductDetail.css'

// Different views of the same photo for the thumbnail gallery
const VIEWS = [
  { label: 'Full look', pos: '50% 0%', scale: 1 },
  { label: 'Close-up', pos: '50% 20%', scale: 1.7 },
  { label: 'Details', pos: '50% 75%', scale: 1.6 },
]

function ProductDetail() {
  const { id } = useParams()
  const product = getProduct(id)

  if (!product) {
    return (
      <div className="container pd-missing">
        <h2>Product not found</h2>
        <Link to="/shop" className="btn btn-primary">Back to Shop</Link>
      </div>
    )
  }

  // key resets the form state when you open another product
  return <ProductView key={product.id} product={product} />
}

function ProductView({ product }) {
  const { addToCart } = useCart()
  const [view, setView] = useState(0)
  const [size, setSize] = useState('')
  const [color, setColor] = useState(product.colors[0])
  const [qty, setQty] = useState(1)
  const [liked, setLiked] = useState(false)
  const [added, setAdded] = useState(false)
  const [sizeError, setSizeError] = useState(false)
  const [openTab, setOpenTab] = useState('details')
  const [zoom, setZoom] = useState({ active: false, x: 50, y: 50 })

  const related = products.filter((p) => p.id !== product.id).slice(0, 4)
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0
  const current = VIEWS[view]

  const handleAdd = () => {
    if (!size) {
      setSizeError(true)
      return
    }
    addToCart(product.id, size, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  const handleZoom = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setZoom({
      active: true,
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    })
  }

  const tabs = [
    { id: 'details', title: 'Product Details', body: product.description },
    { id: 'fabric', title: 'Fabric & Care', body: product.fabric },
    {
      id: 'shipping',
      title: 'Shipping & Returns',
      body: 'Free shipping on orders above $99. Delivered in 3–5 working days. Easy returns within 30 days of delivery.',
    },
  ]

  const imgStyle = zoom.active
    ? { objectPosition: current.pos, transformOrigin: `${zoom.x}% ${zoom.y}%`, transform: 'scale(2)' }
    : { objectPosition: current.pos, transformOrigin: current.pos, transform: `scale(${current.scale})` }

  return (
    <div className="pd page-enter">
      <div className="container">
        <nav className="pd__crumbs">
          <Link to="/">Home</Link> <ChevronRight size={13} />
          <Link to={`/shop?category=${product.category}`}>{product.category}</Link>
          <ChevronRight size={13} /> <span>{product.name}</span>
        </nav>

        <div className="pd__grid">
          {/* ---------- Gallery ---------- */}
          <div className="pd__gallery">
            <div className="pd__thumbs">
              {VIEWS.map((v, i) => (
                <button
                  key={v.label}
                  className={`pd__thumb ${i === view ? 'is-active' : ''} ${product.cutout ? 'is-cutout' : ''}`}
                  onClick={() => setView(i)}
                  aria-label={v.label}
                >
                  <img
                    src={product.image}
                    alt=""
                    style={{ objectPosition: v.pos, transform: `scale(${v.scale})`, transformOrigin: v.pos }}
                  />
                </button>
              ))}
            </div>

            <div
              className={`pd__main ${product.cutout ? 'is-cutout' : ''}`}
              onMouseMove={handleZoom}
              onMouseLeave={() => setZoom((z) => ({ ...z, active: false }))}
            >
              <img key={view} src={product.image} alt={product.name} style={imgStyle} />
              <div className="pd__tags">
                {product.badge && <span className="pd__badge">{product.badge}</span>}
                {discount > 0 && <span className="pd__sale">-{discount}%</span>}
              </div>
              <span className="pd__hint">Hover to zoom</span>
            </div>
          </div>

          {/* ---------- Info ---------- */}
          <div className="pd__info">
            <div className="pd__top">
              <span className="pd__cat">{product.category}</span>
              <span className="pd__stock"><i /> In stock</span>
            </div>

            <h1>{product.name}</h1>

            <div className="pd__rating">
              <span className="pd__stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={i < Math.round(product.rating) ? 'currentColor' : 'none'} />
                ))}
              </span>
              <strong>{product.rating}</strong>
              <span>({product.reviews} reviews)</span>
            </div>

            <div className="pd__price">
              <strong>{formatPrice(product.price)}</strong>
              {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
              {discount > 0 && <span>Save {discount}%</span>}
            </div>

            <p className="pd__desc">{product.description}</p>

            <div className="pd__divider" />

            <div className="pd__option">
              <span className="pd__label">Color</span>
              <div className="pd__colors">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    className={c === color ? 'is-active' : ''}
                    style={{ '--swatch': c }}
                    onClick={() => setColor(c)}
                    aria-label={`Color ${c}`}
                  />
                ))}
              </div>
            </div>

            <div className="pd__option">
              <div className="pd__label-row">
                <span className="pd__label">
                  Size {sizeError && <em>— please select a size</em>}
                </span>
                <button className="pd__guide"><Ruler size={14} /> Size guide</button>
              </div>
              <div className={`pd__sizes ${sizeError ? 'has-error' : ''}`}>
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    className={s === size ? 'is-active' : ''}
                    onClick={() => {
                      setSize(s)
                      setSizeError(false)
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="pd__actions">
              <div className="qty">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">
                  <Minus size={15} />
                </button>
                <span>{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} aria-label="Increase">
                  <Plus size={15} />
                </button>
              </div>

              <button className={`btn btn-primary pd__add ${added ? 'is-added' : ''}`} onClick={handleAdd}>
                {added ? <Check size={18} /> : <ShoppingBag size={18} />}
                {added ? 'Added to Bag' : 'Add to Bag'}
              </button>

              <button
                className={`pd__icon-btn ${liked ? 'is-liked' : ''}`}
                onClick={() => setLiked((l) => !l)}
                aria-label="Add to wishlist"
              >
                <Heart size={19} fill={liked ? 'currentColor' : 'none'} />
              </button>
              <button className="pd__icon-btn" aria-label="Share">
                <Share2 size={18} />
              </button>
            </div>

            <ul className="pd__perks">
              <li>
                <span><Truck size={18} /></span>
                <div><strong>Free Shipping</strong><small>Orders over $99</small></div>
              </li>
              <li>
                <span><RotateCcw size={18} /></span>
                <div><strong>Easy Returns</strong><small>Within 30 days</small></div>
              </li>
              <li>
                <span><ShieldCheck size={18} /></span>
                <div><strong>Secure</strong><small>Safe checkout</small></div>
              </li>
            </ul>

            <div className="pd__tabs">
              {tabs.map((t) => (
                <div key={t.id} className={`pd__tab ${openTab === t.id ? 'is-open' : ''}`}>
                  <button onClick={() => setOpenTab(openTab === t.id ? '' : t.id)}>
                    {t.title} <ChevronDown size={17} />
                  </button>
                  <div className="pd__tab-body">
                    <p>{t.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ---------- Related ---------- */}
        <section className="pd__related">
          <Reveal className="section-title">
            <div>
              <span className="script">You may</span>
              <h2>Also Like</h2>
            </div>
            <Link to="/shop" className="link-arrow">View All</Link>
          </Reveal>
          <div className="products__grid">
            {related.map((p, i) => (
              <Reveal key={p.id} delay={i * 100}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default ProductDetail
