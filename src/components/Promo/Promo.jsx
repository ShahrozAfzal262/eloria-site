import { Link } from 'react-router-dom'
import { ArrowRight, Heart, Plus } from 'lucide-react'
import Reveal from '../Reveal/Reveal'
import './Promo.css'

const CUSTOMERS = ['/images/e1.jfif', '/images/e2.jfif', '/images/e6.jfif', '/images/e4.avif']

function Promo() {
  return (
    <section className="promo" id="deals">
      <div className="container">
        <Reveal className="promo__card">
          <div className="promo__content">
            <span className="promo__tag">Limited Time Only</span>
            <h2>
              Up to <span>30%</span> Off
            </h2>
            <p>On selected timeless styles and new-season must-have arrivals.</p>
            <Link to="/shop" className="btn btn-primary">
              Shop the Sale <ArrowRight size={16} />
            </Link>
          </div>

          <div className="promo__customers">
            <span className="promo__script">Top Rated by Our Customers</span>
            <div className="promo__faces">
              {CUSTOMERS.map((src) => (
                <img key={src} src={src} alt="" loading="lazy" />
              ))}
              <span className="promo__count">
                <Plus size={12} />
                250
              </span>
            </div>
            <p>
              Join 2,500+ happy shoppers who love our collections{' '}
              <Heart size={13} fill="currentColor" className="promo__heart" />
            </p>
          </div>

          <div className="promo__image">
            <img src="/images/e1.jfif" alt="Eloria sale collection" loading="lazy" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Promo
