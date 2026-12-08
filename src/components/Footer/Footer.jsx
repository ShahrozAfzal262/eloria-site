import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUp, Send } from 'lucide-react'
import './Footer.css'

const shopLinks = ['New Arrivals', 'Best Sellers', 'Summer Collection', 'Sale']
const YEAR = new Date().getFullYear()
const companyLinks = ['About Us', 'Sustainability', 'Terms of Service', 'Privacy Policy']

function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setDone(true)
    setEmail('')
  }

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <h3>Eloria<span>.</span></h3>
            <p>
              Premium fashion for the modern individual. Elevating your everyday style
              with timeless elegance.
            </p>
          </div>

          <div>
            <h4>Shop</h4>
            <ul>
              {shopLinks.map((l) => (
                <li key={l}><Link to="/shop">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              {companyLinks.map((l) => (
                <li key={l}><a href="#">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Newsletter</h4>
            <p>Subscribe to receive updates and exclusive offers.</p>
            <form className="footer__form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" aria-label="Subscribe">
                <Send size={16} />
              </button>
            </form>
            {done && <small className="footer__thanks">Thank you for subscribing!</small>}
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {YEAR} Eloria Fashion. All rights reserved.</p>
          <a href="#top" className="footer__top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
