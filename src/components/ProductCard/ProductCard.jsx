import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Heart, Star, Check } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../data/products'
import './ProductCard.css'

function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [liked, setLiked] = useState(false)
  const [added, setAdded] = useState(false)

  const handleAdd = (e) => {
    e.preventDefault()
    const size = product.sizes.includes('M') ? 'M' : product.sizes[0]
    addToCart(product.id, size)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  const handleLike = (e) => {
    e.preventDefault()
    setLiked((l) => !l)
  }

  return (
    <Link to={`/product/${product.id}`} className="pcard">
      <div className={`pcard__image ${product.cutout ? 'is-cutout' : ''}`}>
        <img src={product.image} alt={product.name} loading="lazy" />

        {product.badge && <span className="pcard__badge">{product.badge}</span>}

        <button
          className={`pcard__like ${liked ? 'is-liked' : ''}`}
          onClick={handleLike}
          aria-label="Add to wishlist"
        >
          <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
        </button>

        <button className={`pcard__add ${added ? 'is-added' : ''}`} onClick={handleAdd}>
          {added ? <Check size={16} /> : <ShoppingBag size={16} />}
          {added ? 'Added' : 'Add to Bag'}
        </button>
      </div>

      <div className="pcard__info">
        <span className="pcard__cat">{product.category}</span>
        <h3>{product.name}</h3>
        <div className="pcard__row">
          <div className="pcard__price">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
          </div>
          <span className="pcard__rating">
            <Star size={13} fill="currentColor" /> {product.rating}
          </span>
        </div>
      </div>
    </Link>
  )
}

export default ProductCard
