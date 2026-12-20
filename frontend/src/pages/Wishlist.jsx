import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'
import { useCart } from '../context/CartContext'

const Wishlist = () => {
  const [products, setProducts] = useState([])
  const { addToCart } = useCart()

  const load = () => api.get('/wishlist').then(res => setProducts(res.data.products))

  useEffect(() => { load() }, [])

  const remove = async (id) => {
    await api.delete(`/wishlist/${id}`)
    load()
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1>My Wishlist ❤️</h1>
      {products.length === 0 ? (
        <p style={{ textAlign: 'center', padding: '40px' }}>Your wishlist is empty. <Link to="/products">Shop now</Link></p>
      ) : (
        <div className="grid">
          {products.map(p => (
            <div key={p.id} className="card">
              <Link to={`/product/${p.id}`}>
                <img src={p.images?.[0] || p.image} alt={p.name} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
              </Link>
              <div style={{ padding: '12px' }}>
                <h3>{p.name}</h3>
                <p style={{ color: 'var(--primary)', fontWeight: 600 }}>₹{p.price}</p>
                <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                  <button onClick={() => addToCart(p)} className="btn" style={{ flex: 1 }}>Add to Cart</button>
                  <button onClick={() => remove(p.id)} className="btn" style={{ background: '#e53935' }}>✕</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Wishlist