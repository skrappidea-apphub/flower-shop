import { useState, useEffect } from 'react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

const FarmerDashboard = () => {
  const { user } = useAuth()
  const [products, setProducts] = useState([])
  const [form, setForm] = useState({
    name: '',
    category: 'Mixed',
    price: '',
    stock: '',
    description: '',
    image: '',
    tags: ''
  })
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const loadMyProducts = () => {
    api.get('/farmer/my-products').then(res => setProducts(res.data.products))
  }

  useEffect(() => {
    loadMyProducts()
  }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleUpload = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    try {
      const { data } = await api.post('/farmer/upload-stock', form)
      setMessage(data.message)
      setForm({ name: '', category: 'Mixed', price: '', stock: '', description: '', image: '', tags: '' })
      loadMyProducts()
    } catch (err) {
      setMessage(err.response?.data?.message || 'Upload failed')
    } finally {
      setLoading(false)
    }
  }

  const updateStock = async (id, newStock) => {
    await api.put(`/farmer/stock/${id}`, { stock: newStock })
    loadMyProducts()
    setMessage('Stock updated. Alert sent to shop owner.')
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ marginBottom: '8px' }}>Farmer Dashboard 🌾</h1>
      <p style={{ color: 'var(--text-light)', marginBottom: '24px' }}>
        Welcome, {user?.name} {user?.farmName && `(${user.farmName})`} — Upload stock to alert the shop owner on mobile.
      </p>

      {message && <div className="alert alert-success">{message}</div>}

      <form onSubmit={handleUpload} className="card" style={{ padding: '24px', marginBottom: '32px' }}>
        <h3 style={{ marginBottom: '16px' }}>Upload New Stock</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <input name="name" placeholder="Flower Name" value={form.name} onChange={handleChange} required />
          <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
          <input name="price" type="number" placeholder="Price (₹)" value={form.price} onChange={handleChange} required />
          <input name="stock" type="number" placeholder="Stock Quantity" value={form.stock} onChange={handleChange} required />
          <input name="image" placeholder="Image URL (optional)" value={form.image} onChange={handleChange} style={{ gridColumn: 'span 2' }} />
          <input name="tags" placeholder="Tags (comma separated)" value={form.tags} onChange={handleChange} style={{ gridColumn: 'span 2' }} />
          <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} style={{ gridColumn: 'span 2', minHeight: '80px' }} />
        </div>
        <button type="submit" className="btn" style={{ marginTop: '16px' }} disabled={loading}>
          {loading ? 'Uploading...' : 'Upload Stock & Alert Shop Owner'}
        </button>
      </form>

      <h3 style={{ marginBottom: '16px' }}>My Uploaded Stock</h3>
      {products.length === 0 ? (
        <p>No stock uploaded yet.</p>
      ) : (
        <div className="grid">
          {products.map(p => (
            <div key={p.id} className="card" style={{ padding: '12px' }}>
              <img src={p.image} alt={p.name} style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '8px' }} />
              <h4 style={{ margin: '8px 0 4px' }}>{p.name}</h4>
              <p>₹{p.price} • Stock: {p.stock}</p>
              <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
                <input
                  type="number"
                  defaultValue={p.stock}
                  style={{ width: '80px', padding: '6px' }}
                  onBlur={(e) => updateStock(p.id, e.target.value)}
                />
                <span style={{ fontSize: '13px', color: 'var(--text-light)' }}>Update qty</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default FarmerDashboard