import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import api from '../services/api'
import { useCart } from '../context/CartContext'

const Products = () => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState(['All'])
  const [searchParams, setSearchParams] = useSearchParams()
  const [loading, setLoading] = useState(true)
  const { addToCart } = useCart()

  const category = searchParams.get('category') || 'All'
  const search = searchParams.get('search') || ''

  useEffect(() => {
    api.get('/products/meta/categories').then(res => setCategories(res.data.categories))
  }, [])

  useEffect(() => {
    setLoading(true)
    const params = {}
    if (category !== 'All') params.category = category
    if (search) params.search = search
    api.get('/products', { params })
      .then(res => setProducts(res.data.products))
      .finally(() => setLoading(false))
  }, [category, search])

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ marginBottom: '24px' }}>Shop Flowers</h1>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '30px' }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSearchParams({ category: cat, ...(search && { search }) })}
            className={`btn ${category === cat ? '' : 'btn-outline'}`}
            style={{ padding: '8px 18px' }}
          >
            {cat}
          </button>
        ))}
      </div>

      {search && (
        <p style={{ marginBottom: '20px', color: 'var(--text-light)' }}>
          Showing results for: <strong>{search}</strong>
        </p>
      )}

      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading flowers...</p>
      ) : products.length === 0 ? (
        <p style={{ textAlign: 'center', padding: '40px' }}>No flowers found.</p>
      ) : (
        <div className="grid">
          {products.map(product => (
            <div key={product.id} className="card">
              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
              </Link>
              <div style={{ padding: '16px' }}>
                <h3 style={{ fontSize: '17px', marginBottom: '6px' }}>{product.name}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-light)', marginBottom: '8px' }}>{product.category}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '18px' }}>₹{product.price}</span>
                  <button
                    onClick={() => addToCart(product)}
                    className="btn"
                    style={{ padding: '8px 16px', fontSize: '13px' }}
                    disabled={product.stock < 1}
                  >
                    {product.stock < 1 ? 'Out of Stock' : 'Add to Cart'}
                  </button>
                </div>
                <p style={{ fontSize: '12px', color: product.stock < 5 ? '#e65100' : 'var(--text-light)', marginTop: '6px' }}>
                  {product.stock < 1 ? 'Out of stock' : `${product.stock} in stock`}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Products