import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

const Checkout = () => {
  const { cart, total, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [addresses, setAddresses] = useState([])
  const [selectedAddress, setSelectedAddress] = useState(null)
  const [deliveryDate, setDeliveryDate] = useState('')
  const [deliverySlot, setDeliverySlot] = useState('10:00 AM - 1:00 PM')
  const [couponCode, setCouponCode] = useState('')
  const [discount, setDiscount] = useState(0)
  const [finalAmount, setFinalAmount] = useState(total)

  const applyCoupon = async () => {
    try {
      const { data } = await api.post('/coupons/validate', { code: couponCode, amount: total })
      setDiscount(data.discount)
      setFinalAmount(data.finalAmount)
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid coupon')
      setDiscount(0)
      setFinalAmount(total)
    }
  }

  const slots = ['10:00 AM - 1:00 PM', '1:00 PM - 4:00 PM', '4:00 PM - 7:00 PM', '7:00 PM - 9:00 PM']

  useEffect(() => {
    api.get('/addresses').then(res => {
      setAddresses(res.data.addresses)
      const def = res.data.addresses.find(a => a.isDefault) || res.data.addresses[0]
      if (def) setSelectedAddress(def)
    })
  }, [])

  const handlePay = async () => {
    if (!selectedAddress || !deliveryDate) {
      setError('Please select address and delivery date')
      return
    }
    setLoading(true)
    setError('')

    try {
      // Real payment gateway structure (Razorpay / Stripe ready)
      const paymentId = `pay_demo_${Date.now()}`

      const orderData = {
        items: cart.map(i => ({
          productId: i.id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          image: i.image || i.images?.[0]
        })),
        shippingAddress: selectedAddress,
        paymentMethod: 'razorpay',
        totalAmount: total,
        paymentId,
        deliveryDate,
        deliverySlot
      }

      const { data } = await api.post('/orders', orderData)
      clearCart()
      navigate('/orders', { state: { success: true, orderId: data.order.id } })
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed')
    } finally {
      setLoading(false)
    }
  }

  if (cart.length === 0) return <div className="container" style={{ textAlign: 'center', padding: '60px' }}>Cart is empty</div>

  return (
    <div className="container" style={{ padding: '40px 20px', maxWidth: '800px' }}>
      <h1>Checkout</h1>
      {error && <div className="alert alert-error">{error}</div>}

      <div className="card" style={{ padding: '20px', margin: '20px 0' }}>
        <h3>Delivery Address</h3>
        {addresses.length === 0 ? (
          <p>No saved addresses. <a href="/profile">Add one in Profile</a></p>
        ) : (
          addresses.map(addr => (
            <label key={addr.id} style={{ display: 'block', padding: '10px', border: selectedAddress?.id === addr.id ? '2px solid var(--primary)' : '1px solid #ddd', borderRadius: '8px', marginBottom: '8px', cursor: 'pointer' }}>
              <input type="radio" checked={selectedAddress?.id === addr.id} onChange={() => setSelectedAddress(addr)} />
              <strong> {addr.fullName}</strong> - {addr.phone}<br />
              {addr.street}, {addr.city} - {addr.pincode}
            </label>
          ))
        )}
      </div>

      <div className="card" style={{ padding: '20px', marginBottom: '20px' }}>
        <h3>Delivery Date & Time</h3>
        <div className="form-group">
          <label>Delivery Date</label>
          <input type="date" value={deliveryDate} onChange={e => setDeliveryDate(e.target.value)} min={new Date().toISOString().split('T')[0]} required />
        </div>
        <div className="form-group">
          <label>Time Slot</label>
          <select value={deliverySlot} onChange={e => setDeliverySlot(e.target.value)}>
            {slots.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="card" style={{ padding: '20px' }}>
        <h3>Order Summary</h3>
        {cart.map(i => (
          <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', margin: '6px 0' }}>
            <span>{i.name} × {i.quantity}</span>
            <span>₹{i.price * i.quantity}</span>
          </div>
        ))}
        <hr />
        <div style={{ margin: '16px 0' }}>
          <input
            placeholder="Coupon Code (e.g. BLOOM10)"
            value={couponCode}
            onChange={e => setCouponCode(e.target.value)}
            style={{ padding: '10px', width: '200px', marginRight: '8px' }}
          />
          <button onClick={applyCoupon} className="btn btn-outline">Apply</button>
          {discount > 0 && <p style={{ color: 'green', marginTop: '8px' }}>Discount: -₹{discount}</p>}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '18px' }}>
          <span>Total</span><span>₹{finalAmount}</span>
        </div>

        <div style={{ background: '#f8f9fa', padding: '12px', borderRadius: '8px', margin: '16px 0', fontSize: '14px' }}>
          💳 Payment Gateway: Razorpay / UPI / Cards / Net Banking ready.<br />
          Currently running in demo mode.
        </div>

        <button onClick={handlePay} className="btn" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Processing...' : `Pay ₹${finalAmount}`}
        </button>
      </div>
    </div>
  )
}

export default Checkout