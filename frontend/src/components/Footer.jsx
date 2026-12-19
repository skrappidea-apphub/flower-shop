const Footer = () => {
  return (
    <footer style={{
      background: '#2c2c2c',
      color: '#eee',
      padding: '40px 0 20px',
      marginTop: '40px'
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '30px',
        marginBottom: '30px'
      }}>
        <div>
          <h3 style={{ color: 'var(--secondary)', marginBottom: '12px' }}>🌸 Bloomify</h3>
          <p style={{ fontSize: '14px', lineHeight: 1.7 }}>
            Fresh flowers delivered to your door. Spread joy with beautiful blooms for every occasion.
          </p>
        </div>
        <div>
          <h4 style={{ marginBottom: '12px' }}>Quick Links</h4>
          <p><a href="/products" style={{ color: '#ccc', textDecoration: 'none' }}>Shop All</a></p>
          <p><a href="/orders" style={{ color: '#ccc', textDecoration: 'none' }}>My Orders</a></p>
        </div>
        <div>
          <h4 style={{ marginBottom: '12px' }}>Contact</h4>
          <p style={{ fontSize: '14px' }}>📧 hello@bloomify.com</p>
          <p style={{ fontSize: '14px' }}>📞 +91 98765 43210</p>
        </div>
      </div>
      <div style={{ textAlign: 'center', borderTop: '1px solid #444', paddingTop: '16px', fontSize: '13px' }}>
        © {new Date().getFullYear()} Bloomify. All rights reserved. | Passwords secured with MD5 (demo)
      </div>
    </footer>
  )
}

export default Footer