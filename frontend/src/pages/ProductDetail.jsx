import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const ProductDetail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [qty, setQty] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [review, setReview] = useState({ rating: 5, comment: '' })
  const { addToCart } = useCart()
  const { user } = useAuth()
  const [related, setRelated] = useState([])

  const load = () => {
    api.get(`/products/${id}`).then(res => {
      setProduct(res.data.product)
      // Load related
      api.get('/products', { params: { category: res.data.product.category } })
        .then(r => setRelated(r.data.products.filter(p => p.id !== id).slice(0, 4)))
    })
  }

  useEffect(() => { load() }, [id])

  if (!product) return <div className="container" style={{ textAlign: 'center', padding: '60px' }}>Loading...</div>

  const images = product.images || [product.image]

  const submitReview = async (e) => {
    e.preventDefault()
    await api.post(`/products/${id}/reviews`, review)
    setReview({ rating: 5, comment: '' })
    load()
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        <div>
          <img src={images[selectedImage]} alt={product.name} loading="lazy" style={{ width: '100%', borderRadius: '16px', maxHeight: '450px', objectFit: 'cover' }} />
          <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
            {images.map((img, i) => (
              <img key={i} src={img} alt="" onClick={() => setSelectedImage(i)}
                style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '8px', cursor: 'pointer', border: selectedImage === i ? '2px solid var(--primary)' : '2px solid transparent' }} />
            ))}
          </div>
        </div>

        <div>
          <p style={{ color: 'var(--primary)' }}>{product.category} {product.occasion && `• ${product.occasion}`}</p>
          <h1 style={{ fontSize: '32px', margin: '8px 0' }}>{product.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <span style={{ color: '#f9a825', fontSize: '18px' }}>{'★'.repeat(Math.round(product.avgRating || 0))}{'☆'.repeat(5 - Math.round(product.avgRating || 0))}</span>
            <span>({product.reviewCount || 0} reviews)</span>
          </div>
          <p style={{ fontSize: '28px', color: 'var(--primary)', fontWeight: 600 }}>₹{product.price}</p>
          <p style={{ color: 'var(--text-light)', margin: '16px 0', lineHeight: 1.7 }}>{product.description}</p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '20px 0' }}>
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="btn" style={{ padding: '8px 14px' }}>-</button>
            <span style={{ fontSize: '18px' }}>{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="btn" style={{ padding: '8px 14px' }}>+</button>
          </div>

          <button onClick={() => addToCart(product, qty)} className="btn" style={{ padding: '14px 32px', marginRight: '10px' }}>
            Add to Cart
          </button>
          {user && (
            <button onClick={() => api.post(`/wishlist/${product.id}`)} className="btn btn-outline">
              ❤️ Wishlist
            </button>
          )}
          <a
            href={`https://wa.me/919876543210?text=Hi, I want to order: ${product.name} (₹${product.price})`}
            target="_blank"
            rel="noreferrer"
            className="btn"
            style={{ background: '#25D366', marginLeft: '10px' }}
          >
            WhatsApp Order
          </a>
        </div>
      </div>

      {/* Reviews */}
      <div style={{ marginTop: '50px' }}>
        <h2>Customer Reviews</h2>
        {product.reviews?.length === 0 && <p style={{ color: 'var(--text-light)' }}>No reviews yet.</p>}
        {product.reviews?.map(r => (
          <div key={r.id} style={{ background: '#fff', padding: '16px', borderRadius: '12px', marginTop: '12px' }}>
            <strong>{r.userName}</strong>
            <span style={{ color: '#f9a825', marginLeft: '10px' }}>{'★'.repeat(r.rating)}</span>
            <p style={{ marginTop: '6px' }}>{r.comment}</p>
            <small style={{ color: '#888' }}>{new Date(r.createdAt).toLocaleDateString()}</small>
          </div>
        ))}

        {user && (
          <form onSubmit={submitReview} style={{ marginTop: '24px', background: '#fff', padding: '20px', borderRadius: '12px' }}>
            <h3>Write a Review</h3>
            <div className="form-group">
              <label>Rating</label>
              <select value={review.rating} onChange={e => setReview({...review, rating: e.target.value})}>
                {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Star{n>1?'s':''}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Comment</label>
              <textarea value={review.comment} onChange={e => setReview({...review, comment: e.target.value})} rows="3" />
            </div>
            <button type="submit" className="btn">Submit Review</button>
          </form>
        )}
      </div>
      {/* Related Products */}
      {related.length > 0 && (
        <div style={{ marginTop: '40px' }}>
          <h2>Related Products</h2>
          <div className="grid" style={{ marginTop: '16px' }}>
            {related.map(p => (
              <div key={p.id} className="card">
                <Link to={`/product/${p.id}`}>
                  <img src={p.images?.[0] || p.image} alt={p.name} style={{ width: '100%', height: '160px', objectFit: 'cover' }} />
                </Link>
                <div style={{ padding: '10px' }}>
                  <h4>{p.name}</h4>
                  <p style={{ color: 'var(--primary)' }}>₹{p.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductDetail