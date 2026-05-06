import CartItem from './CartItem'

export default function CartPanel({ cart, onCheckout, onUpdateQty, onRemove }) {
  if (cart.items.length === 0) {
    return (
      <section className="cart-panel cart-panel--empty">
        <h2 className="cart-title">Current Order</h2>
        <p>Cart is empty. Add products to get started.</p>
      </section>
    )
  }

  return (
    <section className="cart-panel">
      <h2 className="cart-title">Current Order</h2>

      <div className="cart-items">
        {cart.items.map((item) => (
          <CartItem key={item.id} item={item} onQtyChange={onUpdateQty} onRemove={onRemove} />
        ))}
      </div>

      <div className="cart-footer">
        <div className="cart-total">
          <span>Total</span>
          <strong>${cart.total.toFixed(2)}</strong>
        </div>
        <button type="button" onClick={onCheckout} className="checkout-btn">
          Checkout ({cart.count} items)
        </button>
      </div>
    </section>
  )
}
