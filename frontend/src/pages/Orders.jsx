import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import api from '../services/api'

const Orders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const location = useLocation()

  useEffect(() => {
    api.get('/orders/my')
      .then(res => setOrders(res.data.orders))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="container" style={{ textAlign: 'center', padding: '60px' }}>Loading orders...</div>

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ marginBottom: '24px' }}>My Orders</h1>

      {location.state?.success && (
        <div className="alert alert-success">
          🎉 Order placed successfully! Order ID: {location.state.orderId}
        </div>
      )}

      {orders.length === 0 ? (
        <p style={{ textAlign: 'center', padding: '40px' }}>You haven't placed any orders yet.</p>
      ) : (
        orders.map(order => (
          <div key={order.id} className="card" style={{ padding: '20px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <div>
                <strong>Order #{order.id.slice(0, 8)}</strong>
                <p style={{ fontSize: '13px', color: 'var(--text-light)' }}>
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{
                  background: order.status === 'confirmed' ? '#e8f5e9' : '#fff3e0',
                  color: order.status === 'confirmed' ? '#2e7d32' : '#e65100',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '13px',
                  fontWeight: 500
                }}>
                  {order.status}
                </span>
                <p style={{ fontWeight: 600, marginTop: '8px' }}>₹{order.totalAmount}</p>
              </div>
            </div>
            <div style={{ fontSize: '14px' }}>
              {order.items.map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>{item.name} × {item.quantity}</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-light)', marginTop: '12px' }}>
              Payment ID: {order.paymentId}
            </p>
          </div>
        ))
      )}
    </div>
  )
}

export default Orders