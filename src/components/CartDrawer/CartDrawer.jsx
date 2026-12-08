import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../data/products'
import './CartDrawer.css'

const FREE_SHIPPING = 99

function CartDrawer() {
  const { items, count, subtotal, isOpen, closeCart, updateQty, removeItem } = useCart()
  const left = Math.max(0, FREE_SHIPPING - subtotal)

  // Close on Escape + stop page scrolling while open
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeCart()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, closeCart])

  return (
    <div className={`cart ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
      <div className="cart__overlay" onClick={closeCart} />

      <aside className="cart__panel" role="dialog" aria-label="Shopping bag">
        <header className="cart__head">
          <h3>Your Bag <span>({count})</span></h3>
          <button onClick={closeCart} aria-label="Close"><X size={22} /></button>
        </header>

        {items.length === 0 ? (
          <div className="cart__empty">
            <ShoppingBag size={48} strokeWidth={1.2} />
            <p>Your bag is empty</p>
            <Link to="/shop" className="btn btn-primary" onClick={closeCart}>
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="cart__shipping">
              {left > 0 ? (
                <p>Add <strong>{formatPrice(left)}</strong> more for free shipping</p>
              ) : (
                <p>🎉 You've unlocked <strong>free shipping</strong></p>
              )}
              <div className="cart__bar">
                <span style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING) * 100)}%` }} />
              </div>
            </div>

            <ul className="cart__items">
              {items.map((item) => (
                <li key={item.key} className="cart__item">
                  <Link
                    to={`/product/${item.id}`}
                    onClick={closeCart}
                    className={`cart__thumb ${item.product.cutout ? 'is-cutout' : ''}`}
                  >
                    <img src={item.product.image} alt={item.product.name} />
                  </Link>
                  <div className="cart__details">
                    <Link to={`/product/${item.id}`} onClick={closeCart} className="cart__name">
                      {item.product.name}
                    </Link>
                    <span className="cart__meta">Size: {item.size}</span>
                    <div className="cart__row">
                      <div className="qty qty--sm">
                        <button onClick={() => updateQty(item.key, item.qty - 1)} aria-label="Decrease">
                          <Minus size={14} />
                        </button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.key, item.qty + 1)} aria-label="Increase">
                          <Plus size={14} />
                        </button>
                      </div>
                      <strong>{formatPrice(item.product.price * item.qty)}</strong>
                    </div>
                  </div>
                  <button className="cart__remove" onClick={() => removeItem(item.key)} aria-label="Remove">
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>

            <footer className="cart__foot">
              <div className="cart__total">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p className="cart__note">Shipping & taxes calculated at checkout.</p>
              <button className="btn btn-primary cart__checkout">Checkout</button>
              <button className="cart__continue" onClick={closeCart}>Continue Shopping</button>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}

export default CartDrawer
