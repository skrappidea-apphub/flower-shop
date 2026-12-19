import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

const Checkout = () => {
  const { cart, total, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [address, setAddress] = useState({
    fullName: user?.name || '',
    phone: '',
    street: '',
    city: '',
    pincode: ''
  })

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value })
  }

  const handlePayment = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Simulate payment gateway (Stripe / Razorpay style)
      // In production: create payment intent on backend, then confirm with Stripe.js / Razorpay
      const paymentId = `PAY_DEMO_${Date.now()}`

      const orderData = {
        items: cart.map(item => ({
          productId: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        shippingAddress: address,
        paymentMethod: 'card',
        totalAmount: total,
        paymentId
      }

      const { data } = await api.post('/orders', orderData)
      clearCart()
      navigate('/orders', { state: { success: true, orderId: data.order.id } })
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (cart.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '60px' }}>
        <p>Your cart is empty.</p>
      </div>
    )
  }

  return (
    <div className="container" style={{ padding: '40px 20px', maxWidth: '700px' }}>
      <h1 style={{ marginBottom: '24px' }}>Checkout</h1>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
        <h3 style={{ marginBottom: '12px' }}>Order Summary</h3>
        {cart.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span>{item.name} × {item.quantity}</span>
            <span>₹{item.price * item.quantity}</span>
          </div>
        ))}
        <hr style={{ margin: '12px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '18px' }}>
          <span>Total</span>
          <span>₹{total}</span>
        </div>
      </div>

      <form onSubmit={handlePayment} className="card" style={{ padding: '24px' }}>
        <h3 style={{ marginBottom: '16px' }}>Shipping Address</h3>
        <div className="form-group">
          <label>Full Name</label>
          <input name="fullName" value={address.fullName} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input name="phone" value={address.phone} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Street Address</label>
          <input name="street" value={address.street} onChange={handleChange} required />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="form-group">
            <label>City</label>
            <input name="city" value={address.city} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Pincode</label>
            <input name="pincode" value={address.pincode} onChange={handleChange} required />
          </div>
        </div>

        <div style={{ background: '#f8f9fa', padding: '16px', borderRadius: '8px', margin: '16px 0' }}>
          <p style={{ fontWeight: 500, marginBottom: '8px' }}>💳 Payment Gateway</p>
          <p style={{ fontSize: '14px', color: 'var(--text-light)' }}>
            Demo mode: Clicking "Pay Now" simulates a successful payment via payment gateway.<br />
            For production, integrate Stripe, Razorpay, or PayPal here.
          </p>
        </div>

        <button type="submit" className="btn" style={{ width: '100%', fontSize: '16px' }} disabled={loading}>
          {loading ? 'Processing Payment...' : `Pay ₹${total} Now`}
        </button>
      </form>
    </div>
  )
}

export default Checkout