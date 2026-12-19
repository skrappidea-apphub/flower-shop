import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import api from '../services/api'

const Home = () => {
  const [featured, setFeatured] = useState([])

  useEffect(() => {
    api.get('/products').then(res => {
      setFeatured(res.data.products.slice(0, 4))
    })
  }, [])

  return (
    <div>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #ffeef5 0%, #fff5f8 50%, #f0fff4 100%)',
        padding: '80px 20px',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '48px', color: 'var(--primary)', marginBottom: '16px' }}>
            Fresh Flowers, Delivered with Love
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--text-light)', maxWidth: '600px', margin: '0 auto 30px' }}>
            Discover beautiful bouquets for every occasion. From romantic roses to cheerful sunflowers — we have it all.
          </p>
          <Link to="/products" className="btn" style={{ fontSize: '18px', padding: '16px 40px' }}>
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured */}
      <section className="container" style={{ padding: '60px 20px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '36px', marginBottom: '40px' }}>Featured Blooms</h2>
        <div className="grid">
          {featured.map(product => (
            <div key={product.id} className="card">
              <img src={product.image} alt={product.name} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
              <div style={{ padding: '16px' }}>
                <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>{product.name}</h3>
                <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '18px' }}>₹{product.price}</p>
                <Link to={`/product/${product.id}`} className="btn" style={{ marginTop: '12px', width: '100%', textAlign: 'center' }}>
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section style={{ background: '#fff', padding: '60px 20px' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '40px' }}>Shop by Occasion</h2>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {['Anniversary', 'Birthday', 'Sympathy', 'Congratulations', 'Just Because'].map(cat => (
              <Link key={cat} to={`/products?search=${cat}`} className="btn btn-outline">
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home