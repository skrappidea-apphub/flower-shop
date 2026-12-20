import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import api from '../services/api'
import { useCart } from '../context/CartContext'

const Products = () => {
  const [products, setProducts] = useState([])
  const [filters, setFilters] = useState({ categories: [], colors: [], occasions: [] })
  const [searchParams, setSearchParams] = useSearchParams()
  const [loading, setLoading] = useState(true)
  const { addToCart } = useCart()

  const category = searchParams.get('category') || 'All'
  const search = searchParams.get('search') || ''
  const color = searchParams.get('color') || ''
  const occasion = searchParams.get('occasion') || ''
  const sort = searchParams.get('sort') || ''

  useEffect(() => {
    api.get('/products/meta/filters').then(res => setFilters(res.data))
  }, [])

  useEffect(() => {
    setLoading(true)
    const params = {}
    if (category !== 'All') params.category = category
    if (search) params.search = search
    if (color) params.color = color
    if (occasion) params.occasion = occasion
    if (sort) params.sort = sort

    api.get('/products', { params })
      .then(res => setProducts(res.data.products))
      .finally(() => setLoading(false))
  }, [category, search, color, occasion, sort])

  const updateFilter = (key, value) => {
    const params = Object.fromEntries(searchParams)
    if (value) params[key] = value
    else delete params[key]
    setSearchParams(params)
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1>Shop Flowers</h1>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', margin: '20px 0' }}>
        <select value={category} onChange={e => updateFilter('category', e.target.value)} className="btn btn-outline">
          {filters.categories?.map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={color} onChange={e => updateFilter('color', e.target.value)} className="btn btn-outline">
          <option value="">All Colors</option>
          {filters.colors?.map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={occasion} onChange={e => updateFilter('occasion', e.target.value)} className="btn btn-outline">
          <option value="">All Occasions</option>
          {filters.occasions?.map(o => <option key={o}>{o}</option>)}
        </select>
        <select value={sort} onChange={e => updateFilter('sort', e.target.value)} className="btn btn-outline">
          <option value="">Sort</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="newest">Newest</option>
        </select>
      </div>

      {loading ? <p>Loading...</p> : (
        <div className="grid">
          {products.map(p => (
            <div key={p.id} className="card">
              <Link to={`/product/${p.id}`}>
                <img src={p.images?.[0] || p.image} alt={p.name} loading="lazy" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              </Link>
              <div style={{ padding: '12px' }}>
                <h3>{p.name}</h3>
                <p style={{ color: 'var(--primary)', fontWeight: 600 }}>₹{p.price}</p>
                <button onClick={() => addToCart(p)} className="btn" style={{ marginTop: '8px', width: '100%' }}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Products