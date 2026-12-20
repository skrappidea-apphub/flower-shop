import { useEffect, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import api from '../services/api'

const Orders = () => {
  const [orders, setOrders] = useState([])
  const [selected, setSelected] = useState(null)
  const location = useLocation()

  useEffect(() => {
    api.get('/orders/my').then(res => setOrders(res.data.orders))
  }, [])

  const downloadInvoice = (order) => {
    const content = `
      BLOOMIFY INVOICE
      ================
      Order ID: ${order.id}
      Date: ${new Date(order.createdAt).toLocaleString()}
      Customer: ${order.userName}
      
      Items:
      ${order.items.map(i => `${i.name} x ${i.quantity} = ₹${i.price * i.quantity}`).join('\n')}
      
      Delivery: ${order.deliveryDate} (${order.deliverySlot})
      Total: ₹${order.totalAmount}
      Payment: ${order.paymentId}
      Status: ${order.status}
    `
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `invoice-${order.id.slice(0, 8)}.txt`
    a.click()
  }
    const { data } = await api.get(`/orders/${id}`)
    setSelected(data.order)
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1>My Orders</h1>
      {location.state?.success && <div className="alert alert-success">Order placed successfully!</div>}

      {orders.map(order => (
        <div key={order.id} className="card" style={{ padding: '16px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <strong>Order #{order.id.slice(0, 8)}</strong>
              <p>₹{order.totalAmount} • {order.status}</p>
              <p style={{ fontSize: '13px', color: '#666' }}>
                Delivery: {order.deliveryDate} ({order.deliverySlot})
              </p>
            </div>
            <button onClick={() => viewTracking(order.id)} className="btn" style={{ padding: '8px 16px', marginRight: '8px' }}>
              Track
            </button>
            <button onClick={() => downloadInvoice(order)} className="btn btn-outline" style={{ padding: '8px 16px' }}>
              Invoice
            </button>
          </div>
        </div>
      ))}

      {selected && (
        <div className="card" style={{ padding: '20px', marginTop: '20px' }}>
          <h3>Order Tracking</h3>
          {selected.tracking?.map((t, i) => (
            <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid #eee' }}>
              <strong>{t.status}</strong> — {t.message}<br />
              <small>{new Date(t.time).toLocaleString()}</small>
            </div>
          ))}
          <button onClick={() => setSelected(null)} className="btn btn-outline" style={{ marginTop: '12px' }}>Close</button>
        </div>
      )}
    </div>
  )
}

export default Orders