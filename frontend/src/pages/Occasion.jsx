import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../services/api'

const Occasion = () => {
  const { name } = useParams()
  const [products, setProducts] = useState([])

  useEffect(() => {
    api.get('/products', { params: { occasion: name } })
      .then(res => setProducts(res.data.products))
  }, [name])

  const title = name.charAt(0).toUpperCase() + name.slice(1)

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1>{title} Flowers 🌸</h1>
      <p style={{ color: 'var(--text-light)', marginBottom: '24px' }}>Beautiful arrangements perfect for {title.toLowerCase()}</p>

      <div className="grid">
        {products.map(p => (
          <div key={p.id} className="card">
            <Link to={`/product/${p.id}`}>
              <img src={p.images?.[0] || p.image} alt={p.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            </Link>
            <div style={{ padding: '12px' }}>
              <h3>{p.name}</h3>
              <p style={{ color: 'var(--primary)', fontWeight: 600 }}>₹{p.price}</p>
              <Link to={`/product/${p.id}`} className="btn" style={{ marginTop: '8px', display: 'block', textAlign: 'center' }}>View</Link>
            </div>
          </div>
        ))}
      </div>
      {products.length === 0 && <p style={{ textAlign: 'center' }}>No products found for this occasion.</p>}
    </div>
  )
}

export default Occasion