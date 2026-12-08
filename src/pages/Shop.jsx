import { useSearchParams } from 'react-router-dom'
import products, { categories } from '../data/products'
import ProductCard from '../components/ProductCard/ProductCard'
import Reveal from '../components/Reveal/Reveal'
import './Shop.css'

function Shop() {
  const [params, setParams] = useSearchParams()
  const active = categories.includes(params.get('category')) ? params.get('category') : 'All'
  const list = active === 'All' ? products : products.filter((p) => p.category === active)

  const choose = (cat) => setParams(cat === 'All' ? {} : { category: cat })

  return (
    <div className="shop page-enter">
      <header className="shop__hero">
        <span className="script">Discover</span>
        <h1>The Collection</h1>
        <p>Timeless pieces, thoughtfully made for every moment.</p>
      </header>

      <div className="container">
        <div className="shop__filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={cat === active ? 'is-active' : ''}
              onClick={() => choose(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="shop__count">{list.length} products</p>

        <div className="products__grid" key={active}>
          {list.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Shop
