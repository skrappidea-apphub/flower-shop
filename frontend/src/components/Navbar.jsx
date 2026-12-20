import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const Navbar = () => {
  const { user, logout } = useAuth()
  const { itemCount } = useCart()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav style={{
      background: 'white',
      boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '70px'
      }}>
        <Link to="/" style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '28px',
          fontWeight: 700,
          color: 'var(--primary)',
          textDecoration: 'none'
        }}>
          🌸 Bloomify
        </Link>

        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <Link to="/" style={{ textDecoration: 'none', color: 'var(--text)', fontWeight: 500 }}>Home</Link>
          <Link to="/products" style={{ textDecoration: 'none', color: 'var(--text)', fontWeight: 500 }}>Shop</Link>
          
          <Link to="/cart" style={{
            textDecoration: 'none',
            color: 'var(--text)',
            position: 'relative',
            fontWeight: 500
          }}>
            🛒 Cart
            {itemCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-12px',
                background: 'var(--primary)',
                color: 'white',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                fontSize: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {itemCount}
              </span>
            )}
          </Link>

          {user ? (
            <>
              {user.role === 'farmer' && (
                <Link to="/farmer" style={{ textDecoration: 'none', color: 'var(--accent)', fontWeight: 600 }}>Farmer Panel</Link>
              )}
              {user.role === 'admin' && (
                <>
                  <Link to="/alerts" style={{ textDecoration: 'none', color: 'var(--primary)', fontWeight: 600 }}>Alerts</Link>
                  <Link to="/admin" style={{ textDecoration: 'none', color: 'var(--primary)', fontWeight: 600 }}>Admin</Link>
                </>
              )}
              <Link to="/wishlist" style={{ textDecoration: 'none', color: 'var(--text)', fontWeight: 500 }}>Wishlist</Link>
              <Link to="/orders" style={{ textDecoration: 'none', color: 'var(--text)', fontWeight: 500 }}>Orders</Link>
              <Link to="/profile" style={{ textDecoration: 'none', color: 'var(--text)', fontWeight: 500 }}>Profile</Link>
              <span style={{ color: 'var(--text-light)' }}>Hi, {user.name.split(' ')[0]}</span>
              <button onClick={handleLogout} className="btn" style={{ padding: '8px 18px', fontSize: '14px' }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline" style={{ padding: '8px 20px' }}>Login</Link>
              <Link to="/register" className="btn" style={{ padding: '8px 20px' }}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar