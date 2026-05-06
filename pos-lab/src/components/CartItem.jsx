import { Minus, Plus, Trash2 } from 'lucide-react'

export default function CartItem({ item, onQtyChange, onRemove }) {
  return (
    <div className="cart-item">
      <div className="cart-item__details">
        <p className="cart-item__name">{item.name}</p>
        <p className="cart-item__meta">
          ${item.price.toFixed(2)} × {item.quantity}
        </p>
      </div>

      <div className="cart-item__actions">
        <button
          type="button"
          className="qty-btn"
          aria-label={`Decrease ${item.name} quantity`}
          onClick={() => onQtyChange(item.id, item.quantity - 1)}
        >
          <Minus size={13} />
        </button>
        <span className="qty-value">{item.quantity}</span>
        <button
          type="button"
          className="qty-btn"
          aria-label={`Increase ${item.name} quantity`}
          onClick={() => onQtyChange(item.id, item.quantity + 1)}
        >
          <Plus size={13} />
        </button>
        <button
          type="button"
          className="remove-btn"
          aria-label={`Remove ${item.name}`}
          onClick={() => onRemove(item.id, 0)}
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  )
}
