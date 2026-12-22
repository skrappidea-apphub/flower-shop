import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import api from '../services/api'

const Checkout = () => {
  const { cart, total, clearCart } = useCart()
  const navigate = useNavigate()
  const [deliveryDate, setDeliveryDate] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handlePay = async () => {
    if (!deliveryDate) {
      setError('Please select a delivery date')
      return
    }
    setLoading(true)
    setError('')

    try {
      const orderData = {
        items: cart.map(i => ({
          productId: i.id || i._id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          image: i.image || i.images?.[0]
        })),
        shippingAddress: {
          fullName: 'Customer',
          phone: '9999999999',
          street: 'Delivery Address',
          city: 'City',
          pincode: '000000'
        },
        paymentMethod: 'demo',
        totalAmount: total,
        paymentId: `pay_${Date.now()}`,
        deliveryDate,
        deliverySlot: '10:00 AM - 1:00 PM'
      }

      await api.post('/orders', orderData)
      clearCart()
      navigate('/orders', { state: { success: true } })
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Make sure backend is running.')
    } finally {
      setLoading(false)
    }
  }

  if (!cart || cart.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '60px' }}>
        <h2>Your cart is empty</h2>
        <a href="/products" className="btn" style={{ marginTop: '16px', display: 'inline-block' }}>Continue Shopping</a>
      </div>
    )
  }

  return (
    <div className="container" style={{ padding: '40px 20px', maxWidth: '600px' }}>
      <h1>Checkout</h1>
      {error && <div className="alert alert-error">{error}</div>}

      <div className="card" style={{ padding: '20px', margin: '20px 0' }}>
        <h3>Order Summary</h3>
        {cart.map(item => (
          <div key={item.id || item._id} style={{ display: 'flex', justifyContent: 'space-between', margin: '8px 0' }}>
            <span>{item.name} × {item.quantity}</span>
            <span>₹{item.price * item.quantity}</span>
          </div>
        ))}
        <hr />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '18px' }}>
          <span>Total</span>
          <span>₹{total}</span>
        </div>
      </div>

      <div className="card" style={{ padding: '20px' }}>
        <div className="form-group">
          <label>Delivery Date</label>
          <input
            type="date"
            value={deliveryDate}
            onChange={e => setDeliveryDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
          />
        </div>
        <button onClick={handlePay} className="btn" style={{ width: '100%', marginTop: '16px' }} disabled={loading}>
          {loading ? 'Placing Order...' : `Place Order - ₹${total}`}
        </button>
      </div>
    </div>
  )
}

export default Checkout