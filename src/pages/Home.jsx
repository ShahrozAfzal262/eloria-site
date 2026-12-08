import Hero from '../components/Hero/Hero'
import Features from '../components/Features/Features'
import Category from '../components/Category/Category'
import Products from '../components/Products/Products'
import Promo from '../components/Promo/Promo'

function Home() {
  return (
    <div className="page-enter">
      <Hero />
      <Features />
      <Category />
      <Products />
      <Promo />
    </div>
  )
}

export default Home
