import ProductCard from './ProductCard'

export default function ProductGrid({ products, onAdd }) {
  if (products.length === 0) {
    return <div className="empty-state">No products matched your search.</div>
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={onAdd} />
      ))}
    </div>
  )
}
