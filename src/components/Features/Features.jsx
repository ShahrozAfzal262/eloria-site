import { Truck, Package, ShieldCheck, Headphones } from 'lucide-react'
import Reveal from '../Reveal/Reveal'
import './Features.css'

const features = [
  { icon: Truck, title: 'Free Shipping', text: 'On all orders above $99' },
  { icon: Package, title: 'Easy Returns', text: '30-day return policy' },
  { icon: ShieldCheck, title: 'Secure Payment', text: 'Safe & encrypted checkout' },
  { icon: Headphones, title: '24/7 Support', text: "We're here to help" },
]

function Features() {
  return (
    <section className="features">
      <div className="container features__grid">
        {features.map(({ icon: Icon, title, text }, i) => (
          <Reveal className="features__item" key={title} delay={i * 100}>
            <Icon size={24} strokeWidth={1.5} />
            <h4>{title}</h4>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Features
