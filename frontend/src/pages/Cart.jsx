import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, total } = useCart()

  if (cart.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '80px 20px' }}>
        <h2>Your cart is empty 🌸</h2>
        <p style={{ margin: '16px 0 24px', color: 'var(--text-light)' }}>Add some beautiful flowers!</p>
        <Link to="/products" className="btn">Continue Shopping</Link>
      </div>
    )
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ marginBottom: '30px' }}>Shopping Cart</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        <div>
          {cart.map(item => (
            <div key={item.id} style={{
              display: 'flex',
              gap: '16px',
              padding: '16px',
              background: 'white',
              borderRadius: '12px',
              marginBottom: '16px',
              alignItems: 'center'
            }}>
              <img src={item.image} alt={item.name} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }} />
              <div style={{ flex: 1 }}>
                <h3>{item.name}</h3>
                <p style={{ color: 'var(--primary)', fontWeight: 600 }}>₹{item.price}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="btn" style={{ padding: '6px 12px' }}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="btn" style={{ padding: '6px 12px' }}>+</button>
              </div>
              <div style={{ fontWeight: 600, minWidth: '80px', textAlign: 'right' }}>
                ₹{item.price * item.quantity}
              </div>
              <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: '#e53935', cursor: 'pointer', fontSize: '18px' }}>✕</button>
            </div>
          ))}
        </div>

        <div className="card" style={{ padding: '24px', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '16px' }}>Order Summary</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span>Subtotal</span>
            <span>₹{total}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span>Delivery</span>
            <span style={{ color: 'var(--accent)' }}>FREE</span>
          </div>
          <hr style={{ margin: '16px 0', border: 'none', borderTop: '1px solid #eee' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '18px', marginBottom: '20px' }}>
            <span>Total</span>
            <span>₹{total}</span>
          </div>
          <Link to="/checkout" className="btn" style={{ width: '100%', textAlign: 'center' }}>
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Cart