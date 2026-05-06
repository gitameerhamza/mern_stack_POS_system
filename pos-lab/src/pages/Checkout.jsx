import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart'

export default function Checkout() {
  const cart = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [processing, setProcessing] = useState(false)

  useEffect(() => {
    if (cart.count === 0) navigate('/', { replace: true })
  }, [cart.count, navigate])

  const isValid = useMemo(
    () =>
      form.name.trim().length >= 3 &&
      form.email.includes('@') &&
      form.phone.trim().length >= 10,
    [form]
  )

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!isValid || processing) return

    setProcessing(true)
    await new Promise((resolve) => setTimeout(resolve, 1200))

    const orderId = `POS-${Date.now().toString(36).toUpperCase()}`
    cart.clearCart()
    navigate(`/receipt/${orderId}`)
  }

  return (
    <div className="checkout-card">
      <h2 className="checkout-title">Complete Order</h2>
      <p className="checkout-subtitle">Enter customer details to finalize payment.</p>

      <form onSubmit={handleSubmit} className="checkout-form">
        <div className="field-group">
          <label htmlFor="customer-name" className="form-label">
            Customer name
          </label>
          <input
            id="customer-name"
            type="text"
            placeholder="Ameer Hamza"
            value={form.name}
            onChange={(event) => handleChange('name', event.target.value)}
            className="form-input"
          />
        </div>

        <div className="field-group">
          <label htmlFor="customer-email" className="form-label">
            Email
          </label>
          <input
            id="customer-email"
            type="email"
            placeholder="ameer@example.com"
            value={form.email}
            onChange={(event) => handleChange('email', event.target.value)}
            className="form-input"
          />
        </div>

        <div className="field-group">
          <label htmlFor="customer-phone" className="form-label">
            Phone number
          </label>
          <input
            id="customer-phone"
            type="tel"
            placeholder="+92 300 1234567"
            value={form.phone}
            onChange={(event) => handleChange('phone', event.target.value)}
            className="form-input"
          />
        </div>

        <div className="order-summary">
          <span>Total Amount</span>
          <strong>${cart.total.toFixed(2)}</strong>
        </div>

        <button type="submit" disabled={!isValid || processing} className="submit-btn">
          {processing ? 'Processing Payment...' : 'Confirm Payment'}
        </button>
      </form>
    </div>
  )
}
