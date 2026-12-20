import { useEffect, useState } from 'react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

const Profile = () => {
  const { user } = useAuth()
  const [addresses, setAddresses] = useState([])
  const [form, setForm] = useState({ fullName: user?.name || '', phone: '', street: '', city: '', pincode: '', isDefault: false })
  const [message, setMessage] = useState('')

  const load = () => api.get('/addresses').then(res => setAddresses(res.data.addresses))

  useEffect(() => { load() }, [])

  const addAddress = async (e) => {
    e.preventDefault()
    await api.post('/addresses', form)
    setForm({ fullName: user?.name || '', phone: '', street: '', city: '', pincode: '', isDefault: false })
    setMessage('Address saved')
    load()
  }

  const remove = async (id) => {
    await api.delete(`/addresses/${id}`)
    load()
  }

  return (
    <div className="container" style={{ padding: '40px 20px', maxWidth: '700px' }}>
      <h1>My Profile</h1>
      <div className="card" style={{ padding: '20px', margin: '20px 0' }}>
        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Role:</strong> {user?.role}</p>
      </div>

      <h2>Saved Addresses</h2>
      {message && <div className="alert alert-success">{message}</div>}

      {addresses.map(a => (
        <div key={a.id} className="card" style={{ padding: '16px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <strong>{a.fullName}</strong> {a.isDefault && <span style={{ color: 'var(--primary)' }}>(Default)</span>}<br />
            {a.phone}<br />
            {a.street}, {a.city} - {a.pincode}
          </div>
          <button onClick={() => remove(a.id)} className="btn" style={{ background: '#e53935', padding: '6px 12px' }}>Delete</button>
        </div>
      ))}

      <form onSubmit={addAddress} className="card" style={{ padding: '20px', marginTop: '20px' }}>
        <h3>Add New Address</h3>
        <div className="form-group"><input placeholder="Full Name" value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} required /></div>
        <div className="form-group"><input placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required /></div>
        <div className="form-group"><input placeholder="Street Address" value={form.street} onChange={e => setForm({...form, street: e.target.value})} required /></div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <input placeholder="City" value={form.city} onChange={e => setForm({...form, city: e.target.value})} required />
          <input placeholder="Pincode" value={form.pincode} onChange={e => setForm({...form, pincode: e.target.value})} required />
        </div>
        <label style={{ display: 'block', margin: '12px 0' }}>
          <input type="checkbox" checked={form.isDefault} onChange={e => setForm({...form, isDefault: e.target.checked})} /> Set as default
        </label>
        <button type="submit" className="btn">Save Address</button>
      </form>
    </div>
  )
}

export default Profile