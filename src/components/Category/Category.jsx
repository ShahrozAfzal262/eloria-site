import { Link } from 'react-router-dom'
import { ArrowRight, Plus } from 'lucide-react'
import Reveal from '../Reveal/Reveal'
import './Category.css'

const categories = [
  { name: 'Dresses', image: '/images/e6.jfif' },
  { name: 'Kurtis', image: '/images/e3.avif', cutout: true },
  { name: 'Formals', image: '/images/e1.jfif' },
  { name: 'Casual', image: '/images/e4.avif', cutout: true },
]

function Category() {
  return (
    <section className="category" id="category">
      <div className="container">
        <Reveal className="section-title">
          <div>
            <span className="script">Shop by</span>
            <h2>Category</h2>
          </div>
          <Link to="/shop" className="link-arrow">
            View All <ArrowRight size={14} />
          </Link>
        </Reveal>

        <div className="category__grid">
          {categories.map((cat, i) => (
            <Reveal key={cat.name} delay={i * 100}>
            <Link to={`/shop?category=${cat.name}`} className="category__card">
              <div className={`category__image ${cat.cutout ? 'is-cutout' : ''}`}>
                <img src={cat.image} alt={cat.name} loading="lazy" />
                <span className="category__plus"><Plus size={16} /></span>
              </div>
              <div className="category__info">
                <h3>{cat.name}</h3>
                <span>
                  Shop Now <ArrowRight size={14} />
                </span>
              </div>
            </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Category
