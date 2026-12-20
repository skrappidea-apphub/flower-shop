import { useEffect, useState } from 'react'
import api from '../services/api'

const Admin = () => {
  const [tab, setTab] = useState('orders')
  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [users, setUsers] = useState([])
  const [analytics, setAnalytics] = useState(null)
  const [lowStock, setLowStock] = useState([])
  const [newProduct, setNewProduct] = useState({
    name: '', category: 'Mixed', price: '', stock: '', description: '', image: '', tags: ''
  })

  const loadData = () => {
    api.get('/admin/orders').then(res => setOrders(res.data.orders))
    api.get('/products').then(res => setProducts(res.data.products))
    api.get('/admin/users').then(res => setUsers(res.data.users))
    api.get('/analytics/analytics').then(res => setAnalytics(res.data.analytics)).catch(() => {})
    api.get('/analytics/low-stock').then(res => setLowStock(res.data.products)).catch(() => {})
  }

  useEffect(() => { loadData() }, [])

  const updateStatus = async (id, status) => {
    await api.put(`/admin/orders/${id}/status`, { status })
    loadData()
  }

  const addProduct = async (e) => {
    e.preventDefault()
    await api.post('/admin/products', newProduct)
    setNewProduct({ name: '', category: 'Mixed', price: '', stock: '', description: '', image: '', tags: '' })
    loadData()
    setTab('products')
  }

  const deleteProduct = async (id) => {
    if (confirm('Delete this product?')) {
      await api.delete(`/admin/products/${id}`)
      loadData()
    }
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ marginBottom: '24px' }}>Admin Dashboard</h1>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        {['orders', 'products', 'users', 'analytics', 'lowstock'].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`btn ${tab === t ? '' : 'btn-outline'}`}
            style={{ textTransform: 'capitalize' }}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'orders' && (
        <div>
          {orders.map(order => (
            <div key={order.id} className="card" style={{ padding: '16px', marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong>{order.userName}</strong> — ₹{order.totalAmount}
                  <p style={{ fontSize: '13px', color: 'var(--text-light)' }}>
                    {order.items.length} items • {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <select
                  value={order.status}
                  onChange={e => updateStatus(order.id, e.target.value)}
                  style={{ padding: '8px', borderRadius: '8px' }}
                >
                  <option value="confirmed">Confirmed</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'products' && (
        <div>
          <form onSubmit={addProduct} className="card" style={{ padding: '20px', marginBottom: '24px' }}>
            <h3 style={{ marginBottom: '16px' }}>Add New Product</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <input placeholder="Name" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} required />
              <input placeholder="Category" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} />
              <input type="number" placeholder="Price" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} required />
              <input type="number" placeholder="Stock" value={newProduct.stock} onChange={e => setNewProduct({...newProduct, stock: e.target.value})} />
              <input placeholder="Image URL" value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} style={{ gridColumn: 'span 2' }} />
              <input placeholder="Tags (comma separated)" value={newProduct.tags} onChange={e => setNewProduct({...newProduct, tags: e.target.value})} style={{ gridColumn: 'span 2' }} />
              <textarea placeholder="Description" value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} style={{ gridColumn: 'span 2', minHeight: '80px' }} />
            </div>
            <button type="submit" className="btn" style={{ marginTop: '12px' }}>Add Product</button>
          </form>

          <div className="grid">
            {products.map(p => (
              <div key={p.id} className="card" style={{ padding: '12px' }}>
                <img src={p.image} alt={p.name} style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '8px' }} />
                <h4 style={{ margin: '8px 0' }}>{p.name}</h4>
                <p>₹{p.price} • Stock: {p.stock}</p>
                <button onClick={() => deleteProduct(p.id)} className="btn" style={{ background: '#e53935', marginTop: '8px', padding: '6px 12px', fontSize: '13px' }}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'analytics' && analytics && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '24px' }}>
            <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
              <h3>₹{analytics.totalRevenue}</h3>
              <p>Total Revenue</p>
            </div>
            <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
              <h3>{analytics.totalOrders}</h3>
              <p>Total Orders</p>
            </div>
            <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
              <h3>₹{analytics.averageOrderValue}</h3>
              <p>Avg Order Value</p>
            </div>
          </div>
          <h3>Top Products</h3>
          {analytics.topProducts.map(p => (
            <div key={p.name} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #eee' }}>
              <span>{p.name}</span>
              <strong>{p.qty} sold</strong>
            </div>
          ))}
        </div>
      )}

      {tab === 'lowstock' && (
        <div>
          <h3>Low Stock Alerts (≤ 10 units)</h3>
          {lowStock.map(p => (
            <div key={p.id} className="card" style={{ padding: '12px', marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
              <span>{p.name}</span>
              <strong style={{ color: p.stock < 5 ? 'red' : 'orange' }}>{p.stock} left</strong>
            </div>
          ))}
          {lowStock.length === 0 && <p>All products have sufficient stock.</p>}
        </div>
      )}

      {tab === 'users' && (
        <div>
          {users.map(u => (
            <div key={u.id} className="card" style={{ padding: '12px 16px', marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <strong>{u.name}</strong> ({u.email})
              </div>
              <span style={{
                background: u.role === 'admin' ? '#e3f2fd' : '#f5f5f5',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '13px'
              }}>
                {u.role}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Admin