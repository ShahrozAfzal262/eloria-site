import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import products from '../../data/products'
import ProductCard from '../ProductCard/ProductCard'
import Reveal from '../Reveal/Reveal'
import './Products.css'

function Products() {
  return (
    <section className="products" id="lookbook">
      <div className="container">
        <Reveal className="section-title">
          <div>
            <span className="script">Our Latest</span>
            <h2>New Arrivals</h2>
          </div>
          <Link to="/shop" className="link-arrow">
            Shop All <ArrowRight size={14} />
          </Link>
        </Reveal>

        <div className="products__grid">
          {products.slice(0, 4).map((p, i) => (
            <Reveal key={p.id} delay={i * 100}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
