import { Link } from 'react-router-dom'
import { ArrowRight, Play, Award, Star, ShoppingBag } from 'lucide-react'
import { getProduct, formatPrice } from '../../data/products'
import './Hero.css'

// The product shown in the hero. Its `heroImage` is a photo without background
// (transparent PNG/WebP) so the model sits inside the glowing circle.
const HERO_PRODUCT = getProduct('ivory-chikankari-suit')
const AVATARS = ['/images/v1.webp', '/images/v4.webp', '/images/v8.webp']

function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__tag anim" style={{ '--d': '0.1s' }}>New Collection 2026</span>
          <h1 className="hero__title anim" style={{ '--d': '0.2s' }}>
            Timeless
            <span>Elegance</span>
          </h1>
          <p className="hero__text anim" style={{ '--d': '0.35s' }}>
            Modern silhouettes. Thoughtful details.
            <br />
            Pieces to cherish, wear, and love forever.
          </p>
          <div className="hero__buttons anim" style={{ '--d': '0.5s' }}>
            <Link to="/shop" className="btn btn-primary">
              Explore Collection <ArrowRight size={16} />
            </Link>
            <button className="hero__play">
              <span className="hero__play-icon"><Play size={14} fill="currentColor" /></span>
              Watch Latest Show
            </button>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__glow" />
          <div className="hero__podium-top" />

          <Link to={`/product/${HERO_PRODUCT.id}`} className="hero__model-link" aria-label={HERO_PRODUCT.name}>
            <img
              className="hero__model"
              src={HERO_PRODUCT.heroImage || HERO_PRODUCT.image}
              alt={HERO_PRODUCT.name}
              fetchPriority="high"
            />
          </Link>

          <div className="hero__podium" />
          <div className="hero__podium-lip" />

          <Link to={`/product/${HERO_PRODUCT.id}`} className="hero__tagcard">
            <span>
              <small>{HERO_PRODUCT.name}</small>
              <strong>{formatPrice(HERO_PRODUCT.price)}</strong>
            </span>
            <i><ShoppingBag size={15} /></i>
          </Link>

          <span className="hero__badge hero__badge--quality">
            <Award size={14} /> Quality
          </span>
          <span className="hero__badge hero__badge--premium">
            <Award size={14} /> Premium
          </span>

          <div className="hero__rating">
            <div className="hero__avatars">
              {AVATARS.map((src) => (
                <img key={src} src={src} alt="" />
              ))}
            </div>
            <div>
              <div className="hero__stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} fill="currentColor" />
                ))}
                <strong>4.8</strong>
              </div>
              <small>2,450+ Reviews</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
