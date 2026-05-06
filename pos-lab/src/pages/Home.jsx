import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../hooks/useCart'
import SearchBar from '../components/SearchBar'
import ProductGrid from '../components/ProductGrid'
import CartPanel from '../components/CartPanel'

export default function Home() {
  const cart = useCart()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return products

    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    )
  }, [search])

  const goToCheckout = () => {
    if (cart.count === 0) return
    navigate('/checkout')
  }

  return (
    <div className="home-layout">
      <section className="catalog-section">
        <div className="catalog-header">
          <h1 className="page-title">QuickPOS Dashboard</h1>
          <p className="page-subtitle">
            Search products, add to cart, and complete checkout in a clean workflow.
          </p>
        </div>
        <SearchBar value={search} onChange={setSearch} />
        <ProductGrid products={filteredProducts} onAdd={cart.addItem} />
      </section>

      <aside className="cart-section">
        <CartPanel
          cart={cart}
          onCheckout={goToCheckout}
          onUpdateQty={cart.updateQty}
          onRemove={cart.updateQty}
        />
      </aside>
    </div>
  )
}
