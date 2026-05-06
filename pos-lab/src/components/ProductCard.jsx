import { Package, Plus } from 'lucide-react'

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-card__icon" aria-hidden="true">
        <Package size={22} />
      </div>
      <h3 className="product-card__name">{product.name}</h3>
      <p className="product-card__meta">{product.category}</p>

      <div className="product-card__footer">
        <span className="price-tag">${product.price.toFixed(2)}</span>
        <button type="button" onClick={() => onAdd(product)} className="add-btn">
          <Plus size={14} />
          <span>Add</span>
        </button>
      </div>
    </article>
  )
}
