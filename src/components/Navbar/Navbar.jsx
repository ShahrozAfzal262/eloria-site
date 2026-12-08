import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import './Navbar.css'

const links = [
  { label: 'Shop', to: '/shop' },
  { label: 'Deals', to: '/#deals' },
  { label: 'Collections', to: '/#category' },
  { label: 'Lookbook', to: '/#lookbook' },
  { label: 'Contact', to: '/#contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { count, openCart } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo" onClick={close}>
          Eloria
        </Link>

        <nav className={`navbar__links ${open ? 'is-open' : ''}`}>
          {links.map((link) => (
            <NavLink key={link.label} to={link.to} onClick={close} end>
              {link.label}
            </NavLink>
          ))}
          <Link to="/shop" className="btn btn-primary navbar__mobile-cta" onClick={close}>
            Shop Now
          </Link>
        </nav>

        <div className="navbar__actions">
          <Link to="/shop" aria-label="Search" onClick={close}><Search size={18} /></Link>
          <button aria-label="Account"><User size={18} /></button>
          <button aria-label="Cart" className="navbar__cart" onClick={() => { close(); openCart() }}>
            <ShoppingBag size={18} />
            {count > 0 && <span key={count}>{count}</span>}
          </button>
          <Link to="/shop" className="btn btn-primary navbar__cta">Shop Now</Link>
          <button
            className="navbar__toggle"
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
