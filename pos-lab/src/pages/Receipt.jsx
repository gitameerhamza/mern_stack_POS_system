import { useParams, Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'

export default function Receipt() {
  const { orderId } = useParams()

  return (
    <div className="receipt-card">
      <CheckCircle2 className="receipt-icon" aria-hidden="true" />
      <h2 className="receipt-title">Order Confirmed</h2>
      <p className="receipt-message">Your payment was successful.</p>
      <p className="receipt-ref">
        Reference: <span className="receipt-code">{orderId}</span>
      </p>
      <Link to="/" className="receipt-link">
        Start New Order
      </Link>
    </div>
  )
}
