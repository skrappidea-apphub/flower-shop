import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'
import { useCart } from '../context/CartContext'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [qty, setQty] = useState(1)
  const { addToCart } = useCart()

  useEffect(() => {
    api.get(`/products/${id}`).then(res => setProduct(res.data.product))
  }, [id])

  if (!product) return <div className="container" style={{ textAlign: 'center', padding: '60px' }}>Loading...</div>

  const handleAdd = () => {
    addToCart(product, qty)
    navigate('/cart')
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'start' }}>
        <img src={product.image} alt={product.name} style={{ width: '100%', borderRadius: '16px', maxHeight: '500px', objectFit: 'cover' }} />
        <div>
          <p style={{ color: 'var(--primary)', fontWeight: 500 }}>{product.category}</p>
          <h1 style={{ fontSize: '36px', margin: '8px 0 16px' }}>{product.name}</h1>
          <p style={{ fontSize: '28px', color: 'var(--primary)', fontWeight: 600, marginBottom: '16px' }}>₹{product.price}</p>
          <p style={{ color: 'var(--text-light)', marginBottom: '20px', lineHeight: 1.8 }}>{product.description}</p>
          
          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
            {product.tags?.map(tag => (
              <span key={tag} style={{
                background: '#ffeef5',
                color: 'var(--primary)',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '13px'
              }}>{tag}</span>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <label>Quantity:</label>
            <input
              type="number"
              min="1"
              max={product.stock}
              value={qty}
              onChange={e => setQty(Math.max(1, Number(e.target.value)))}
              style={{ width: '80px', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
            />
            <span style={{ color: 'var(--text-light)' }}>({product.stock} available)</span>
          </div>

          <button onClick={handleAdd} className="btn" style={{ fontSize: '16px', padding: '14px 36px' }} disabled={product.stock < 1}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail