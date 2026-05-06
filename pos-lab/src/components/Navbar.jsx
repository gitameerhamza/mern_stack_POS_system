import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { ShoppingCart, Store } from 'lucide-react'

export default function Navbar() {
  const { count } = useCart()
  const location = useLocation()
  const isCheckoutPage = location.pathname.startsWith('/checkout')

  return (
    <nav className="top-nav">
      <div className="nav-content">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <Store size={18} />
          </span>
          <span className="brand-text">QuickPOS</span>
        </Link>

        <Link to="/checkout" className={`cart-link ${isCheckoutPage ? 'cart-link--active' : ''}`}>
          <ShoppingCart size={18} />
          <span>Checkout</span>
          {count > 0 && <span className="cart-badge">{count}</span>}
        </Link>
      </div>
    </nav>
  )
}
